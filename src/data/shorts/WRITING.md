# Writing a concept short

One short = one C idea in **70 seconds**, played in a phone-shaped player with an English voice.
The list of all shorts (slug, lesson, title) is `src/data/shorts/index.ts`. Each short is one file:
`src/data/shorts/<module id>/<slug>.ts`, which `export default`s a `Short` (types: `src/data/shorts/types.ts`).

Read these three finished shorts first and copy their shape: `basics/data-types.ts`, `basics/variables.ts`, `basics/printf.ts`.

## The 8 scenes (they must add up to exactly 70 seconds)

| # | kind | usual length | what it does |
|---|---|---|---|
| 1 | `hook` | 7 | A question with 2–3 options. The answer shows at 4 s. |
| 2 | `story` | 8 | A real-life picture and 2–4 cards: [real thing, C idea]. |
| 3 | `memory` or a 2nd `watch` | 10–13 | Boxes in RAM, or a second animation. |
| 4 | `watch` | 12–17 | The code runs: the line lights up, boxes change, output appears. |
| 5 | `watch` (the fix or the next case) | 7–10 | Optional; drop it and make others longer. |
| 6 | `rule` | 6–8 | 2–4 lines: [code or keyword, meaning]. |
| 7 | `bug` | 9–12 | "Bug pidi": one wrong line, 2–3 fix choices. Auto-reveals 1.6 s before the end. |
| 8 | `finish` | 7–8 | Bit cheers, XP, "Code it yourself", next short. |

Hook first, finish last, at least one `watch`, exactly one `bug`. Use whole seconds.

## Narration (`say`) — it is read aloud by a voice

- The voice speaks about **2.3 words a second**, and every full stop adds a pause of about 0.6 s.
  Keep each scene's words to **(d − 1) × 2.4**. Fewer full stops = more words fit (use commas).
- Hook `say`: at most 12 words, ending with the question.
- Bug `say`: at most about 15 words ("Bug hunt! …").
- Plain, friendly spoken English for first-year students in India. Short sentences. No jargon without meaning.
- Say symbols as words: "percent d", "plus plus", "equals equals", "and and", "not equal", "backslash n", "arrow".
- No `{ }` or back ticks in `say` (they are read aloud). Numbers are fine.
- The words should match what is on screen at that moment: steps in a watch scene happen roughly when the voice
  says them (count about 0.43 s per word, plus 0.6 s per full stop).

## Screen text

- `{word}` shows a word in gold; `` `code` `` shows code font. Use them in `q`, `head` and rule lines.
- Hook `q` ≤ 50 characters. Heads ≤ 32 characters. Captions (`cap`) ≤ 30 characters, 1–2 per scene, inside the scene.
- Code lines ≤ 40 characters, at most 8 lines per code box. Use short names.
- Story cards: ≤ 4, each side ≤ 22 characters.
- Watch visuals: at most two kinds at once (e.g. `vars` + `arr`). Arrays ≤ 8 boxes, grids ≤ 4×4, lists ≤ 5 nodes,
  stacks ≤ 5 items, buckets ≤ 5, trees ≤ 15 nodes (level order, `null` for a gap).
- `story.pic` must be a name from `PIC_NAMES` in `src/components/shorts/pics.tsx` (about 170 icons, plus the drawn
  scenes `auto`, `jars`, `board`). `pic2` adds a second picture with an arrow.

## Content rules

- **Our own examples only.** Use everyday Indian life (trains, buses, cricket, canteen, hostel, exam hall, ration
  shop, mobile recharge, kitchen, library, temple queue …). Do not copy any YouTube channel, book or course: no
  names, examples, mascots or designs from anywhere else. The analogy must be correct, not just cute.
- Teach exactly what the lesson teaches (read the lesson file: `src/pages/learn/lessonFiles.ts` maps a lesson slug
  to its file in `src/pages/learn/lessons/`). Do not contradict it.
- Every output shown must be what the code really prints. The checker runs watch code (wrapped in `main`) in the
  site's own C engine and compares the last `out`.
- `play.code`: a complete small program (with `#include`s and `main`) that runs in the Playground. Give `play.input`
  when it uses `scanf`.
- `more`: 2 more bugs (same `BugData` shape) for the lesson's Bug pidi practice.
- `trace` (only when the idea has a loop): a full program for the lesson's trace-table practice. It runs in the step
  engine (`src/lib/cprog.ts`: no pointers, structs or malloc). `loopLine` is the **0-based index** in `lines` of the
  `for` / `while` line. `watch` = 1–3 variable names. Keep it to about 3–8 rounds.
  `task` looks like "Fill i, s and T/F at every check."

## Check

```
npm run check-shorts -- <slug> <slug> …
```

Fix every ❌ and ⚠️. After recording (`npm run shorts-voice`), the checker also warns when a recording is longer than
its scene: shorten that `say`.
