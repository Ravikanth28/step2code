import { createContext, useContext, useSyncExternalStore } from 'react';
import { ns } from './userKey';

/**
 * Lesson quizzes are one try only. This store remembers:
 *  - answers: what the student picked in each lesson quiz (so a reload cannot give a second try);
 *  - mistakes: every question they got wrong, grouped by module, kept as a snapshot of the question
 *    (its text and code as HTML, the options, the right answer and the explanation) so the
 *    module's "Fix your mistakes" quiz can ask it again without opening the lesson;
 *  - fixed: when each module's mistakes were all fixed.
 * Synced to the server like the other progress stores (key in SYNC_KEYS).
 */
export const QUIZ_KEY = 's2c-quiz-v1';

export interface Mistake {
  lesson: string;
  lessonTitle: string;
  /** question and code, as HTML captured from the lesson */
  q: string;
  code?: string;
  options: string[];
  answer: number;
  /** what the student picked the first time */
  picked: number;
  explain: string;
  at: number;
}
interface State {
  answers: Record<string, (number | null)[]>;
  mistakes: Record<string, Record<string, Mistake>>;
  fixed: Record<string, number>;
  /** how many quiz questions were wrong on the first (only) try, ever: for the admin's accuracy figure */
  wrong?: number;
  /** every question ever wrong on the first try (kept after it is fixed): the admin's "Hardest questions" */
  firstWrong?: Record<string, { q: string; lessonTitle: string }>;
}

const EMPTY: State = { answers: {}, mistakes: {}, fixed: {} };
let state: State = load();
const subs = new Set<() => void>();

function load(): State {
  try {
    const raw = localStorage.getItem(ns(QUIZ_KEY));
    if (!raw) return EMPTY;
    const s = { ...EMPTY, ...(JSON.parse(raw) as State) };
    // saved before the counter existed: start from the mistakes still open (fixed ones are not known any more)
    if (s.wrong === undefined) s.wrong = Object.values(s.mistakes).reduce((n, m) => n + Object.keys(m).length, 0);
    return s;
  } catch {
    return EMPTY;
  }
}
function save(next: State) {
  state = next;
  try {
    localStorage.setItem(ns(QUIZ_KEY), JSON.stringify(next));
  } catch {
    /* storage full or blocked: keep it for this visit */
  }
  subs.forEach((f) => f());
}
const subscribe = (f: () => void) => {
  subs.add(f);
  return () => subs.delete(f);
};

export const quizState = () => state;
export const useQuizState = () => useSyncExternalStore(subscribe, quizState, quizState);

/** First-try quiz figures for the admin: questions answered, answered wrong, and mistakes still open per module id. */
export function quizSummary(s: State = state) {
  const answered = Object.values(s.answers).reduce((n, a) => n + a.filter((x) => x !== null && x !== undefined).length, 0);
  const open: Record<string, number> = {};
  for (const [mod, m] of Object.entries(s.mistakes)) if (Object.keys(m).length) open[mod] = Object.keys(m).length;
  return { answered, wrong: Math.min(s.wrong ?? 0, answered), open };
}

/** Mistakes still to fix in a module. */
export const pendingOf = (moduleId: string, s: State = state) => Object.entries(s.mistakes[moduleId] ?? {}).map(([id, m]) => ({ id, ...m }));
export const pendingCount = (moduleId: string, s: State = state) => Object.keys(s.mistakes[moduleId] ?? {}).length;

/** Save one answer of a lesson quiz (first try only), and the question when it was wrong. */
export function recordAnswer(slug: string, moduleId: string, qi: number, total: number, pick: number, mistake: Omit<Mistake, 'at' | 'picked'> | null) {
  const prev = state.answers[slug] ?? Array.from({ length: total }, () => null);
  if (prev[qi] !== null && prev[qi] !== undefined) return; // already answered: one try only
  const answers = { ...state.answers, [slug]: Array.from({ length: total }, (_, i) => (i === qi ? pick : (prev[i] ?? null))) };
  let mistakes = state.mistakes;
  let fixed = state.fixed;
  let wrong = state.wrong ?? 0;
  let firstWrong = state.firstWrong ?? {};
  if (mistake) {
    wrong++;
    const text = mistake.q.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 300);
    firstWrong = { ...firstWrong, [`${slug}#${qi}`]: { q: text, lessonTitle: mistake.lessonTitle } };
    mistakes = { ...mistakes, [moduleId]: { ...(mistakes[moduleId] ?? {}), [`${slug}#${qi}`]: { ...mistake, picked: pick, at: Date.now() } } };
    if (fixed[moduleId]) {
      fixed = { ...fixed };
      delete fixed[moduleId];
    }
  }
  save({ ...state, answers, mistakes, fixed, wrong, firstWrong });
}

/** The student got a saved mistake right in the module review: it is fixed. */
export function fixMistake(moduleId: string, id: string) {
  const mod = { ...(state.mistakes[moduleId] ?? {}) };
  delete mod[id];
  const mistakes = { ...state.mistakes, [moduleId]: mod };
  const fixed = Object.keys(mod).length === 0 ? { ...state.fixed, [moduleId]: Date.now() } : state.fixed;
  save({ ...state, mistakes, fixed });
}

/** Which lesson the quiz belongs to: set by the lesson page. */
export const LessonQuizCtx = createContext<{ slug: string; moduleId: string; moduleNumber: number; title: string } | null>(null);
export const useLessonQuiz = () => useContext(LessonQuizCtx);
