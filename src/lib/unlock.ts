import { course } from '@/data/course';
import { useProgress } from './progress';
import { pendingCount, useQuizState } from './quizStore';
import { useMaybeStudent } from './session';

/**
 * Step-by-step unlocking. When it is on for a student:
 *  - lessons open one by one, and a module opens when the one before it is finished (or skipped with the skip test);
 *  - Logic gym tracks, problems and Bug Hunt items open when the C module they belong to is finished.
 * The plan (free / basic / premium) still decides paid content on top of this. When it is off, nothing is locked here.
 */

/** What a target needs: the number of the C module that must be finished first (0 = open from the start). */
const LOGIC: Record<string, number> = {
  order: 0, binary: 0, strategies: 0, challenges: 0,
  'true-false': 2, numbers: 2,
  'odd-one-out': 3,
  patterns: 4, trace: 4, robot: 4, count: 4, series: 4,
  grids: 5,
  machines: 7, 'break-down': 7,
  'search-sort': 8,
};
const WORKED: Record<string, number> = { 'canteen-bill': 2, 'palindrome-number': 4, 'second-highest': 5, 'missing-roll': 5, 'budget-pair': 5, 'buy-low-sell-high': 5, 'best-run': 5, 'balanced-brackets': 8, 'bus-ticket-age': 3, 'weekday-switch': 3, 'income-tax-slabs': 3, 'switch-calculator': 3, 'next-date': 3 };
const PRACTICE: Record<string, number> = { temperature: 2, 'even-odd': 3, grade: 3, 'leap-year': 3, electricity: 3, 'digit-sum': 4, prime: 4, 'max-min': 5, 'most-common': 5, vowels: 6, 'simple-interest': 2, 'largest-of-three': 3, 'triangle-type': 3, 'times-table': 4, 'reverse-number': 4, armstrong: 4, fibonacci: 4, 'above-average': 5, 'palindrome-word': 6, 'gcd-lcm': 7 };
const DEBUG_WORKED: Record<string, number> = { 'shop-bill': 2, 'average-marks': 2, 'sum-to-n': 4 };
const DEBUG_TRACK: Record<string, number> = { spot: 3, read: 3, trace: 4, fix: 5 };
const ZOO = 6;
const INTERVIEW = 8;

export type UnlockTarget =
  | { kind: 'lesson'; slug: string }
  | { kind: 'module'; id: string }
  | { kind: 'logic'; id: string }
  | { kind: 'worked'; slug: string }
  | { kind: 'practice'; slug: string }
  | { kind: 'debugWorked'; slug: string }
  | { kind: 'debugTrack'; id: string }
  | { kind: 'zoo' }
  | { kind: 'interview' };

/** Why it is locked, and where to go to open it. null = open. */
export interface LockReason {
  text: string;
  /** link to the lesson or module that opens it */
  to: string;
  toLabel: string;
  /** the module whose skip test would help (when skipping makes sense) */
  skipModule?: string;
}

const byNumber = (n: number) => course.find((m) => m.number === n);
const firstOpenLesson = (m: (typeof course)[number], isDone: (id: string) => boolean) => m.lessons.find((l) => !isDone(`lesson-${l.slug}`)) ?? m.lessons[0];

/** Every lesson of the module is done (or the module was skipped with the skip test). */
export function lessonsFinished(m: (typeof course)[number], isDone: (id: string) => boolean) {
  return isDone(`skip-${m.id}`) || (m.lessons.length > 0 && m.lessons.every((l) => isDone(`lesson-${l.slug}`)));
}

/** Finished = every lesson done AND every quiz mistake of the module fixed in its review quiz (or skipped with the skip test). */
export function moduleFinished(m: (typeof course)[number], isDone: (id: string) => boolean) {
  return isDone(`skip-${m.id}`) || (lessonsFinished(m, isDone) && pendingCount(m.id) === 0);
}

/** Where to go to finish a module: its next lesson, or its review quiz when only mistakes are left. */
function finishLink(m: (typeof course)[number], isDone: (id: string) => boolean) {
  if (lessonsFinished(m, isDone)) {
    const n = pendingCount(m.id);
    return { why: `fix your ${n} quiz mistake${n === 1 ? '' : 's'} from Module ${m.number}`, to: `/app/learn/review/${m.id}`, toLabel: `Fix Module ${m.number} mistakes` };
  }
  return { why: `finish Module ${m.number} (${m.title})`, to: `/app/learn/${firstOpenLesson(m, isDone).slug}`, toLabel: `Go to Module ${m.number}` };
}

/** The rules, without React: handy for working out what just opened. */
export function lockOf(t: UnlockTarget, isDone: (id: string) => boolean): LockReason | null {
  const needModule = (n: number, what: string): LockReason | null => {
    if (n <= 0) return null;
    const m = byNumber(n);
    if (!m || moduleFinished(m, isDone)) return null;
    const f = finishLink(m, isDone);
    const why = f.why.charAt(0).toUpperCase() + f.why.slice(1);
    return { text: `${why} to open ${what}.`, to: f.to, toLabel: f.toLabel, skipModule: lessonsFinished(m, isDone) ? undefined : m.id };
  };
  switch (t.kind) {
    case 'module': {
      const i = course.findIndex((m) => m.id === t.id);
      if (i <= 0) return null;
      const prev = course[i - 1];
      if (moduleFinished(prev, isDone)) return null;
      const f = finishLink(prev, isDone);
      return { text: `First ${f.why}. Then Module ${course[i].number} opens.`, to: f.to, toLabel: f.toLabel, skipModule: course[i].id };
    }
    case 'lesson': {
      const m = course.find((x) => x.lessons.some((l) => l.slug === t.slug));
      if (!m) return null;
      const ml = lockOf({ kind: 'module', id: m.id }, isDone);
      if (ml && !isDone(`skip-${m.id}`)) return ml;
      const k = m.lessons.findIndex((l) => l.slug === t.slug);
      if (k <= 0 || isDone(`skip-${m.id}`)) return null;
      const prev = m.lessons[k - 1];
      if (isDone(`lesson-${prev.slug}`)) return null;
      return { text: `Finish "${prev.title}" first. Lessons open one by one.`, to: `/app/learn/${prev.slug}`, toLabel: 'Go to that lesson' };
    }
    case 'logic':
      return needModule(LOGIC[t.id] ?? 0, 'this Logic gym track');
    case 'worked':
      return needModule(WORKED[t.slug] ?? 0, 'this worked example');
    case 'practice':
      return needModule(PRACTICE[t.slug] ?? 0, 'this problem');
    case 'debugWorked':
      return needModule(DEBUG_WORKED[t.slug] ?? 0, 'this bug lesson');
    case 'debugTrack':
      return needModule(DEBUG_TRACK[t.id] ?? 0, 'this Bug Hunt practice');
    case 'zoo':
      return needModule(ZOO, 'the Bug zoo');
    case 'interview':
      return needModule(INTERVIEW, 'interview mode');
  }
}

/** Is step-by-step unlocking on for the signed-in student? (set by the admin) */
export function useStepOn(): boolean {
  return !!useMaybeStudent()?.user.stepUnlock;
}

/** lock(target) → why it is locked, or null when it is open (always null when unlocking is off). */
export function useUnlock() {
  const on = useStepOn();
  const { isDone } = useProgress();
  useQuizState(); // re-check when a mistake is fixed
  return { on, lock: (t: UnlockTarget) => (on ? lockOf(t, isDone) : null) };
}

/** Everything the student can name: used to show "Unlocked!" when a finished module opens new things. */
export function openItems(isDone: (id: string) => boolean): { key: string; label: string; to: string }[] {
  const out: { key: string; label: string; to: string }[] = [];
  const add = (key: string, t: UnlockTarget, label: string, to: string) => {
    if (!lockOf(t, isDone)) out.push({ key, label, to });
  };
  for (const m of course) if (m.lessons.length) add(`m:${m.id}`, { kind: 'module', id: m.id }, `C course: Module ${m.number}, ${m.title}`, `/app/learn/${m.lessons[0].slug}`);
  for (const [id, n] of Object.entries(LOGIC)) if (n > 0) add(`l:${id}`, { kind: 'logic', id }, `Logic gym: ${LOGIC_NAMES[id] ?? id}`, `/app/logic/${id}`);
  for (const [slug, n] of Object.entries(WORKED)) if (n > 0) add(`w:${slug}`, { kind: 'worked', slug }, `Problems: ${WORKED_NAMES[slug] ?? slug}`, `/app/problems/learn/${slug}`);
  for (const [slug, n] of Object.entries(PRACTICE)) if (n > 0) add(`p:${slug}`, { kind: 'practice', slug }, `Problems: ${PRACTICE_NAMES[slug] ?? slug}`, `/app/problems/practice/${slug}`);
  for (const [slug, n] of Object.entries(DEBUG_WORKED)) if (n > 0) add(`d:${slug}`, { kind: 'debugWorked', slug }, `Bug Hunt: ${DEBUG_NAMES[slug] ?? slug}`, `/app/debug/learn/${slug}`);
  for (const [id, n] of Object.entries(DEBUG_TRACK)) if (n > 0) add(`t:${id}`, { kind: 'debugTrack', id }, `Bug Hunt practice: ${TRACK_NAMES[id] ?? id}`, `/app/debug/${id}`);
  add('zoo', { kind: 'zoo' }, 'Bug Hunt: the Bug zoo', '/app/debug/zoo');
  add('interview', { kind: 'interview' }, 'Bug Hunt: interview mode', '/app/debug');
  return out;
}

const LOGIC_NAMES: Record<string, string> = {
  'true-false': 'True or false', numbers: 'Number sense', 'odd-one-out': 'Odd one out', patterns: 'Patterns', trace: 'Follow the steps', robot: 'Guide Bit the robot', count: 'Count it', series: 'Number & letter series', grids: 'Grid logic', machines: 'Input → output machines', 'break-down': 'Break it down', 'search-sort': 'Search & sort smart',
};
const WORKED_NAMES: Record<string, string> = { 'canteen-bill': 'Split the canteen bill', 'palindrome-number': 'Palindrome vehicle number', 'second-highest': 'Second-highest marks', 'missing-roll': 'Missing roll number', 'budget-pair': 'Two items that fit the budget', 'buy-low-sell-high': 'Buy low, sell high', 'best-run': 'Best run of marks', 'balanced-brackets': 'Balanced brackets', 'bus-ticket-age': 'Bus ticket by age', 'weekday-switch': 'Day name from a number', 'income-tax-slabs': 'Income tax by slabs', 'switch-calculator': 'Calculator with switch', 'next-date': 'Next date (leap years)' };
const PRACTICE_NAMES: Record<string, string> = { temperature: '°C to °F', 'even-odd': 'Even or odd token', grade: 'Marks to grade', 'leap-year': 'Leap year checker', electricity: 'Electricity bill', 'digit-sum': 'Sum of digits', prime: 'Is it prime?', 'max-min': 'Highest and lowest marks', 'most-common': 'Most common score', vowels: 'Count vowels', 'simple-interest': 'Simple interest', 'largest-of-three': 'Largest of three marks', 'triangle-type': 'Triangle type', 'times-table': 'Multiplication table', 'reverse-number': 'Reverse a number', armstrong: 'Armstrong number', fibonacci: 'Fibonacci terms', 'above-average': 'Above the class average', 'palindrome-word': 'Palindrome name', 'gcd-lcm': 'GCD and LCM' };
const DEBUG_NAMES: Record<string, string> = { 'shop-bill': 'The shop bill that will not compile', 'average-marks': 'The average that is a little bit wrong', 'sum-to-n': 'Sum of 1 to n' };
const TRACK_NAMES: Record<string, string> = { spot: 'Spot the bug', read: 'Read the error', trace: 'Expected vs actual', fix: 'Fix it' };
