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
}

const EMPTY: State = { answers: {}, mistakes: {}, fixed: {} };
let state: State = load();
const subs = new Set<() => void>();

function load(): State {
  try {
    const raw = localStorage.getItem(ns(QUIZ_KEY));
    return raw ? { ...EMPTY, ...(JSON.parse(raw) as State) } : EMPTY;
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
  if (mistake) {
    mistakes = { ...mistakes, [moduleId]: { ...(mistakes[moduleId] ?? {}), [`${slug}#${qi}`]: { ...mistake, picked: pick, at: Date.now() } } };
    if (fixed[moduleId]) {
      fixed = { ...fixed };
      delete fixed[moduleId];
    }
  }
  save({ answers, mistakes, fixed });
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
