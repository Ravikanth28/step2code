// Course numbers, counted from the content itself. Every page that shows "N lessons", "N problems" and so on
// reads them from here, so the numbers are the same everywhere (landing page, sign-up side panel, course page,
// progress page, admin).
import { allLessons, course } from '@/data/course';
import { PRACTICE } from '@/data/practice';
import { WORKED } from '@/data/worked';
import { TRACKS } from '@/data/gym/tracks';
import { ZOO } from '@/data/debug/zoo';
import { FIX, READ, SPOT, TRACE } from '@/data/debug/tracks';
import { AUTO, OUTPUT } from '@/data/debug/interview';
import { DEBUG_WORKED } from '@/data/debug/worked';

const shownModules = course.filter((m) => m.lessons.length);

export const COUNTS = {
  /** C course */
  lessons: allLessons.length,
  modules: shownModules.length,
  /** Problems section: worked examples (watch) + practice problems (solve) */
  worked: WORKED.length,
  practice: PRACTICE.length,
  /** Logic gym */
  tracks: TRACKS.length,
  puzzles: TRACKS.reduce((n, t) => n + (t.count ?? 0), 0),
  /** Bug Hunt: worked bugs, the bug zoo, the four tracks and interview mode */
  debug: DEBUG_WORKED.length + ZOO.length + SPOT.length + READ.length + TRACE.length + FIX.length + OUTPUT.length + AUTO.length,
  bugs: ZOO.length,
};
