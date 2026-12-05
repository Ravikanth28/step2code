// Makes the Tamil voice recordings for the Tamil slide lessons (voice: ta-IN-PallaviNeural, female).
// Without an Azure key it uses edge-tts instead (python -m pip install edge-tts): same voice, no account.
//
//   1. Put your Azure Speech key and region in server/.env:
//        AZURE_SPEECH_KEY=...        (Azure portal → your Speech resource → Keys and Endpoint → KEY 1)
//        AZURE_SPEECH_REGION=...     (same page, e.g. centralindia)
//   2. Run:  npm run tamil-voice
//
// Files go to public/audio/ta/<lesson>/<step>-<fingerprint>.mp3 plus public/audio/ta/manifest.json.
// Only new or changed texts are recorded again, so running it twice costs nothing. About 30,000 characters
// in total: well inside Azure's free tier (5 lakh characters a month). The key is only used on this computer;
// it is never printed, never sent to students and never needed on Render.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'public', 'audio', 'ta');

// read server/.env without printing anything from it
const envFile = join(ROOT, 'server', '.env');
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const m = /^\s*(AZURE_SPEECH_KEY|AZURE_SPEECH_REGION)\s*=\s*(.*?)\s*$/.exec(line);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}
const KEY = process.env.AZURE_SPEECH_KEY;
const REGION = process.env.AZURE_SPEECH_REGION;
// With an Azure key: the official Azure Speech service. Without one: edge-tts (pip install edge-tts), which
// uses the same Pallavi voice through Microsoft Edge's "Read aloud" service. That one needs no account, but it
// is not an official service and may stop working one day; the MP3s already made keep working either way.
const ENGINE = KEY && REGION ? 'azure' : 'edge';
if (ENGINE === 'edge') {
  const ok = spawnSync('python', ['-m', 'edge_tts', '--version'], { encoding: 'utf8' });
  if (ok.status !== 0) {
    console.error('❌ No Azure key in server/.env and edge-tts is not installed. Run:  python -m pip install edge-tts');
    process.exit(1);
  }
}
console.log(ENGINE === 'azure' ? '🎙️  Using Azure Speech (official)' : '🎙️  Using edge-tts (no key needed)');

const vite = await createServer({ root: ROOT, logLevel: 'error', server: { middlewareMode: true, hmr: false }, appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] } });
const { tamilLesson, tamilBeats, audioName, TAMIL_SLUGS, TAMIL_VOICE } = await vite.ssrLoadModule('/src/lib/tamilBeats.ts');
await vite.close();

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ssml = (text) =>
  `<speak version="1.0" xml:lang="ta-IN" xmlns="http://www.w3.org/2001/10/synthesis"><voice name="${TAMIL_VOICE}"><prosody rate="-6%">${esc(text)}</prosody></voice></speak>`;

const TMP = join(tmpdir(), 's2c-tamil-voice.txt');
async function recordEdge(text, file) {
  writeFileSync(TMP, text, 'utf8'); // a file, so Tamil letters survive the Windows command line
  for (let attempt = 1; attempt <= 4; attempt++) {
    const r = spawnSync('python', ['-m', 'edge_tts', '--voice', TAMIL_VOICE, '--rate=-6%', '--file', TMP, '--write-media', file], { encoding: 'utf8' });
    if (r.status === 0 && existsSync(file) && statSync(file).size > 1000) return;
    if (existsSync(file)) rmSync(file);
    await new Promise((z) => setTimeout(z, 2000 * attempt));
    if (attempt === 4) throw new Error(`edge-tts failed: ${(r.stderr || '').trim().split('\n').pop()}. Run the script again: finished files are kept.`);
  }
}

async function record(text, file) {
  if (ENGINE === 'edge') return recordEdge(text, file);
  for (let attempt = 1; attempt <= 4; attempt++) {
    const res = await fetch(`https://${REGION}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: 'POST',
      headers: { 'Ocp-Apim-Subscription-Key': KEY, 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3', 'User-Agent': 'step2code-voice' },
      body: ssml(text),
    });
    if (res.ok) {
      writeFileSync(file, Buffer.from(await res.arrayBuffer()));
      return;
    }
    if (res.status === 401 || res.status === 403) throw new Error('Azure refused the key (401/403). Check AZURE_SPEECH_KEY and AZURE_SPEECH_REGION.');
    if (res.status === 429 || res.status >= 500) {
      await new Promise((z) => setTimeout(z, 1500 * attempt)); // free tier: slow down and try again
      continue;
    }
    throw new Error(`Azure said ${res.status}: ${(await res.text()).slice(0, 200)}`);
  }
  throw new Error('Azure is busy. Run the script again in a minute: finished files are kept.');
}

const manifest = {};
let made = 0;
let kept = 0;
let chars = 0;
for (const slug of TAMIL_SLUGS) {
  const beats = tamilBeats(tamilLesson(slug));
  const dir = join(OUT, slug);
  mkdirSync(dir, { recursive: true });
  const names = beats.map((b) => audioName(b.ta));
  for (const [i, b] of beats.entries()) {
    const file = join(dir, names[i]);
    if (existsSync(file)) {
      kept++;
      continue;
    }
    await record(b.ta, file);
    made++;
    chars += b.ta.length;
  }
  // old recordings of texts that changed
  for (const f of readdirSync(dir)) if (!names.includes(f)) rmSync(join(dir, f));
  manifest[slug] = names;
  console.log(`🎙️  ${slug}: ${names.length} recordings`);
}
writeFileSync(join(OUT, 'manifest.json'), JSON.stringify(manifest));
console.log(`\n✅ Done: ${made} new, ${kept} already there (${chars} characters, ${ENGINE}). Now run: npm run build`);
