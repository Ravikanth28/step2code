// Checks every concept short (src/data/shorts/<module>/<slug>.ts):
//  - the scenes add up to 70 seconds, the hook comes first and the finish last
//  - answer numbers, line numbers and step times are inside the scene
//  - pictures exist, the narration fits the time (about 2.4 words a second, and the real recording when there is one)
//  - the "Code it yourself" program runs in the site's own C runners (the same ones the Playground uses)
//  - a watch scene's last output is what its code really prints (when the snippet can be run)
//  - the trace table program (if any) runs
//
//   npm run check-shorts            (all)     npm run check-shorts -- data-types   (one)
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const only = process.argv.slice(2);
const vite = await createServer({ root: ROOT, logLevel: 'error', server: { middlewareMode: true, hmr: false }, appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] } });
const { SHORTS, loadShort, hasShortFile } = await vite.ssrLoadModule('/src/data/shorts/index.ts');
const { SHORT_SECONDS, shortLength, shortAudioName } = await vite.ssrLoadModule('/src/data/shorts/types.ts');
const { PIC_NAMES } = await vite.ssrLoadModule('/src/components/shorts/pics.tsx');
const { runProgram } = await vite.ssrLoadModule('/src/lib/cprog.ts');
const { runMemOutput } = await vite.ssrLoadModule('/src/lib/cmem.ts');
const { course } = await vite.ssrLoadModule('/src/data/course.ts');

const lessons = new Set(course.flatMap((m) => m.lessons.map((l) => l.slug)));
const norm = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
const lastOut = (steps) => steps.reduce((o, s) => (s.out !== undefined ? s.out : o), null);

// the same choice the Playground makes: pointers, structs and the heap use the memory engine
const NEEDS_MEM = /\bstruct\b|\bmalloc\b|\bcalloc\b|\bfree\s*\(|->|\bNULL\b|\b(?:int|char|float|double|void|long)\s*\*/;
function runStep(lines, input) {
  try {
    const steps = runProgram(lines, input, 20000);
    const last = steps[steps.length - 1];
    if (!last) return { error: 'no steps' };
    if (last.kind === 'error') return { error: last.note, out: last.out };
    return { out: last.out };
  } catch (e) {
    return { error: String(e?.message ?? e) };
  }
}
function runMem(lines, input) {
  try {
    const r = runMemOutput(lines, input, 20000);
    return r.error ? { error: r.error, out: r.out } : { out: r.out };
  } catch (e) {
    return { error: String(e?.message ?? e) };
  }
}
function run(lines, input = '') {
  if (NEEDS_MEM.test(lines.join('\n'))) return runMem(lines, input);
  const a = runStep(lines, input);
  if (!a.error) return a;
  const b = runMem(lines, input);
  return b.error ? a : b;
}
const wrap = (code) => ['#include <stdio.h>', '#include <string.h>', '#include <stdlib.h>', 'int main() {', ...code, 'return 0;', '}'];

let errors = 0;
let warns = 0;
let checked = 0;
let ran = 0;
const missing = [];
for (const e of SHORTS) {
  if (only.length && !only.includes(e.slug)) continue;
  if (!hasShortFile(e)) {
    missing.push(e.slug);
    continue;
  }
  const s = await loadShort(e);
  checked++;
  const bad = (m) => (errors++, console.log(`❌ ${e.slug}: ${m}`));
  const warn = (m) => (warns++, console.log(`⚠️  ${e.slug}: ${m}`));
  if (s.slug !== e.slug) bad(`slug in file is "${s.slug}", the list says "${e.slug}"`);
  if (s.title !== e.title) warn(`title in file is "${s.title}", the list says "${e.title}"`);
  if ((s.more ?? []).length < 2) warn('give 2 more bugs in "more" (the lesson Bug pidi practice uses them)');
  if (!lessons.has(e.lesson)) bad(`lesson "${e.lesson}" is not in the course`);
  const total = shortLength(s);
  if (total !== SHORT_SECONDS) bad(`scenes add up to ${total}s, not ${SHORT_SECONDS}s`);
  if (s.scenes[0]?.kind !== 'hook') bad('the first scene must be the hook');
  if (s.scenes[s.scenes.length - 1]?.kind !== 'finish') bad('the last scene must be the finish');
  if (!s.scenes.some((x) => x.kind === 'bug')) bad('no bug scene');
  if (!s.scenes.some((x) => x.kind === 'watch')) bad('no watch scene');
  s.scenes.forEach((sc, i) => {
    const at = `scene ${i + 1} (${sc.kind})`;
    if (!(sc.d >= 4 && sc.d <= 22)) bad(`${at}: d=${sc.d} (use 4–22 seconds)`);
    if (!sc.say || /[{}`]/.test(sc.say)) bad(`${at}: say is empty or has { } or back ticks (it is read aloud)`);
    const words = sc.say.split(/\s+/).length;
    const maxWords = Math.floor((sc.d - 1) * 2.4);
    if (words > maxWords) warn(`${at}: ${words} words may not fit in ${sc.d}s (keep to ${maxWords})`);
    const clip = join(ROOT, 'public', 'audio', 'shorts', 'en', s.slug, `${shortAudioName(sc.say)}.json`);
    if (existsSync(clip)) {
      const ms = JSON.parse(readFileSync(clip, 'utf8')).ms;
      if (ms / 1000 > sc.d + 0.3) warn(`${at}: the recording is ${(ms / 1000).toFixed(1)}s, longer than the scene (${sc.d}s): shorten "say"`);
    }
    for (const [t] of sc.cap ?? []) if (t >= sc.d) bad(`${at}: caption at ${t}s is after the scene ends`);
    if (sc.kind === 'hook' && !(sc.answer >= 0 && sc.answer < sc.options.length)) bad(`${at}: answer ${sc.answer} is not an option`);
    if (sc.kind === 'hook' && sc.say.split(/\s+/).length > 12) warn(`${at}: the hook answer shows at 4s, so keep its say to 12 words`);
    for (const [, c] of sc.cap ?? []) if (c.length > 30) warn(`${at}: caption "${c}" is longer than 30 characters`);
    if (sc.kind === 'rule' && sc.lines.length > 4) bad(`${at}: at most 4 rule lines`);
    if (sc.kind === 'story') {
      if (!PIC_NAMES.includes(sc.pic)) bad(`${at}: picture "${sc.pic}" does not exist`);
      if (sc.pic2 && !PIC_NAMES.includes(sc.pic2)) bad(`${at}: picture "${sc.pic2}" does not exist`);
      if (sc.cards.length > 4) bad(`${at}: at most 4 cards`);
    }
    if (sc.kind === 'bug' || sc.kind === 'watch') {
      const long = sc.code.find((l) => l.length > 40);
      if (long) warn(`${at}: line longer than 40 characters may be cut on phones: ${long}`);
      if (sc.code.length > 10) warn(`${at}: ${sc.code.length} code lines (keep to about 8)`);
    }
    if (sc.kind === 'bug') {
      if (!(sc.bad >= 1 && sc.bad <= sc.code.length)) bad(`${at}: bad line ${sc.bad} is not in the code`);
      if (!(sc.answer >= 0 && sc.answer < sc.options.length)) bad(`${at}: answer ${sc.answer} is not an option`);
    }
    if (sc.kind === 'watch') {
      let prev = -1;
      for (const st of sc.steps) {
        if (st.at < prev) bad(`${at}: steps are not in time order (${st.at})`);
        prev = st.at;
        if (st.at >= sc.d) bad(`${at}: a step at ${st.at}s is after the scene ends`);
        if (st.ln != null && !(st.ln >= 1 && st.ln <= sc.code.length)) bad(`${at}: line ${st.ln} is not in the code`);
        if (st.mark && !(st.mark.ln >= 1 && st.mark.ln <= sc.code.length)) bad(`${at}: marked line ${st.mark.ln} is not in the code`);
        if (st.tree && st.tree.v.length > 15) bad(`${at}: a tree shows at most 15 nodes`);
      }
      // does the code really print what the scene shows?
      const want = lastOut(sc.steps);
      if (want != null && !sc.code.some((l) => /\bmain\s*\(/.test(l))) {
        const r = run(wrap(sc.code));
        if (!r.error) {
          ran++;
          if (norm(r.out) !== norm(want)) bad(`${at}: shows output "${want}" but the code prints "${norm(r.out)}"`);
        }
      }
    }
  });
  for (const [j, b] of (s.more ?? []).entries()) {
    if (!(b.bad >= 1 && b.bad <= b.code.length)) bad(`more bug ${j + 1}: bad line ${b.bad} is not in the code`);
    if (!(b.answer >= 0 && b.answer < b.options.length)) bad(`more bug ${j + 1}: answer ${b.answer} is not an option`);
  }
  const p = run(s.play.code.split('\n'), s.play.input ?? '');
  if (p.error) bad(`"Code it yourself" program does not run: ${p.error}`);
  if (s.trace) {
    // the lesson's trace table runs it in the step engine, like TraceQuiz
    const tl = s.trace.lines;
    const t = runStep(tl, s.trace.input ?? '');
    if (t.error) bad(`trace program does not run in the step engine: ${t.error}`);
    if (!/\b(for|while)\b/.test(tl[s.trace.loopLine] ?? '')) bad(`trace loopLine ${s.trace.loopLine} must be the 0-based index of the for / while line (lines[${s.trace.loopLine}] is "${tl[s.trace.loopLine] ?? ''}")`);
    else {
      const rounds = runProgram(tl, s.trace.input ?? '', 700).filter((x) => x.loop?.line === s.trace.loopLine).length;
      if (!rounds) bad('the trace table would have no rows');
      else if (rounds > 10) warn(`the trace table has ${rounds} rows (keep to about 8)`);
    }
    for (const w of s.trace.watch) if (!new RegExp(`\\b${w}\\b`).test(tl.join('\n'))) bad(`trace watches "${w}", which is not in the program`);
  }
}
await vite.close();
console.log(`\n${checked} shorts checked (${ran} watch outputs compared with the real run), ${errors} errors, ${warns} warnings.${missing.length && !only.length ? ` ${missing.length} not written yet.` : ''}`);
process.exit(errors ? 1 : 0);
