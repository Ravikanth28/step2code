import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { course } from '@/data/course';
import { TRACKS } from '@/data/gym/tracks';

// Gives every page its own browser-tab title (and tells search engines to skip private pages).
// The free public lessons (/learn …) and the legal pages set their own title and description, so they are left alone.

const BRAND = 'Step2Code';
const HOME_TITLE = 'Step2Code · Learn C programming step by step, with animations';

const FIXED: Record<string, string> = {
  '/login': 'Log in',
  '/register/student': 'Create a free student account',
  '/register/admin': 'Admin invitation',
  '/forgot-password': 'Forgot password',
  '/reset-password': 'Set a new password',
  '/app': 'Dashboard',
  '/app/learn': 'C course',
  '/app/logic': 'Logic gym',
  '/app/logic/daily': 'Daily logic workout',
  '/app/problems': 'Problems',
  '/app/debug': 'Debug lab',
  '/app/debug/python': 'Python debugging',
  '/app/debug/zoo': 'Bug zoo',
  '/app/debug/output': 'Predict the output',
  '/app/debug/automata': 'Automata',
  '/app/debug/mock': 'Mock test',
  '/app/progress': 'My progress',
  '/app/profile': 'My profile',
  '/app/cheatsheet': 'C cheat sheet',
  '/app/pricing': 'Plans',
  '/app/playground': 'C playground',
  '/app/playground/python': 'Python playground',
  '/app/programs': 'My programs',
  '/admin': 'Admin · Dashboard',
  '/admin/students': 'Admin · Students',
  '/admin/insights': 'Admin · Class insights',
  '/admin/pricing': 'Admin · Plans & pricing',
  '/admin/payments': 'Admin · Payments',
  '/admin/audit': 'Admin · Audit log',
  '/admin/system': 'Admin · System',
  '/admin/reports': 'Admin · Reports',
  '/admin/assignments': 'Admin · Assignments',
  '/app/certificates': 'Certificates',
  '/app/shorts': 'Concept shorts',
};

/** Pages that set their own title. */
const OWN_TITLE = /^\/(learn(\/.*)?|shorts(\/.*)?|privacy|terms|refund|shipping|contact)$/;
/** Pages search engines should not list. */
const NO_INDEX = /^\/(admin(\/.*)?|register\/admin|reset-password|app(\/.*)?)$/;

const lessonTitle = (slug: string) => {
  for (const m of course) {
    const l = m.lessons.find((x) => x.slug === slug);
    if (l) return `${l.title} · C course`;
  }
  return null;
};

export function titleFor(path: string): string | null {
  const p = path.length > 1 ? path.replace(/\/+$/, '') : path;
  if (p === '/') return HOME_TITLE;
  if (OWN_TITLE.test(p)) return null;
  const fixed = FIXED[p];
  if (fixed) return `${fixed} · ${BRAND}`;
  let m: RegExpExecArray | null;
  if ((m = /^\/app\/learn\/(skip|review)\/([^/]+)$/.exec(p))) return `Module ${m[2]} ${m[1] === 'skip' ? 'skip test' : 'review'} · ${BRAND}`;
  if ((m = /^\/app\/learn\/([^/]+)$/.exec(p))) return `${lessonTitle(m[1]) ?? 'Lesson'} · ${BRAND}`;
  if (/^\/app\/shorts\/[^/]+$/.test(p)) return `Short · ${BRAND}`;
  if ((m = /^\/app\/logic\/([^/]+)$/.exec(p))) return `${TRACKS.find((t) => t.id === m![1])?.title ?? 'Logic track'} · Logic gym · ${BRAND}`;
  if ((m = /^\/app\/problems\/(learn|practice)\/([^/]+)$/.exec(p))) return `${m[1] === 'learn' ? 'Worked example' : 'Practice problem'} · Problems · ${BRAND}`;
  if (/^\/app\/problems\/[^/]+$/.test(p)) return `Problem · ${BRAND}`;
  if (/^\/app\/debug\/(learn|zoo)\/[^/]+$/.test(p)) return `Bug · Debug lab · ${BRAND}`;
  if (/^\/app\/debug\/[^/]+$/.test(p)) return `Debug track · Debug lab · ${BRAND}`;
  if (/^\/app\/checkout\/[^/]+$/.test(p)) return `Checkout · ${BRAND}`;
  return `Page not found · ${BRAND}`;
}

export function RouteTitle() {
  const { pathname } = useLocation();
  useEffect(() => {
    const t = titleFor(pathname);
    if (t) document.title = t;
    // index.html has <meta name="robots" content="index, follow">: switch it for private pages and back
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      document.head.appendChild(robots);
    }
    robots.content = NO_INDEX.test(pathname) ? 'noindex, nofollow' : 'index, follow';
  }, [pathname]);
  return null;
}
