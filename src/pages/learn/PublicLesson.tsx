import { Suspense, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, Clock, GraduationCap, Lock } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { ThemeToggle } from '@/lib/theme';
import { RobotSays } from '@/components/learn/Robot';
import { ContentBoundary, ContentLoading } from '@/components/paywall/ContentBoundary';
import { course, findLesson } from '@/data/course';
import { LEGAL } from '@/data/legal';
import { INTROS, lessonComponent } from './LessonPage';
import { ListenButton } from '@/components/learn/LessonReader';

/**
 * Free sample lessons that anyone can read without an account (and Google can index):
 * the first lesson of every module, at /learn/<slug>, plus a list at /learn.
 */
export const PUBLIC_LESSONS = course.filter((m) => m.lessons.length).map((m) => ({ ...m.lessons[0], module: m }));
const isPublic = (slug: string) => PUBLIC_LESSONS.some((l) => l.slug === slug);
const SITE = 'https://step2code-2ud1.onrender.com';

/** The title and description in index.html (keep in step with it). */
const SITE_DEFAULT = {
  title: 'Step2Code · Learn C programming step by step, with animations',
  description: 'Step2Code teaches first-year college students C programming the easy way: animated lessons, a robot tutor, logic puzzles, step-by-step problem solving, debugging practice and DSA. Start free.',
};

/** Page title, description and canonical link for Google (the app is one page, so they are set per route). */
function useSeo(title: string, description: string, path: string) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE + path);
    window.scrollTo(0, 0);
    // leaving: back to the site's normal values (not what the page had at load, which may be a saved lesson page)
    return () => {
      document.title = SITE_DEFAULT.title;
      document.querySelector('meta[name="description"]')?.setAttribute('content', SITE_DEFAULT.description);
      document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE + '/');
    };
  }, [title, description, path]);
}

export function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="pub">
      <header className="pub-top">
        <Link to="/" aria-label="Step2Code home">
          <Logo />
        </Link>
        <nav>
          <Link to="/learn" className="pub-link">
            Free lessons
          </Link>
          <Link to="/shorts" className="pub-link">
            Shorts
          </Link>
          <ThemeToggle />
          <Link to="/login" className="btn btn-ghost btn-sm">
            Log in
          </Link>
          <Link to="/register/student" className="btn btn-primary btn-sm">
            Start free
          </Link>
        </nav>
      </header>
      <main className="pub-main">{children}</main>
      <footer className="pub-foot">
        <span>© 2026 {LEGAL.brand} · {LEGAL.address}</span>
        <span>
          <Link to="/contact">Contact</Link> · <Link to="/privacy">Privacy</Link> · <Link to="/terms">Terms</Link>
        </span>
      </footer>
    </div>
  );
}

function SignupBox({ module: m }: { module?: (typeof course)[number] }) {
  return (
    <section className="pub-cta">
      <GraduationCap aria-hidden />
      <div>
        <b>Liked this lesson? Keep going, free.</b>
        <p>
          Create a free account to save your XP and streak, take the quiz for real, and open the next lessons{m ? ` of Module ${m.number}: ${m.title}` : ''}, plus logic puzzles, solved problems and Bug Hunt.
        </p>
      </div>
      <Link to="/register/student" className="btn btn-primary">
        Create free account <ArrowRight />
      </Link>
    </section>
  );
}

/** /learn: every free sample lesson. */
export function PublicLessonsPage() {
  useSeo('Free C programming lessons with animations · Step2Code', 'Free C programming lessons for beginners and first-year students: what a program is, operators, if-else, loops, arrays, strings, functions, pointers, linked lists, stacks, hashing and trees, each with animations and a quiz.', '/learn');
  return (
    <PublicShell>
      <h1 className="pub-h1">Free C programming lessons</h1>
      <p className="pub-lead">The first lesson of every module is free to read, no account needed. Each one has a simple story, animations that show the code running line by line, and a short quiz.</p>
      <div className="pub-list">
        {PUBLIC_LESSONS.map((l) => (
          <Link key={l.slug} to={`/learn/${l.slug}`} className="pub-item">
            <span className="pub-num">{l.module.number}</span>
            <span>
              <small>
                Module {l.module.number}: {l.module.title}
              </small>
              <b>{l.title}</b>
              <em>{l.summary}</em>
            </span>
            <ArrowRight aria-hidden />
          </Link>
        ))}
      </div>
      <SignupBox />
    </PublicShell>
  );
}

/** /learn/:slug: one free lesson, readable without logging in. */
export function PublicLessonPage() {
  const { slug = '' } = useParams();
  const found = findLesson(slug);
  const ok = !!found && isPublic(slug);
  const lesson = found?.lesson;
  useSeo(ok && lesson ? `${lesson.title} · Learn C step by step · Step2Code` : 'Step2Code lesson', ok && lesson ? `${lesson.summary} A free, animated C programming lesson for beginners (Module ${lesson.module.number}: ${lesson.module.title}).` : 'Learn C programming step by step, with animations.', `/learn/${slug}`);

  // lesson data for Google: a free course lesson
  useEffect(() => {
    if (!ok || !lesson) return;
    document.querySelectorAll('script[data-lesson-ld]').forEach((s) => s.remove()); // the copy saved in the page at build time
    const el = document.createElement('script');
    el.type = 'application/ld+json';
    el.dataset.lessonLd = '';
    el.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      name: lesson.title,
      description: lesson.summary,
      url: `${SITE}/learn/${slug}`,
      learningResourceType: 'Lesson',
      educationalLevel: 'Beginner',
      inLanguage: 'en',
      isAccessibleForFree: true,
      teaches: lesson.outcomes,
      timeRequired: `PT${lesson.minutes}M`,
      provider: { '@type': 'Organization', name: 'Step2Code', url: SITE },
    });
    document.head.appendChild(el);
    return () => el.remove();
  }, [ok, lesson, slug]);

  if (!found || !lesson)
    return (
      <PublicShell>
        <h1 className="pub-h1">Lesson not found</h1>
        <Link to="/learn" className="btn btn-primary">
          See the free lessons
        </Link>
      </PublicShell>
    );
  if (!ok)
    return (
      <PublicShell>
        <div className="pub-locked">
          <Lock aria-hidden />
          <h1 className="pub-h1">{lesson.title}</h1>
          <p className="pub-lead">This lesson is part of the Step2Code course. Create a free account to open it, or try a free sample lesson first.</p>
          <div className="row" style={{ gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link to="/register/student" className="btn btn-primary">
              Create free account
            </Link>
            <Link to="/learn" className="btn btn-secondary">
              Free lessons
            </Link>
          </div>
        </div>
      </PublicShell>
    );

  const Content = lessonComponent(slug)!;
  const nextFree = PUBLIC_LESSONS[PUBLIC_LESSONS.findIndex((l) => l.slug === slug) + 1];
  return (
    <PublicShell>
      <article className="lesson pub-lesson">
        <header className="lesson-header">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/learn">Free lessons</Link>
            <span aria-hidden>/</span>
            <span>
              Module {lesson.module.number}: {lesson.module.title}
            </span>
          </nav>
          <div className="meta">
            <span className="badge badge-brand">Module {lesson.module.number} · Lesson 1</span>
            <span className="badge">
              <Clock /> {lesson.minutes} min
            </span>
            <span className="badge badge-success">Free, no login</span>
            <span style={{ marginLeft: 'auto' }}>
              <ListenButton key={slug} />
            </span>
          </div>
          <h1>{lesson.title}</h1>
          <p className="lead">{lesson.summary}</p>
          <div className="outcomes">
            <b>By the end of this lesson you can:</b>
            <ul>
              {lesson.outcomes.map((o) => (
                <li key={o}>
                  <Check aria-hidden /> {o}
                </li>
              ))}
            </ul>
          </div>
        </header>
        {INTROS[slug] && <RobotSays mood="talk">{INTROS[slug]}</RobotSays>}
        <ContentBoundary key={slug} need="free" what="This lesson">
          <Suspense fallback={<ContentLoading what="lesson" />}>
            <Content complete={() => {}} />
          </Suspense>
        </ContentBoundary>
        <SignupBox module={lesson.module} />
        {nextFree && (
          <Link to={`/learn/${nextFree.slug}`} className="pub-next">
            <span>
              <small>Next free lesson · Module {nextFree.module.number}</small>
              <b>{nextFree.title}</b>
            </span>
            <ArrowRight aria-hidden />
          </Link>
        )}
      </article>
    </PublicShell>
  );
}
