// Records the English narration of the concept shorts (voice en-IN-NeerjaNeural) with word timings,
// so the player's subtitles light up word by word.
//
//   python -m pip install edge-tts      (once)
//   npm run shorts-voice
//
// Files: public/audio/shorts/en/<short>/<fingerprint>.mp3 + .json, and public/audio/shorts/en/manifest.json.
// Only new or changed narrations are recorded, so running it twice costs nothing.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'public', 'audio', 'shorts', 'en');
const RATE = '+8%';

if (spawnSync('python', ['-m', 'edge_tts', '--version'], { encoding: 'utf8' }).status !== 0) {
  console.error('❌ edge-tts is not installed. Run:  python -m pip install edge-tts');
  process.exit(1);
}

const vite = await createServer({ root: ROOT, logLevel: 'error', server: { middlewareMode: true, hmr: false }, appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] } });
const { SHORTS, loadShort } = await vite.ssrLoadModule('/src/data/shorts/index.ts');
const { shortAudioName, SHORT_VOICE } = await vite.ssrLoadModule('/src/data/shorts/types.ts');
const shorts = [];
for (const e of SHORTS) {
  const s = await loadShort(e);
  if (s) shorts.push(s);
}
await vite.close();

const manifest = {};
const jobs = [];
for (const s of shorts) {
  const dir = join(OUT, s.slug);
  mkdirSync(dir, { recursive: true });
  const names = s.scenes.map((sc) => shortAudioName(sc.say));
  s.scenes.forEach((sc, i) => {
    const mp3 = join(dir, `${names[i]}.mp3`);
    const json = join(dir, `${names[i]}.json`);
    if (!existsSync(mp3) || !existsSync(json)) jobs.push({ text: sc.say, mp3, json });
  });
  // recordings of texts that changed
  for (const f of readdirSync(dir)) if (!names.includes(f.replace(/\.(mp3|json)$/, ''))) rmSync(join(dir, f));
  manifest[s.slug] = names;
}

console.log(`🎙️  ${shorts.length} shorts, ${jobs.length} new clips to record (${SHORT_VOICE})`);
if (jobs.length) {
  const file = join(tmpdir(), 's2c-shorts-jobs.json');
  writeFileSync(file, JSON.stringify(jobs), 'utf8');
  const r = spawnSync('python', [join(ROOT, 'scripts', 'tts_words.py'), file, SHORT_VOICE, RATE, '6'], { stdio: 'inherit', env: { ...process.env, PYTHONIOENCODING: 'utf-8' } });
  if (r.status !== 0) console.error('⚠️  Some clips failed. Run the script again: finished clips are kept.');
}
// only list clips that exist, so the player never asks for a missing file
for (const s of shorts) manifest[s.slug] = manifest[s.slug].map((n) => (existsSync(join(OUT, s.slug, `${n}.mp3`)) ? n : ''));
writeFileSync(join(OUT, 'manifest.json'), JSON.stringify(manifest));
console.log('✅ Done. Now run: npm run check-shorts, then npm run build');
