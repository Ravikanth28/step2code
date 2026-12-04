// Build-time only (scripts/prerender.mjs): turns the free public lessons into finished HTML,
// so Google and other search engines can read the full lesson text without running JavaScript.
// The browser still loads the normal app on top of it, so visitors get the same animated page.
import { StrictMode } from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { ProgressProvider } from './lib/progress';
import { PUBLIC_LESSONS, PublicLessonPage, PublicLessonsPage } from './pages/learn/PublicLesson';
import { Route, Routes } from 'react-router-dom';

export const SITE = 'https://step2code-2ud1.onrender.com';

/** Every page to save: the list and each free lesson, with what Google should show for it. */
export const PAGES = [
  {
    path: '/learn',
    title: 'Free C programming lessons with animations · Step2Code',
    description: 'Free C programming lessons for beginners and first-year students: what a program is, operators, if-else, loops, arrays, strings, functions, pointers, linked lists, stacks, hashing and trees, each with animations and a quiz.',
    jsonLd: null as object | null,
  },
  ...PUBLIC_LESSONS.map((l) => ({
    path: `/learn/${l.slug}`,
    title: `${l.title} · Learn C step by step · Step2Code`,
    description: `${l.summary} A free, animated C programming lesson for beginners (Module ${l.module.number}: ${l.module.title}).`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      name: l.title,
      description: l.summary,
      url: `${SITE}/learn/${l.slug}`,
      learningResourceType: 'Lesson',
      educationalLevel: 'Beginner',
      inLanguage: 'en',
      isAccessibleForFree: true,
      teaches: l.outcomes,
      timeRequired: `PT${l.minutes}M`,
      provider: { '@type': 'Organization', name: 'Step2Code', url: SITE },
    } as object | null,
  })),
];

type Sink = Parameters<ReturnType<typeof renderToPipeableStream>['pipe']>[0];

/** Writes the page's HTML into sink (a Node stream made by the build script) once every lazy-loaded lesson file has loaded. */
export function render(path: string, sink: Sink, fail: (e: unknown) => void) {
  const stream = renderToPipeableStream(
    <StrictMode>
      <StaticRouter location={path}>
        <ProgressProvider>
          <Routes>
            <Route path="/learn" element={<PublicLessonsPage />} />
            <Route path="/learn/:slug" element={<PublicLessonPage />} />
          </Routes>
        </ProgressProvider>
      </StaticRouter>
    </StrictMode>,
    {
      onAllReady() {
        stream.pipe(sink);
      },
      onShellError: fail,
      onError: fail,
    },
  );
}
