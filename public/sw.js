/*
 * Step2Code offline helper (service worker).
 *
 * - The app itself (index.html, scripts, styles, fonts, icons) is kept in this browser, so Step2Code
 *   opens even with no internet. Pages always try the internet first, so a new release shows at once.
 * - Free lesson files are kept like the app. PAID lesson files (the server marks them "private") go into
 *   a separate box, PRIVATE, which the app empties on logout: on a shared lab computer the next person
 *   cannot read them.
 * - The login check (/api/auth/me) and the student's assignments are remembered in PRIVATE too, so the
 *   app can open offline. Nothing else from /api is ever stored: payments, saving progress, certificates
 *   and reports always go to the server.
 */
const VERSION = 'v2';
const SHELL = `s2c-shell-${VERSION}`;
const ASSETS = 's2c-assets';
const PAGES = 's2c-pages';
const PRIVATE = 's2c-private';
// modules the student saved with "Download for offline" (free files; paid ones go to PRIVATE). Never trimmed.
const OFFLINE = 's2c-offline';
const KEEP = [SHELL, ASSETS, PAGES, PRIVATE, OFFLINE];
const API_KEEP = /^\/api\/(auth\/me|me\/assignments)$/;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL)
      .then((c) => c.addAll(['/index.html', '/favicon.svg', '/icon-192.png', '/site.webmanifest']))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('s2c-') && !KEEP.includes(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// the app asks for this on logout (and when another account signs in)
self.addEventListener('message', (event) => {
  if (event.data === 's2c-forget') event.waitUntil(caches.delete(PRIVATE));
  // files the page loaded before this helper was running (or straight from the browser's memory): keep them too
  if (event.data?.type === 's2c-keep' && Array.isArray(event.data.urls)) {
    event.waitUntil(
      (async () => {
        for (const u of event.data.urls.slice(0, 300)) {
          const url = new URL(u, self.location.origin);
          if (url.origin !== self.location.origin || !url.pathname.startsWith('/assets/')) continue;
          if (await caches.match(url.pathname)) continue;
          await cacheFirst(new Request(url.pathname, { credentials: 'same-origin' })).catch(() => {});
        }
      })(),
    );
  }
});

const isPrivate = (res) => /private|no-store/.test(res.headers.get('cache-control') ?? '');

async function trim(name, max) {
  const c = await caches.open(name);
  const keys = await c.keys();
  for (const k of keys.slice(0, Math.max(0, keys.length - max))) await c.delete(k);
}

/** Internet first; keep a copy; with no internet use the copy. */
async function networkFirst(req, box, fallback) {
  try {
    const res = await fetch(req);
    if (res.ok) {
      const copy = res.clone();
      caches.open(isPrivate(res) ? PRIVATE : box).then((c) => c.put(req, copy));
    }
    return res;
  } catch (err) {
    const hit = (await caches.match(req, { ignoreVary: true })) ?? (fallback ? await caches.match(fallback) : undefined);
    if (hit) return hit;
    throw err;
  }
}

/** Files with a version in the name (/assets/…-a1b2c3.js) never change: use the copy when there is one. */
async function cacheFirst(req) {
  const hit = await caches.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) {
    const copy = res.clone();
    const box = isPrivate(res) ? PRIVATE : ASSETS;
    caches.open(box).then((c) => c.put(req, copy).then(() => box === ASSETS && trim(ASSETS, 400)));
  }
  return res;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // the Python engine from the CDN: the browser handles it

  if (url.pathname.startsWith('/api/')) {
    // only the login check and the assignments, and only while signed in
    if (!API_KEEP.test(url.pathname)) return;
    event.respondWith(
      (async () => {
        try {
          const res = await fetch(req);
          if (res.ok) {
            const copy = res.clone();
            const body = await res.clone().json().catch(() => null);
            const c = await caches.open(PRIVATE);
            if (url.pathname === '/api/auth/me' && !body?.user) await c.delete(req);
            else await c.put(req, copy);
          }
          return res;
        } catch (err) {
          const hit = await (await caches.open(PRIVATE)).match(req);
          if (hit) return hit;
          throw err;
        }
      })(),
    );
    return;
  }

  if (req.mode === 'navigate') {
    // pages: the saved free lesson pages (/learn/…) are kept; every other address is the app itself
    if (url.pathname.startsWith('/learn/')) {
      event.respondWith(networkFirst(req, PAGES, '/index.html'));
      event.waitUntil(trim(PAGES, 200));
      return;
    }
    event.respondWith(
      (async () => {
        try {
          const res = await fetch(req);
          // every app address gets the same index.html: keep the newest one as the offline copy
          if (res.ok && (res.headers.get('content-type') ?? '').includes('text/html')) {
            const copy = res.clone();
            caches.open(SHELL).then((c) => c.put('/index.html', copy));
          }
          return res;
        } catch (err) {
          const hit = await caches.match('/index.html');
          if (hit) return hit;
          throw err;
        }
      })(),
    );
    return;
  }

  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(cacheFirst(req));
    return;
  }
  if (url.pathname.startsWith('/audio/')) {
    event.respondWith(url.pathname.endsWith('.json') ? networkFirst(req, SHELL) : cacheFirst(req));
    return;
  }
  // icons, manifest and other small public files
  if (/\.(png|svg|ico|webmanifest|woff2?)$/.test(url.pathname)) event.respondWith(networkFirst(req, SHELL));
});
