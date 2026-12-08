import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bug, CheckCircle2, ChevronRight, Clapperboard, RotateCcw, XCircle } from 'lucide-react';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { Section } from './LessonKit';
import { TraceQuiz } from './TraceTable';
import { useProgress } from '@/lib/progress';
import { lessonNeed } from '@/lib/access';
import { LockTag, useCanOpen } from '@/components/paywall/Paywall';
import { hasShortFile, loadShort, shortsOfLesson } from '@/data/shorts';
import type { BugData, BugScene, Short } from '@/data/shorts/types';

/**
 * The end of a lesson (features 6 and 3), built from the lesson's concept shorts:
 *  - Bug pidi: find the wrong line, then pick the fix (+10 XP each)
 *  - Trace table: fill a dry-run table for the lesson's loop program (+25 XP)
 * It sits inside the lesson's own lock, so it is open exactly when the lesson is:
 * the first lesson of every module for everyone, modules 1–9 with Basic, 10–12 with Premium.
 */

/** "▶ 70-second short" links for the lesson header. */
export function ShortLinks({ slug }: { slug: string }) {
  const list = shortsOfLesson(slug).filter(hasShortFile);
  if (!list.length) return null;
  return (
    <>
      {list.map((s) => (
        <Link key={s.slug} to={`/app/shorts/${s.slug}`} className="short-link" title={`Watch the 70-second short: ${s.title}`}>
          <Clapperboard aria-hidden /> {list.length > 1 ? s.title : '70s short'}
        </Link>
      ))}
    </>
  );
}

function useLessonShorts(slug: string): Short[] | null {
  const [shorts, setShorts] = useState<Short[] | null>(null);
  useEffect(() => {
    let live = true;
    setShorts(null);
    const list = shortsOfLesson(slug).filter(hasShortFile);
    void Promise.all(list.map((e) => loadShort(e).catch(() => null))).then((all) => live && setShorts(all.filter((s): s is Short => !!s)));
    return () => {
      live = false;
    };
  }, [slug]);
  return shorts;
}

/** One bug: tap the wrong line, then pick the fix. */
function BugRound({ id, bug, onSolved }: { id: string; bug: BugData; onSolved: () => void }) {
  const { award, isDone } = useProgress();
  const [earlier] = useState(() => isDone(id)); // XP is given once
  const [line, setLine] = useState<number | null>(null); // 0-based line the student tapped
  const [missed, setMissed] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const bad = bug.bad - 1;
  const found = line === bad;
  const solved = pick === bug.answer;
  const shown = solved ? bug.code.map((l, i) => (i === bad ? bug.options[bug.answer] : l)) : bug.code;

  const tap = (i: number) => {
    if (found) return;
    setLine(i);
    if (i !== bad) setMissed((n) => n + 1);
  };
  const choose = (i: number) => {
    if (solved) return;
    setPick(i);
    if (i === bug.answer) {
      award(id, 10, 'Fixed a bug');
      onSolved();
    }
  };

  return (
    <div className={`bugpidi-round ${solved ? 'solved' : ''}`}>
      <p className="bugpidi-step">
        {solved ? (
          <>
            <CheckCircle2 aria-hidden /> Fixed!{earlier ? '' : ' +10 XP'}
          </>
        ) : found ? (
          <>
            <b>Step 2.</b> Line {bug.bad} is wrong. Pick the right fix.
          </>
        ) : (
          <>
            <b>Step 1.</b> Tap the line with the bug.
            {missed >= 2 && <span className="bugpidi-help"> Hint: it is line {bug.bad}.</span>}
          </>
        )}
      </p>
      <CodeBlock lines={shown} lang="c" title="main.c" onLineClick={found ? undefined : tap} errorLine={found && !solved ? bad : line !== null && !found ? line : null} active={solved ? [bad] : []} />
      {line !== null && !found && (
        <p className="bugpidi-no">
          <XCircle aria-hidden /> Line {line + 1} is fine. Look again.
        </p>
      )}
      {found && (
        <div className="bugpidi-opts" role="group" aria-label="Fix choices">
          {bug.options.map((o, i) => (
            <button key={o} type="button" className={`bugpidi-opt ${pick === i ? (i === bug.answer ? 'ok' : 'no') : ''} ${solved && i === bug.answer ? 'ok' : ''}`} onClick={() => choose(i)} disabled={solved}>
              <code>{o}</code>
            </button>
          ))}
        </div>
      )}
      {pick !== null && !solved && <p className="bugpidi-no">Not this one. Try the other fix.</p>}
      {solved && <p className="bugpidi-why">{bug.why}</p>}
    </div>
  );
}

function BugPidi({ slug, bugs }: { slug: string; bugs: BugData[] }) {
  const { isDone } = useProgress();
  const [k, setK] = useState(0);
  const [round, setRound] = useState(0); // remount a round to try it again
  const [solved, setSolved] = useState<Set<number>>(() => new Set());
  const ids = bugs.map((_, i) => `bugpidi-${slug}-${i}`);
  const fixed = ids.filter((id, i) => solved.has(i) || isDone(id)).length;
  return (
    <Section eyebrow="Bug pidi · catch the bug" title="Fix the bug">
      <p className="muted">
        Each program has one wrong line. Find it, then fix it. These are mistakes students really make in labs and exams.
      </p>
      <div className="bugpidi">
        <div className="bugpidi-head">
          <span className="bugpidi-dots" aria-label={`Bug ${k + 1} of ${bugs.length}`}>
            {bugs.map((_, i) => (
              <button key={i} type="button" className={`${i === k ? 'on' : ''} ${solved.has(i) || isDone(ids[i]) ? 'done' : ''}`} onClick={() => setK(i)} aria-label={`Bug ${i + 1}`} />
            ))}
          </span>
          <span className="text-sm muted">
            <Bug aria-hidden /> {fixed} of {bugs.length} fixed
          </span>
        </div>
        <BugRound key={`${k}-${round}`} id={ids[k]} bug={bugs[k]} onSolved={() => setSolved((s) => new Set(s).add(k))} />
        <div className="bugpidi-nav">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setRound((r) => r + 1)}>
            <RotateCcw /> Try again
          </button>
          {k < bugs.length - 1 && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setK(k + 1)}>
              Next bug <ChevronRight />
            </button>
          )}
        </div>
        <div className="bugpidi-more">
          <Link to="/app/debug" title="Bug Hunt: many more real bugs to find and fix">
            <Bug aria-hidden /> More bugs <ChevronRight aria-hidden /> Bug Hunt
          </Link>
          <LockTag need="premium" />
        </div>
      </div>
    </Section>
  );
}

export function LessonExtras({ slug }: { slug: string }) {
  const can = useCanOpen();
  const shorts = useLessonShorts(slug);
  const bugs = useMemo<BugData[]>(
    () =>
      (shorts ?? [])
        .flatMap((s) => [...s.scenes.filter((x): x is BugScene => x.kind === 'bug'), ...(s.more ?? [])])
        .map(({ code, bad, options, answer, why }) => ({ code, bad, options, answer, why })),
    [shorts],
  );
  const trace = shorts?.find((s) => s.trace)?.trace;
  if (!can(lessonNeed(slug)) || !shorts || (!bugs.length && !trace)) return null;
  return (
    <div className="lesson-extras">
      {bugs.length > 0 && <BugPidi slug={slug} bugs={bugs} />}
      {trace && (
        <Section eyebrow="Trace table · dry run on paper" title="Fill the trace table">
          <p className="muted">Run the program in your head, one round of the loop at a time. Write each value, then press Check. (+25 XP)</p>
          <TraceQuiz id={`lesson-${slug}`} lines={trace.lines} loopLine={trace.loopLine} watch={trace.watch} input={trace.input} task={trace.task} />
        </Section>
      )}
    </div>
  );
}
