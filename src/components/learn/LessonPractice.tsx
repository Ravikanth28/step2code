import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from 'react';
import { Section } from './LessonKit';
import { SelfCheck, TopicPrograms, type SelfQ, type TopicProgram } from './TopicPractice';

/** What a practice file (src/pages/learn/practice/<lesson-slug>.tsx) exports. */
export interface LessonPracticeData {
  /** short topic name for the heading, e.g. "for loop" */
  topic: string;
  selfCheck: SelfQ[];
  programs: TopicProgram[];
}

/**
 * End-of-lesson practice: written self-check questions, then programs to write.
 * Each lesson's practice is its own file, loaded only when the lesson opens, so a paid lesson's
 * practice is locked exactly like the lesson (the build gives it the lesson's plan).
 */
const FILES = import.meta.glob<{ practice: LessonPracticeData }>('../../pages/learn/practice/*.tsx');
const cache = new Map<string, LazyExoticComponent<ComponentType>>();

function practiceFor(slug: string) {
  const load = FILES[`../../pages/learn/practice/${slug}.tsx`];
  if (!load) return null;
  let C = cache.get(slug);
  if (!C) {
    C = lazy(async () => {
      const { practice } = await load();
      return {
        default: () => (
          <>
            <Section eyebrow="Check yourself, no computer" title="Write it, then check it">
              <SelfCheck id={slug} questions={practice.selfCheck} />
            </Section>
            {practice.programs.length > 0 && (
              <Section eyebrow="Practice on this topic" title={`Programs to write: ${practice.topic}`}>
                <TopicPrograms programs={practice.programs} />
              </Section>
            )}
          </>
        ),
      };
    });
    cache.set(slug, C);
  }
  return C;
}

/** Fetches a lesson's practice file without showing it (for "Download for offline"). */
export function preloadPractice(slug: string): Promise<boolean> {
  const load = FILES[`../../pages/learn/practice/${slug}.tsx`];
  return load
    ? load().then(
        () => true,
        () => false,
      )
    : Promise.resolve(false);
}

export function LessonPractice({ slug }: { slug: string }) {
  const C = practiceFor(slug);
  if (!C) return null;
  return (
    <Suspense fallback={<p className="muted text-sm">Loading practice…</p>}>
      <C />
    </Suspense>
  );
}
