// Concept shorts: one 70-second vertical explainer per C concept (see PLAN-NEXT.md section 6.3).
// Plain data, no React: the player (src/components/shorts), the voice script (scripts/shorts-voice.mjs) and
// the checker (scripts/check-shorts.mjs) all read these files.
//
// Text markup used in titles and heads ("Mark"):
//   {word}   → shown in gold (the one keyword of the line)
//   `code`   → shown in the code font

export type Mark = string;

/** Names of the pictures the story scene can show (see src/components/shorts/pics.tsx). */
export type Pic = string;

/** A variable box on screen. */
export interface VarBox {
  /** name under the box, e.g. "fare" */
  n: string;
  /** value inside the box, e.g. "47" */
  v: string;
  /** small type label above the box, e.g. "int" */
  t?: string;
  /** a part of the value that falls off the box (e.g. ".50" when 47.50 goes into an int) */
  lost?: string;
  /** colour the box: 'bad' red, 'good' green, 'hot' gold */
  s?: 'bad' | 'good' | 'hot';
}

/** A row of array boxes (also used for strings, queues and stacks drawn sideways). */
export interface ArrBox {
  name: string;
  v: string[];
  /** pointer labels above boxes: { i: 0, j: 3 } */
  ptr?: Record<string, number>;
  /** boxes being looked at now (gold) */
  hl?: number[];
  /** boxes that are done / in place (green) */
  ok?: number[];
  /** boxes that are wrong (red) */
  bad?: number[];
  /** hide the index numbers under the boxes */
  noIdx?: boolean;
}

/** One state of the "watch" animation. Fields not given keep their value from the step before; null clears. */
export interface Step {
  /** seconds from the start of the scene */
  at: number;
  /** code line to light up (1-based) */
  ln?: number | null;
  /** mark a line red (wrong) or green (fixed), 1-based */
  mark?: { ln: number; s: 'bad' | 'good' } | null;
  vars?: VarBox[] | null;
  arr?: ArrBox[] | null;
  /** a 2D grid (matrix) */
  grid?: { name: string; v: string[][]; hl?: [number, number][]; ok?: [number, number][] } | null;
  /** a linked list: values left to right; cur = the node a pointer is on */
  list?: { v: string[]; cur?: number; ptr?: Record<string, number>; hl?: number[]; ok?: number[]; circular?: boolean } | null;
  /** a binary tree in level order (null = no node), up to 15 nodes */
  tree?: { v: (string | null)[]; cur?: number; hl?: number[]; ok?: number[] } | null;
  /** a vertical stack: bottom first. For the call stack, items look like "fact(3)". */
  stack?: { title: string; v: string[]; hl?: number } | null;
  /** hash table buckets: one string[] per bucket (the chain) */
  buckets?: { v: string[][]; hl?: number } | null;
  /** a TRUE/FALSE check badge: [expression, result] */
  check?: [string, boolean] | null;
  /** what the program has printed so far (the output console) */
  out?: string | null;
}

interface SceneBase {
  /** seconds this scene lasts (all scenes of a short add up to 70) */
  d: number;
  /** what the voice says during this scene (English, short sentences) */
  say: string;
  /** timed gold pills at the bottom: [seconds, text] */
  cap?: [number, string][];
}

/** 1. Guess first: a question with 2–3 options, a 3·2·1 countdown, then the answer. */
export interface HookScene extends SceneBase {
  kind: 'hook';
  q: Mark;
  /** optional small code shown above the options */
  code?: string[];
  options: string[];
  answer: number;
}

/** 2. A real-life story: a picture and cards mapping real things to C. */
export interface StoryScene extends SceneBase {
  kind: 'story';
  head: Mark;
  pic: Pic;
  /** second picture, shown with an arrow between them (optional) */
  pic2?: Pic;
  /** [real thing, C idea] */
  cards: [string, string][];
}

/** 3. Boxes in memory: rows of byte cells (sizes) or any labelled rows of cells. */
export interface MemoryScene extends SceneBase {
  kind: 'memory';
  head: Mark;
  rows: { label: string; cells: number; note: string; vals?: string[] }[];
  foot?: string;
}

/** 4. Watch the code run: lit lines, boxes, arrays, lists, trees, output. */
export interface WatchScene extends SceneBase {
  kind: 'watch';
  head: Mark;
  code: string[];
  steps: Step[];
}

/** 5. One rule in big text. */
export interface RuleScene extends SceneBase {
  kind: 'rule';
  head: Mark;
  /** [code or keyword, meaning] */
  lines: [string, string][];
}

/** 6. Bug pidi: find the wrong line and tap the fix. */
export interface BugData {
  code: string[];
  /** the wrong line, 1-based */
  bad: number;
  /** fix choices (2 or 3), each is a replacement for the wrong line */
  options: string[];
  answer: number;
  /** one sentence: why the fix is right */
  why: string;
}
export interface BugScene extends SceneBase, BugData {
  kind: 'bug';
}

/** 7. The end: Bit cheers, XP, "Code it yourself", next short. */
export interface FinishScene extends SceneBase {
  kind: 'finish';
}

export type Scene = HookScene | StoryScene | MemoryScene | WatchScene | RuleScene | BugScene | FinishScene;

/** A full program the lesson's trace table can run (feature: trace table practice). It runs in the step engine
 *  (src/lib/cprog.ts), so no pointers, structs or malloc. */
export interface TraceData {
  lines: string[];
  /** index in `lines` (0-based) of the for / while line to trace, as TraceQuiz expects */
  loopLine: number;
  watch: string[];
  input?: string;
  task: string;
}

export interface Short {
  slug: string;
  title: string;
  scenes: Scene[];
  /** "Code it yourself": a full program that runs in the C playground */
  play: { code: string; input?: string };
  /** more bugs for the lesson's "Bug pidi" practice (the short shows the one in its bug scene) */
  more?: BugData[];
  /** loop lessons: a trace table to fill in on the lesson page */
  trace?: TraceData;
}

export const SHORT_SECONDS = 70;
export const shortLength = (s: Short) => s.scenes.reduce((a, x) => a + x.d, 0);

/** The English voice the shorts are recorded with. */
export const SHORT_VOICE = 'en-IN-NeerjaNeural';

function fnv(s: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}
/** Recording name of a narration text: /audio/shorts/en/<slug>/<name>.mp3 (+ .json word timings). */
export const shortAudioName = (say: string) => fnv(`${SHORT_VOICE}|${say}`);
