import type { ModuleMeta } from '@/data/course';
import { preloadLesson } from '@/pages/learn/LessonPage';
import { preloadPractice } from '@/components/learn/LessonPractice';
import { SHORTS, loadShort } from '@/data/shorts';

/**
 * "Download for offline" (feature 15): one button per module saves everything that module needs —
 * lesson files, practice, its concept shorts with their voice, and the Tamil voice — in this browser.
 *
 * Free files go into the box s2c-offline, which the offline helper (public/sw.js) never trims.
 * PAID files (the server marks them "private") go into s2c-private, which is emptied on logout, so on a
 * shared lab computer the next person cannot open them. The module then shows "Download again".
 */
const OFFLINE = 's2c-offline';
const PRIVATE = 's2c-private';
const KEY = 's2c-offline-modules';

export interface SavedModule {
  at: number;
  bytes: number;
  urls: string[];
}
export type SavedState = 'none' | 'partly' | 'saved';

const canCache = () => typeof window !== 'undefined' && 'caches' in window;

function readAll(): Record<string, SavedModule> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}') as Record<string, SavedModule>;
  } catch {
    return {};
  }
}
function writeAll(all: Record<string, SavedModule>) {
  try {
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    /* storage full or blocked */
  }
}

export const savedRecord = (moduleId: string): SavedModule | null => readAll()[moduleId] ?? null;

/** Is the module still saved? (Logging out empties the paid files, and the browser may clear space.) */
export async function checkSaved(moduleId: string): Promise<SavedState> {
  const rec = savedRecord(moduleId);
  if (!rec || !canCache()) return 'none';
  let have = 0;
  for (const u of rec.urls) if (await caches.match(u)) have++;
  return have === rec.urls.length ? 'saved' : have ? 'partly' : 'none';
}

const sameOrigin = (u: string) => {
  try {
    const url = new URL(u, location.origin);
    return url.origin === location.origin ? url.pathname : null;
  } catch {
    return null;
  }
};

async function json<T>(url: string): Promise<T | null> {
  try {
    const r = await fetch(url);
    return r.ok ? ((await r.json()) as T) : null;
  } catch {
    return null;
  }
}

/** The app's own script and style files this page has loaded (each lesson brings its own). */
function loadedAssets(): string[] {
  return performance
    .getEntriesByType('resource')
    .map((e) => sameOrigin(e.name))
    .filter((p): p is string => !!p && p.startsWith('/assets/'));
}

/** Save one module. onProgress(done, total, phase) runs as it goes: first the module's files load, then each is kept. */
export async function saveModule(m: ModuleMeta, onProgress: (done: number, total: number, phase: 'prepare' | 'save') => void): Promise<SavedModule> {
  if (!canCache()) throw new Error('This browser cannot keep files for offline use.');
  performance.setResourceTimingBufferSize?.(5000);
  const lessons = m.lessons.map((l) => l.slug);
  const shorts = SHORTS.filter((s) => s.moduleId === m.id);
  const steps = lessons.length * 2 + shorts.length;
  let prepared = 0;
  const tick = () => onProgress(++prepared, steps, 'prepare');

  // 1. load the module's code files once, so the browser fetches them (and every file they need)
  for (const slug of lessons) {
    await preloadLesson(slug);
    tick();
    await preloadPractice(slug);
    tick();
  }
  for (const s of shorts) {
    await loadShort(s).catch(() => null);
    tick();
  }
  // the short player itself is its own file: without it a saved short opens blank with no internet
  if (shorts.length) await import('@/components/shorts/ShortPlayer').catch(() => null);

  // 2. the voices: concept shorts (English) and the Tamil explanations
  const urls = new Set<string>(loadedAssets());
  const en = await json<Record<string, string[]>>('/audio/shorts/en/manifest.json');
  if (en) {
    urls.add('/audio/shorts/en/manifest.json');
    for (const s of shorts)
      for (const n of en[s.slug] ?? [])
        if (n) {
          urls.add(`/audio/shorts/en/${s.slug}/${n}.mp3`);
          urls.add(`/audio/shorts/en/${s.slug}/${n}.json`);
        }
  }
  const ta = await json<Record<string, string[]>>('/audio/ta/manifest.json');
  if (ta) {
    urls.add('/audio/ta/manifest.json');
    for (const slug of lessons) for (const n of ta[slug] ?? []) if (n) urls.add(`/audio/ta/${slug}/${n}`);
  }

  // 3. keep a copy of each file (6 at a time)
  const list = [...urls];
  const saved: string[] = [];
  let bytes = 0;
  let done = 0;
  const total = list.length;
  onProgress(0, total, 'save');
  const boxes = { free: await caches.open(OFFLINE), paid: await caches.open(PRIVATE) };
  let next = 0;
  const worker = async () => {
    while (next < list.length) {
      const u = list[next++];
      try {
        const res = (await caches.match(u)) ?? (await fetch(u, { credentials: 'same-origin' }));
        if (res.ok) {
          const paid = /private|no-store/.test(res.headers.get('cache-control') ?? '');
          const size = Number(res.headers.get('content-length')) || (await res.clone().blob()).size;
          await (paid ? boxes.paid : boxes.free).put(u, res);
          bytes += size;
          saved.push(u);
        }
      } catch {
        /* one file failed: the rest still work */
      }
      onProgress(++done, total, 'save');
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  if (!saved.length) throw new Error('Nothing could be saved. Check your internet and try again.');
  const rec: SavedModule = { at: Date.now(), bytes, urls: saved };
  writeAll({ ...readAll(), [m.id]: rec });
  return rec;
}

/** Remove a module's offline copy (files another saved module still needs are kept). */
export async function removeModule(moduleId: string) {
  const all = readAll();
  const rec = all[moduleId];
  delete all[moduleId];
  writeAll(all);
  if (!rec || !canCache()) return;
  const stillNeeded = new Set(Object.values(all).flatMap((r) => r.urls));
  const boxes = [await caches.open(OFFLINE), await caches.open(PRIVATE)];
  for (const u of rec.urls) if (!stillNeeded.has(u)) for (const b of boxes) await b.delete(u);
}

export const formatBytes = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1e3))} KB`);
