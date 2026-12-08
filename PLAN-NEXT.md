# Step2Code: where we are and what comes next

> **For the next Claude session:** read this whole file first. It explains the project, what is finished,
> how the Tamil slide lessons work, and the full plan of additions (inspired by the teaching style of Tamil
> tech shorts). Work through the plan **one phase at a time**. Before building each phase, write the plan for
> it in chat as a short list and ask the user for OK (the user prefers plans in chat, not popups).

Last updated: 7 Dec 2026 (later the same day: **read section 6 first**: it has the newest decisions and overrides parts of section 4)

---

## 1. The project in one minute

- **Step2Code**: a website that teaches **C programming** to first-year college students (Tamil Nadu),
  step by step, with animations. Built with React + Vite + TypeScript. The server is `server/index.mjs`
  (Node). Data goes to Supabase in production, or to a local folder when the Supabase variables are empty.
- Folder: `C:\Users\aravi\project_ervamp\project_try\New folder\jee\step2code` (not a git repo).
- Live site: https://step2code.sidanex.com (custom domain, DNS CNAME at Hostinger → Render service step2code-2ud1.onrender.com; the old onrender address 301-redirects pages there when PUBLIC_URL is set).
- Commands:
  - `npm run dev`: local development
  - `npm run build`: type check + build + prerender (always run before saying "done")
  - `npx tsc --noEmit -p .`: type check only
  - `npm run tamil-voice`: makes the Tamil voice MP3s (see section 3)

### What the user wants (always follow)
- **Easy and animated.** Every animation needs moving visuals, the current code line lit up, captions, and
  **play / pause / step / reset** controls.
- **Never remove existing content.** Only add or improve.
- Tamil content is written in **Tanglish** (Tamil in English letters) on screen, with Tamil script for the voice.
- Tamil explanations are **narrated slides with real-life examples**, not plain text.
- Before building a new module or a big feature: **write the plan in chat as a list, ask for OK, then build.**
- Every DSA/story page needs a matching looping picture.
- Test everything in the browser before saying it works. Keep the user posted with short updates.

### Safety rules (carry these over)
- Never print secrets from `server/.env`. Never commit or push unless asked (and it is not a git repo anyway).
- Try destructive actions only on a throwaway local test server, never on the real Supabase or the live site.
- The user creates and enters real secrets (keys, tokens) themselves.
- Use the YouTube channel only as **inspiration for teaching methods**. Do not copy its content, names,
  branding, mascot or designs: every example and visual must be our own.

---

## 2. Finished features (all built and tested)

1. **Report a problem** button on lessons and pages.
2. **Hardest questions** list.
3. **Certificates**.
4. **Teacher assignments**: teachers pick lessons/problems for a year + department with a due date. Students see
   them on the dashboard and get bell notifications. Admin page: `/admin/assignments`.
5. **Offline mode**: service worker `public/sw.js`. Lessons and the Tamil audio keep working without internet.
6. **Tamil explanations**: the "தமிழ்" switch on Module 1–3 lessons (19 lessons). See section 3.

**Still pending for the user:**
- Run `server/supabase/010_records.sql` in Supabase (needed for reports, certificates and assignments).
- Delete `certificate-sample.html` if it is still there.
- Ask a Tamil-speaking teacher to read and listen to the Tamil lessons.
- Deploy: make sure the `public/audio/ta/` folder (295 MP3s + `manifest.json`, about 20 MB) goes to Render.

---

## 3. How the Tamil slide lessons work (important for every addition below)

### Files
| File | What it holds |
|---|---|
| `src/data/tanglish.ts` | Base content per lesson: `icon`, `idea`/`ideaTa`, `scene` pictures, `example`/`exampleTa`, `code[]`, `steps[]` (`line`, `say`, `ta`), `output`, `points`/`pointsTa`, `wrong`/`right`/`mistake`/`mistakeTa`, `recap`/`recapTa` |
| `src/data/tanglishMore.ts` | `how[]`/`howTa` (timeline), `state[]` (memory boxes, check, output after each code step; **length must equal `steps.length`**), `quiz` |
| `src/data/tanglishDeep.ts` (+ `tanglishDeep1/2/3.ts`) | Deeper parts: `why`, `scene2`/`example2`, `tips`, `wrong2`/`right2`/`mistake2`, `exam` |
| `src/lib/tamilBeats.ts` | Joins the 3 data files (`tamilLesson(slug)`), builds the ordered narration list `tamilBeats()`; each **Beat** = `{slide, step, part, caption, say, ta, wait?}`; `audioName(ta)` = file name from a hash of the voice + Tamil text |
| `src/components/learn/Tanglish.tsx` | The player: `TamilToggle`, `TamilBox`; `Stage` draws each slide (switch on `beat.slide`, and `beat.part` for the second part) |
| `src/styles/account.css` | All `.ts-*` styles (at the end of the file) |
| `scripts/tamil-voice.mjs` | Makes the MP3s. Uses **edge-tts** (free, voice `ta-IN-PallaviNeural`) when there is no Azure key; uses the official Azure Speech service if `AZURE_SPEECH_KEY` + `AZURE_SPEECH_REGION` are in `server/.env`. Only new or changed texts are recorded. Writes `public/audio/ta/<slug>/<hash>.mp3` + `public/audio/ta/manifest.json` |
| `public/sw.js` | Offline: `/audio/` files cache-first, the manifest network-first |

### The 8 slides
1. Idhu enna? (+ part 2 "Edhukku venum?")
2. Real life example (+ Example 2)
3. Eppadi work aagudhu? (timeline)
4. Code la paarpom (lit code line, memory boxes, true/false check, output console)
5. Mukkiyamaana points (+ extra tips 💡)
6. Thappu vs Sari (+ Mistake 2)
7. Test pannunga (quiz; the player waits for an answer)
8. Nyabagam vachukko (trophy + "Exam / interview la ketpaanga" card)

About 15 narrated beats per lesson, 295 in total.
Voice fallback order: recording → the device's Tamil voice → English voice reading the Tanglish.

### Rules when adding content
- `…Ta` fields are read by the voice: **Tamil script only**, with no English letters, digits, back ticks or code
  symbols. Spell English and code words the way people say them (ப்ரிண்ட் எஃப், செமிகோலன்). Numbers in Tamil words.
  Use short sentences with full stops.
- Tanglish fields: casual, friendly-senior tone; code inside `back ticks`.
- After changing any text: run `npm run tamil-voice` (records only what changed), then `npm run build`.
- Check script idea: load modules with `vite.ssrLoadModule` (see `scripts/tamil-voice.mjs`), and check that
  `state.length === steps.length`, that `…Ta` has no Latin letters, and that the quiz answer index is valid.

### Local test server
```powershell
$env:SUPABASE_URL=''; $env:SUPABASE_SERVICE_ROLE_KEY=''; $env:ADMIN_INVITE_CODE='<pick one>'; $env:DEMO_ADMIN_PASSWORD='<pick one>'; $env:PORT='8819'; $env:DATA_DIR='<a temp folder>'; node server/index.mjs
```
Lesson page: `http://localhost:8819/app/learn/<slug>` (e.g. `if-else`). Restart the server after each build
(it reads some lists only at startup). If port 8819 is busy, an old server is still running.

---

## 4. The plan: all possible additions

**Inspiration:** Tamil tech shorts (e.g. the channel @GenRavi). Their recipe is:
- a guess-first hook with a 3-2-1 countdown;
- a local, famous real-life story;
- a slow-vs-smart race shown in numbers;
- one simple rule, then values animating;
- a code panel with output;
- an interview twist;
- karaoke Tamil subtitles;
- big bold text with one coloured keyword;
- a "code it yourself" ending;
- one idea in about 60 seconds.

We take the **methods**, never their content.

> **Update (7 Dec):** 4.2 (story titles in the "X = concept? 🏏" pattern) is dropped: too close to the reference
> channel. 4.3 (Shorts mode) is replaced by the concept shorts plan in section 6.3. See section 6.1 for fixes
> needed before 1.1 and 1.2.

Recommended order: **Phase 1 → 2 → 3 → 4 → 5**. Each phase ends with: type check, build, re-record voice if
the text changed, test in the browser (desktop + mobile + dark mode), and a short report to the user.

---

### Phase 1: Hook and subtitles (biggest win)

**1.1 Hook slide ("Guess pannunga!") before "Idhu enna?"**
- New data per lesson, `hook: { q, qTa, options: string[], answer, reveal, revealTa }`, e.g.
  `printf("%d", 7/2)` → 3.5 or 3? It goes in a new file, `src/data/tanglishHook.ts`, following the `tanglishDeep` pattern.
- Slide shows the puzzle in big text with 2–3 option chips, a **3·2·1 countdown** ring animation, then the
  answer pops with a "Why? Indha lesson la paarpom 👇" line.
- The student may tap a guess; no marks, just fun. If not, the countdown reveals it.
- Add `SLIDES[0] = 'Guess pannunga!'` (9 slides): update `tamilBeats`, the `Stage` switch, and `.ts-dots` to 9 columns.
- Narration: question beat, then reveal beat.

**1.2 Karaoke subtitles (each word lights up with the voice)**
- edge-tts can save word timings: `--write-subtitles <file>.vtt` (WordBoundary). Change `recordEdge` in
  `scripts/tamil-voice.mjs` to save `<hash>.vtt` next to each MP3, or convert them to one small JSON per lesson:
  `[[startMs, endMs, word], …]`.
- The player shows the **Tamil script line** (optional toggle: Tamil script / Tanglish) under the stage, and
  highlights the current word using `audio.currentTime` (`requestAnimationFrame` loop).
- Fallback when there are no timings: highlight words evenly over the audio duration.
- Add a "அ / A" toggle button for Tamil script or Tanglish captions.
- The service worker already caches `/audio/`, so timings work offline too.

**1.3 Bigger, bolder slide text**
- Each slide gets a short **headline** (3–6 words) with one keyword in colour, like "if = **rendula onnu**".
- Data: optional `head` per slide part, or generated (e.g. from `recap`).
- CSS: dark-gradient stage option, 28–34px headline, a keyword `<mark>` style, a kinetic "slide-up" text animation.
- Keep light mode and dark mode readable.

---

### Phase 2: Show, don't tell

**2.1 Slow vs smart race (🐢 vs 🐇)**
- For lessons where it fits (loops later, operators, conditions, arrays, searching): two lanes with step
  counters. The slow way counts up (1, 2, 3 … 54 steps) while the smart way finishes in 1 step.
- A growing-numbers table animates: n = 10 → 100 → 1,000 with steps for each way.
- Data: `race?: { slow: {label, steps}, fast: {label, steps}, table?: [n, slow, fast][] }`.
- Reusable component: `src/components/learn/Race.tsx`, usable in English lessons too.

**2.2 Rule + live values**
- Slide pattern: one big rule ("expected − actual = missing"), then array boxes light up one by one with a
  ▲ pointer and a running total (`sum = 10`).
- Extend the code slide's `state` with `ptr?: number` and `arr?: string[]` for array lessons (Module 5+).

**2.3 Code panel upgrade**
- Editor look: a title bar with three dots and the file name `main.c`, line numbers, the lit line and a
  **typing animation** for the first show.
- Output panel types character by character.
- One-line takeaway under the output (e.g. "`=` assign · `==` compare").

**2.4 Looping story pictures**
- Every story/example gets a small looping animated picture (CSS/SVG), matching the memory rule.
- Make the reusable scene parts once: shop counter, bus, cricket pitch, exam paper, phone, ATM.

---

### Phase 3: Practice and interview

**3.1 "Code it yourself" button**
- At the end of each Tamil lesson (and the English lesson), a button opens **our C playground**
  (`/app/playground`, file `src/pages/app/CPlayground.tsx`) with that lesson's code already loaded.
- Check how CPlayground starts its code (around line 260; it also has saved programs, see `MyPrograms.tsx`).
  Add a safe handoff: `sessionStorage['s2c-play-code']` (or `?lesson=<slug>`), read once, never overwriting
  a student's saved program without asking.
- Add a small challenge: "Ippo `balance` ah 900 nu maathi run pannunga: enna varum?"

**3.2 Twist card ("Interviewer next ketpaanga…")**
- After the quiz: one harder follow-up question with a reveal, e.g. "if (x = 0) run aagumaa?"
- Data: `twist: { q, qTa, a, aTa }`. A narrated beat with `wait: true` until the student taps "Answer paaru".

**3.3 Quiz upgrade**
- Two or three questions per lesson instead of one; streak stars; XP for correct answers (use the existing
  XP system).
- A wrong answer offers "Indha slide ah thirumba paaru" (jump to the slide that explains it).

**3.4 Free PDF notes**
- A "Download Tamil notes (PDF)" button per lesson or module: a printable page made from the same data
  (idea, example, code, points, mistakes, exam). Make it as a print-styled HTML route, so "Save as PDF" works offline.

---

### Phase 4: Motivation and navigation

**4.1 Metro roadmap 🚇**
- Course page: modules as **stations on a metro line**. Finished stations light up green, and a train or key icon
  sits at the current lesson. Tap a station to open it.
- Uses the existing progress (`s2c-progress-v1`). Animated line fill.
- Can also show a placement roadmap later (C → DSA → interviews).

**4.2 Local, famous story titles**
- Each lesson gets a catchy question title with an emoji, shown on the lesson card and the Tamil hook, e.g.
  "IPL score board = variables? 🏏", "Ration card number = int ah? 🪪", "Bus ticket = scanf? 🚌".
- Data: `story?: string` in the hook file. Every story must be our own.

**4.3 60-second "Shorts mode"**
- A vertical, full-screen, auto-playing version of each Tamil lesson: hook → story → rule → code →
  twist → "code it yourself", about 60 seconds, made from the same beats (chosen subset).
- Swipe or arrow for the next lesson (like shorts). Good for phones and quick revision before exams.
- Route idea: `/app/shorts` and `/app/shorts/<slug>`.

**4.4 Mascot**
- Our own friendly mascot (the site already has a robot helper on lesson pages). It reacts on slides:
  thinks during the countdown, cheers on correct answers, points at the lit code line. CSS/SVG only.

---

### Phase 5: More lessons and polish

**5.1 Tamil lessons for Module 4 onward**
- Loops, arrays, strings, functions, pointers, structures, files: same full format (base + more + deep +
  hook + race where useful). Do it **one module at a time**, asking the user before each (lesson list first).

**5.2 Teacher tools**
- Assignments can include "watch the Tamil lesson" as an item. The teacher sees who finished it (track
  `tamil-<slug>` done when the recap is reached).

**5.3 Voice options**
- Male voice option (`ta-IN-ValluvarNeural`) as a toggle; record both with the script (`--voice` option).
- Slower "learner speed" recordings, or rely on the existing speed control (0.8 / 1 / 1.2).

**5.4 Analytics (privacy-safe)**
- Count which slide students drop off at and which quiz questions they miss (no personal data), to improve the
  content. Show it on the admin page.

**5.5 Accessibility and performance**
- Captions are always visible; keyboard controls (space = play/pause, arrows = step); reduced motion is respected
  (already in CSS).
- Lazy-load the audio; preload only the next clip. Keep the total audio size in check (~20 MB now).

---

## 5. Suggested first message for the new session

> "Read PLAN-NEXT.md in the step2code folder. Then start Phase 1 (hook slide, karaoke subtitles, bold text).
> Show me the plan for Phase 1 in chat first."

(Superseded on 7 Dec: the next work is the shorts pilot, section 6.3, and the English features, section 6.4.)

---

## 6. Decisions on 7 Dec 2026 (newest; read before section 4)

### 6.1 Problems found when checking this plan against the code
- **Karaoke (1.2):** edge-tts 7.4.2's CLI `--write-subtitles` writes **sentence** timings as SRT, not word VTT.
  Use the Python API instead: `edge_tts.Communicate(text, voice, rate='-6%', boundary='WordBoundary')` and read
  the stream (tested: Pallavi returns a start/end time for every Tamil word). The voice script skips existing
  MP3s, so it must re-record any clip that has no timing file (audio and timings must come from the same run).
  The Azure REST path gives no word timings: use the "spread words evenly" fallback there.
- **Hook slide (1.1):** slide numbers are hard-coded in `tamilBeats`, the `Stage` switch, and the two quiz checks
  `slide === 6` / `slide !== 6` in `Tanglish.tsx` (about lines 395 and 404). Use slide ids instead of numbers.
  Recordings are matched to beats by position, so after adding beats re-run `npm run tamil-voice` and deploy the
  new `manifest.json`.
- **Tamil data is in the main bundle:** all `tanglish*.ts` data is in `dist/assets/index-*.js` (1.2 MB), which every
  visitor downloads, including the Tamil version of paid lessons. The build's paid-content check does not cover these
  files. Load a lesson's Tamil data only when the switch is on, and gate paid lessons. Do this before adding more Tamil.
- **Reuse, don't rebuild:** `BigOGrowth.tsx` (step counters, doubling table), `ArrayScenes.tsx` `BoxRow` (array boxes
  with pointers), `Robot.tsx` "Bit" (moods: think, happy, celebrate…), `programStore.createProgram()` (makes a new
  program; returns `null` at the 40-program limit).

### 6.2 Reference channel rule (from the user)
GenRavi is **reference only**. The same genre is fine (vertical short, hook, moving objects with the code line lit,
one rule, practice at the end). Never their stories, names, colours, presenter, wording or branding.

### 6.3 Concept shorts (look approved by the user)
- **One short per concept: 114 shorts.** 106 lessons; 8 lessons become 2 shorts each (Relational / Logical,
  switch / `?:`, break / continue, Insert / Delete, Queue / Circular queue, Two pointers / Sliding window,
  Prefix sums / Hashing, Stack & queue with lists / Doubly linked list). The 6 collection lessons (Famous lab programs,
  Function lab programs, Classic interview problems, and the linked list, hashing and tree interview lessons)
  get one "Top 3" short each.
- **70 seconds, 8 scenes:** Hook 7s · Story 8s · Memory 12s · Watch 13s · Fix 7s · Rule 6s · Bug pidi 10s ·
  Finish 7s (scenes can change per concept; total stays 70s).
- **Premium look (approved mockup, Data types):** deep navy `#0b1022`, gold `#f5b84b` for the keyword and highlights,
  blue `#5b8cff`, green `#2fbf8a` correct, red `#e5484d` wrong. Eight story-style progress bars and a timer on top;
  subtitle box where the spoken word glows gold; a code editor panel (three dots, `main.c`, line numbers, lit / wrong /
  fixed lines, output); drawn SVG objects (e.g. auto rickshaw with fare meter); Bit cheering at the end; XP + streak;
  buttons "Code it yourself" and "Full lesson"; "Next short" card.
- **Interactive (better than a video):** tap a guess in the hook; Bug pidi has a 10s timer and tap-to-fix (+10 XP,
  else the answer shows itself); pause / step / replay; 1× / 2×; swipe or arrow keys for the next short.
- **Free for everyone** (they are the advertising). Each short's data loads only when it opens.
- **Voice:** English first (Indian English voice), with captions; the player has a language switch so Tamil can be
  added later through the same voice pipeline.
- Routes `/app/shorts` (feed) and `/app/shorts/<slug>`; a "Watch short" button on each lesson.
- **Order:** pilot of 3 (Variables, Data types, printf) → user approves → module by module, showing the short list and
  story ideas before each module.
- Optional later: MP4 export (1080×1920 with voice) for YouTube/Instagram. Needs Playwright + ffmpeg: ask first.

### 6.4 English features chosen, and their plans
| # | Feature | Free | Basic | Premium |
|---|---|---|---|---|
| 13 | Concept shorts | all | all | all |
| 4 | Read aloud (English, device voice) | on lessons they can open | yes | yes |
| 7 | Better error panel in the playground | arrow on the line + plain explanation | + "Show me the fix" (before → after) | yes |
| 6 | Bug pidi at the end of each lesson | first lesson of each module | modules 1–9 | modules 10–12; link to Bug Hunt |
| 3 | Trace table practice (fill the dry-run table) | first lesson of each module | modules 1–9 | modules 10–12 |
| 15 | Download a module for offline | no | modules 1–9 | modules 10–12 |

- Offline + plan ends or logout: delete the cached paid lessons.
- Add the new items to the Pricing page cards.
- Suggested build order: 7 → 15 → 4 → 6 → 3, with the shorts pilot alongside.

### 6.5 Ideas offered but not chosen yet
Explain my code (playground, line by line), predict each step, "Didn't get it" button, Revise today (1/3/7 days),
Lab record helper (Aim, Algorithm, Program, Output, Result), semester exam prep, class report per assignment,
class live mode, metro roadmap.

### 6.6 Tamil status (checked 7 Dec)
- Done: 19 of 106 lessons (Modules 1–3); 295 of 295 voice clips current; the live site serves the same manifest.
- Missing: Modules 4–12 (87 lessons, about 1,300 clips, about 90 MB), and new code-slide visuals for them: loop rounds,
  array boxes with pointers, character boxes with `'\0'`, call stack, pointer arrows, list nodes, hash buckets, tree.
- Still pending for the user: teacher review of the Tamil, `010_records.sql` in Supabase.
  (`certificate-sample.html` is already gone.)

### 6.7 Built on 7 Dec 2026 (the user asked for everything in one run, no pilot stop)
- **Concept shorts (13):** player `src/components/shorts/ShortPlayer.tsx` + `pics.tsx`, styles `src/styles/shorts.css`,
  pages `src/pages/app/Shorts.tsx` (`/shorts`, `/shorts/<slug>`, `/app/shorts`, `/app/shorts/<slug>`), data
  `src/data/shorts/<module>/<slug>.ts` (list in `src/data/shorts/index.ts`, types in `types.ts`, how to write one in
  `src/data/shorts/WRITING.md`). Voice: `npm run shorts-voice` (edge-tts, en-IN-NeerjaNeural, +8%, word timings →
  `public/audio/shorts/en/`). Check: `npm run check-shorts` (70 s total, scene rules, narration fits the recording,
  every shown output is what the site's own C engines print, play and trace programs run).
  - **Status at the end of 7 Dec:** all **114 shorts written** (8 scenes, 70 s each), `check-shorts` → 0 errors,
    0 warnings; **910 English voice clips** recorded, none missing (39 MB). 53 shorts have a trace table; every short
    has a `play` program and 2 `more` bugs.
  - **Phone fit:** watch-scene pictures sit in a `FitBox` that shrinks them to fit above the code (they used to slide
    under the code window on phones). Small arrays share a line (decided once per scene, matrix "row" arrays stay
    stacked), a stack sits beside its arrays, 4+ value boxes get smaller, and trees are only as tall as their levels.
    Checked every watch step of all 114 shorts at 375×812: 269 of 296 scenes need no shrinking at all; the
    tightest moments shrink to about 65–70% (searching-strings scene 4 step 2, bst-insert-search scene 3,
    matrix-programs scene 4 step 2). Before the fix those 27 scenes overlapped the code.
  - Known limits from the writers: the `list` picture cannot draw backward (`prev`) arrows or a half-reversed list;
    one `grid` per step; no stepwell/roti/cricket pictures (nearby icons used).
- **Swipe feed + phone look (7 Dec, later):** `ShortPlayer.tsx` — the screen follows the finger (mouse drag too),
  the next / previous short's first frame peeks in (`Cover`), release past 20% or a flick snaps over (0.33 s), at the
  first / last short it only stretches and comes back. Mouse wheel (one short per flick), ↑ ↓ keys, the new rail
  buttons and the old prev/next buttons all use the same slide. Tap on the picture = play/pause with a big fading
  icon (buttons and guess chips still work). "Swipe up" hint once on touch screens (`s2c-shorts-swiped`). Big
  screens: a phone body (metal edge, side keys, camera pill, live clock + battery, glow behind) and a rail at the
  right (up / down, Lesson, Code it, Share). Phones: no second phone drawn, the short fills the width, Lesson /
  Code it / Share under it. `Shorts.tsx` keeps the next and previous shorts loaded so a swipe never shows "Loading".
- **Laptop height (7 Dec, later):** from 900 px wide the phone is sized by the window height
  (`--sh-chrome` in `shorts.css`: 134 px, 142 px below 1024) up to 520 px wide, and nothing sits under it: the
  page line (All shorts / Short N of 114), the play controls (standing up, Play on top) and Previous / Up next cards
  go in the column left of the phone, the rail stays on the right. Phone screen: 664 → 766 px tall at 1790×900,
  634 px at 1366×768, 586 px at 1280×720; no page scroll. Tablets and phones keep the old order (controls under the
  phone). The page line is passed to the player as `head` (and to `ContentBoundary` for the "could not load" box).
- **FastSlow lesson fix:** bug 3 said that with `fast` moving 1 step the loop check "never returns 1"; it actually
  returns 1 at once for any list of 2+ nodes (both start at head). Question, options and explanation corrected.
- **Server page list:** `/shorts`, `/shorts/<slug>`, `/app/shorts`, `/app/shorts/<slug>` added to `ROUTES` in
  `server/index.mjs` (they were answered with status 404, so search engines would have skipped the public shorts).
- **Error panel (7):** `src/lib/cfix.ts` (plain explanation + fix for: missing ; " ) }, typos in names and functions,
  = in if, ; after if, == as a statement, char from "A", scanf without &, wrong %, uninitialised, missing break,
  string ==, misleading indentation, function used before its prototype, infinite loop). Arrow in the gutter for
  everyone; "Show me the fix" (before → after, Apply) for Basic. When a program ran but a real compiler would stop
  or a line looks wrong, a yellow "Heads up" box shows instead.
- **Offline download (15):** `src/lib/offlineModule.ts` + `src/components/learn/ModuleOffline.tsx` on the course page.
  Saves a module's lesson files, practice, shorts and both voices. Free files → `s2c-offline` (never trimmed; added to
  `KEEP` in `public/sw.js`, version v2); paid files → `s2c-private` (emptied on logout, then the module shows
  "Download again"). Basic: modules 1–9, Premium: 10–12. The short player's own file is saved too (without it a saved
  short opened blank with no internet). Tested on the built site with the server stopped: a paid Module 2 lesson and
  its short (with voice) open from the saved copy.
- **Read aloud (4):** `src/components/learn/LessonReader.tsx`: "Listen" in the lesson header (app and public lesson
  pages), reads block by block with the block lit, a floating bar with back / pause / next / stop; C symbols are read
  as words. Device voice, so free and offline.
- **Bug pidi + trace table (6, 3):** `src/components/learn/LessonExtras.tsx` after the lesson, inside the lesson's own
  lock (so first lesson free, 1–9 Basic, 10–12 Premium). Bugs = the short's bug + its `more` bugs (tap the line, then
  the fix, +10 XP each). Trace table = the short's `trace` in the existing `TraceQuiz` (+25 XP). "70s short" link in
  the lesson header. Under the bugs: "More bugs › Bug Hunt" (to `/app/debug`, with a Premium tag when not open).
  Each short's last screen has "Full lesson ›" (locked lessons show the paywall / the public sign-up box).
- **Pricing:** new items added (nothing removed) to `Pricing.tsx`, `Landing.tsx`, `Paywall.tsx` perks and the admin
  paid-content summary.
- **Testing without the real Supabase:** run the API with empty Supabase values and `DATA_DIR` pointing at a throwaway
  folder (empty values are not overridden by `server/.env`), so it uses a JSON file.

### 6.8 New domain and Google (8 Dec 2026)
- **Old address redirect:** `server/index.mjs` sends GET/HEAD page requests on any `*.onrender.com` host to `PUBLIC_URL`
  with a 301 (`/api/…` is never redirected, so health checks and UptimeRobot keep working). Needs `PUBLIC_URL` set on Render.
- **Own canonical per page:** pages served from the plain `dist/index.html` (`/shorts/…`, `/contact`, `/login` …) get their
  canonical link and `og:url` rewritten by the server to their own address (before, they all named the home page).
- **Sitemap grows itself:** `scripts/prerender.mjs` keeps every address in `public/sitemap.xml` and adds the saved lesson
  pages, `/shorts` and every short that has its file (136 addresses on 8 Dec). New shorts need no sitemap edit.
- **Still for the user to do:** redeploy, set `PUBLIC_URL`, add `https://step2code.sidanex.com/` in Google Search Console,
  submit `sitemap.xml`, request indexing; update the Supabase Site URL / redirect URLs to the new domain.
