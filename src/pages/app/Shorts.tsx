import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CircleCheck, Clapperboard, Play } from 'lucide-react';
import { PageHeader } from '@/components/ui/Card';
import { ContentBoundary, ContentLoading } from '@/components/paywall/ContentBoundary';
import { PublicShell } from '@/pages/learn/PublicLesson';
import { useProgress } from '@/lib/progress';
import { course } from '@/data/course';
import { findShort, hasShortFile, loadShort, SHORTS, SHORTS_BY_MODULE, type ShortEntry } from '@/data/shorts';
import type { Short } from '@/data/shorts/types';
import '@/styles/shorts.css';

const ShortPlayer = lazy(() => import('@/components/shorts/ShortPlayer').then((m) => ({ default: m.ShortPlayer })));

/** Shorts whose file is written, in course order. */
const ready = () => SHORTS.filter(hasShortFile);

function ShortsGrid({ base }: { base: string }) {
  const { isDone } = useProgress();
  return (
    <>
      {course
        .filter((m) => SHORTS_BY_MODULE[m.id]?.length)
        .map((m) => (
          <section key={m.id} className="sh-mod">
            <h2>
              Module {m.number}: {m.title}
            </h2>
            <div className="sh-grid-list">
              {SHORTS.filter((s) => s.moduleId === m.id).map((s) => {
                const has = hasShortFile(s);
                const done = isDone(`short-${s.slug}`);
                return (
                  <Link key={s.slug} to={`${base}/${s.slug}`} className={`sh-tile ${done ? 'done' : ''} ${has ? '' : 'soon'}`} aria-disabled={!has}>
                    <span className="sh-tile-no">#{s.index + 1}</span>
                    {done && (
                      <span className="sh-tile-done" title="Watched">
                        <CircleCheck />
                      </span>
                    )}
                    <span className="sh-tile-play" aria-hidden>
                      <Play />
                    </span>
                    <b>{s.title}</b>
                    <small>{has ? '70 seconds' : 'Coming soon'}</small>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
    </>
  );
}

/** /app/shorts: every concept short, by module. */
export function ShortsPage() {
  const n = ready().length;
  const { isDone } = useProgress();
  const watched = SHORTS.filter((s) => isDone(`short-${s.slug}`)).length;
  const first = ready().find((s) => !isDone(`short-${s.slug}`)) ?? ready()[0];
  return (
    <div className="stack">
      <PageHeader
        crumbs={['Shorts']}
        title="Concept shorts"
        description={`One idea in 70 seconds: a guess, a real-life story, the code running, one rule and a bug to fix. ${watched} of ${n} watched.`}
        actions={
          first && (
            <Link to={`/app/shorts/${first.slug}`} className="btn btn-primary">
              <Play aria-hidden /> {watched ? 'Continue' : 'Start watching'}
            </Link>
          )
        }
      />
      <ShortsGrid base="/app/shorts" />
    </div>
  );
}

/** /shorts: the same list for visitors (no login). */
export function PublicShortsPage() {
  useEffect(() => {
    document.title = 'C programming shorts in 70 seconds · Step2Code';
  }, []);
  return (
    <PublicShell>
      <h1 className="pub-h1">
        <Clapperboard aria-hidden style={{ width: 26, height: 26, verticalAlign: -4 }} /> C in 70 seconds
      </h1>
      <p className="pub-lead">One C idea per short: guess first, see it in real life, watch the code run, then fix a bug. Free, no account needed.</p>
      <ShortsGrid base="/shorts" />
    </PublicShell>
  );
}

/** Shorts already loaded, so a swipe shows the next one at once (no "Loading…" flash in between). */
const loaded = new Map<string, Short | null>();
const fetchShort = (e: ShortEntry) =>
  loaded.has(e.slug)
    ? Promise.resolve(loaded.get(e.slug) ?? null)
    : loadShort(e).then((d) => {
        loaded.set(e.slug, d);
        return d;
      });

function ShortView({ base, inApp }: { base: string; inApp: boolean }) {
  const { slug = '' } = useParams();
  const entry = findShort(slug);
  const [, setTick] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();
  const auto = !!(location.state as { auto?: boolean } | null)?.auto;
  // the data always belongs to THIS slug: never the last short's data for one frame
  const data: Short | null | undefined = !entry ? null : loaded.has(slug) ? loaded.get(slug) : undefined;

  useEffect(() => {
    let live = true;
    if (entry && !loaded.has(entry.slug)) void fetchShort(entry).then(() => live && setTick((n) => n + 1));
    return () => {
      live = false;
    };
  }, [entry]);

  useEffect(() => {
    if (entry && !inApp) document.title = `${entry.title} in 70 seconds · Step2Code`;
  }, [entry, inApp]);

  const list = ready();
  const i = list.findIndex((s) => s.slug === slug);
  const next = i >= 0 ? (list[i + 1] ?? null) : null;
  const prev = i > 0 ? list[i - 1] : null;
  const go = (e: ShortEntry | null) => e && navigate(`${base}/${e.slug}`, { state: { auto: true } });

  // keep the shorts above and below ready: the swipe shows their first frame while the finger moves
  useEffect(() => {
    let live = true;
    for (const e of [next, prev]) if (e && !loaded.has(e.slug)) void fetchShort(e).then(() => live && setTick((n) => n + 1));
    return () => {
      live = false;
    };
  }, [next, prev]);
  const nextShort = next ? loaded.get(next.slug) : null;
  const prevShort = prev ? loaded.get(prev.slug) : null;

  if (!entry || data === null)
    return (
      <div className="sh-page">
        <p>This short is not ready yet.</p>
        <Link to={base} className="btn btn-secondary">
          <ArrowLeft aria-hidden /> All shorts
        </Link>
      </div>
    );
  const top = (
    <div className="sh-page-top">
      <Link to={base} className="btn btn-ghost btn-sm">
        <ArrowLeft aria-hidden /> All shorts
      </Link>
      <span className="muted text-sm">
        Short {entry.index + 1} of {SHORTS.length} · Module {entry.moduleNumber}
      </span>
    </div>
  );
  return (
    <div className="sh-page">
      {data === undefined ? (
        <>
          {top}
          <ContentLoading what="short" />
        </>
      ) : (
        <ContentBoundary key={slug} need="free" what="This short" head={top}>
          <Suspense fallback={<ContentLoading what="short" />}>
            <ShortPlayer
              key={slug}
              entry={entry}
              short={data}
              next={next}
              prev={prev}
              nextShort={nextShort}
              prevShort={prevShort}
              onNext={() => go(next)}
              onPrev={() => go(prev)}
              autoStart={auto}
              inApp={inApp}
              head={top}
            />
          </Suspense>
        </ContentBoundary>
      )}
    </div>
  );
}

/** /app/shorts/:slug */
export function ShortPage() {
  return <ShortView base="/app/shorts" inApp />;
}

/** /shorts/:slug (visitors) */
export function PublicShortPage() {
  return (
    <PublicShell>
      <ShortView base="/shorts" inApp={false} />
    </PublicShell>
  );
}
