import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, Check, RotateCcw, XCircle } from 'lucide-react';
import { PageHeader, Breadcrumbs } from '@/components/ui/Card';
import { Confetti, Robot } from '@/components/learn/Robot';
import { course } from '@/data/course';
import { useProgress } from '@/lib/progress';
import { fixMistake, pendingOf, useQuizState, type Mistake } from '@/lib/quizStore';
import { lessonsFinished, useStepOn } from '@/lib/unlock';
import { mixOrder } from '@/lib/utils';

type Item = Mistake & { id: string };

/**
 * "Fix your mistakes": every lesson-quiz question the student got wrong in this module, asked again.
 * Right → fixed for good. Wrong → it comes back in the next round. All fixed → the module counts as
 * finished (with step-by-step unlocking on, the next module opens).
 */
export function ModuleReviewPage() {
  const { module: id = '' } = useParams();
  const m = course.find((x) => x.id === id);
  const st = useQuizState();
  const { award, isDone } = useProgress();
  const stepOn = useStepOn();
  const pending = pendingOf(id, st);
  // one round = the mistakes that were open when it started (fixed ones stay on screen until the next round)
  const [round, setRound] = useState<{ n: number; items: Item[] }>(() => ({ n: 1, items: pending }));
  const [picks, setPicks] = useState<Record<string, number>>({});
  const orders = useMemo(() => round.items.map((it) => mixOrder(it.options)), [round]);

  if (!m)
    return (
      <div className="step-gate">
        <Breadcrumbs crumbs={['C course', 'Module not found']} />
        <h2>Module not found</h2>
        <Link to="/app/learn" className="btn btn-primary">
          Back to the course
        </Link>
      </div>
    );

  const next = course[course.indexOf(m) + 1];
  const answered = round.items.filter((it) => picks[it.id] !== undefined).length;
  const roundDone = round.items.length > 0 && answered === round.items.length;
  const stillWrong = round.items.filter((it) => picks[it.id] !== undefined && picks[it.id] !== it.answer).length;
  const allFixed = pending.length === 0;
  const lessonsDone = lessonsFinished(m, isDone);

  const pick = (it: Item, oi: number) => {
    if (picks[it.id] !== undefined) return;
    setPicks((p) => ({ ...p, [it.id]: oi }));
    if (oi === it.answer) {
      fixMistake(id, it.id);
      if (pending.length === 1) award(`review-${id}`, 20, `Fixed all Module ${m.number} quiz mistakes`);
    }
  };
  const again = () => {
    setPicks({});
    setRound((r) => ({ n: r.n + 1, items: pendingOf(id) }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="stack mreview">
      <PageHeader
        crumbs={['C course', `Module ${m.number}`, 'Fix your mistakes']}
        title={`Fix your mistakes: Module ${m.number}`}
        description={`Every lesson-quiz question you got wrong in "${m.title}" comes back here. Get each one right to fix it.${stepOn && next ? ` Fix them all and Module ${next.number} opens.` : ''}`}
        actions={
          <Link to="/app/learn" className="btn btn-ghost btn-sm">
            <ArrowLeft /> Course
          </Link>
        }
      />

      {round.items.length === 0 ? (
        <div className="mreview-empty card">
          <Robot mood={allFixed && lessonsDone ? 'celebrate' : 'happy'} size={64} />
          <div>
            <b>{lessonsDone ? 'Nothing to fix. Every quiz question is right!' : 'No mistakes to fix yet.'}</b>
            <p className="muted text-sm">{lessonsDone ? (next ? `Module ${m.number} is finished. Go on to Module ${next.number}: ${next.title}.` : 'You finished this module.') : `When you get a lesson-quiz question wrong in Module ${m.number}, it appears here so you can fix it.`}</p>
          </div>
          {lessonsDone && next && next.lessons[0] && (
            <Link to={`/app/learn/${next.lessons[0].slug}`} className="btn btn-primary">
              Module {next.number} <ArrowRight />
            </Link>
          )}
        </div>
      ) : (
        <>
          <div className="mreview-bar">
            <span>
              <b>Round {round.n}</b> · {answered} of {round.items.length} answered
            </span>
            <span className="mreview-left">{pending.length === 0 ? 'All fixed!' : `${pending.length} left to fix`}</span>
            <span className="mreview-track">
              <span style={{ width: `${(answered / round.items.length) * 100}%` }} />
            </span>
          </div>

          {round.items.map((it, k) => {
            const p = picks[it.id];
            const done = p !== undefined;
            const right = p === it.answer;
            return (
              <section key={`${round.n}-${it.id}`} className={`quiz-q mreview-q card ${done ? (right ? 'ok' : 'bad') : ''}`}>
                <div className="mreview-from">
                  <BookOpen aria-hidden /> From the lesson <Link to={`/app/learn/${it.lesson}`}>{it.lessonTitle}</Link> · you picked "{it.options[it.picked]}" the first time
                </div>
                <div className="quiz-q-title">
                  <span className="quiz-num">{k + 1}</span>
                  <div dangerouslySetInnerHTML={{ __html: it.q }} />
                </div>
                {it.code && <div className="quiz-q-code" dangerouslySetInnerHTML={{ __html: it.code }} />}
                <div className="options" role="radiogroup">
                  {orders[k].map((oi) => (
                    <button key={oi} role="radio" aria-checked={p === oi} disabled={done} className={`option ${p === oi ? (right ? 'correct' : 'wrong') : ''}`} onClick={() => pick(it, oi)}>
                      <span className="radio" />
                      <span className="opt-text">{it.options[oi]}</span>
                      {p === oi && (right ? <Check className="opt-icon ok" /> : <XCircle className="opt-icon bad" />)}
                    </button>
                  ))}
                </div>
                {done && (
                  <div className={`quiz-explain anim-fade-up ${right ? 'ok' : 'bad'}`}>
                    {right ? <Check aria-hidden /> : <XCircle aria-hidden />}
                    <div>
                      <b>{right ? 'Fixed! ' : 'Still not right. It comes back in the next round. '}</b>
                      <span dangerouslySetInnerHTML={{ __html: it.explain }} />
                    </div>
                  </div>
                )}
              </section>
            );
          })}

          {roundDone && (
            <div className={`mreview-end card ${allFixed ? 'ok' : ''}`}>
              {allFixed && <Confetti />}
              <Robot mood={allFixed ? 'celebrate' : 'think'} size={60} />
              <div>
                <b>{allFixed ? `All Module ${m.number} mistakes fixed!` : `${stillWrong} still wrong`}</b>
                <p className="muted text-sm">
                  {allFixed
                    ? lessonsDone
                      ? next
                        ? `Module ${m.number} is finished.${stepOn ? ` Module ${next.number} is now open.` : ''}`
                        : 'This module is finished.'
                      : `Finish the rest of the Module ${m.number} lessons to finish the module.`
                    : 'Read the explanations above, then try those again. The options will be in a new order.'}
                </p>
              </div>
              {allFixed ? (
                next &&
                next.lessons[0] &&
                lessonsDone && (
                  <Link to={`/app/learn/${next.lessons[0].slug}`} className="btn btn-primary">
                    Start Module {next.number} <ArrowRight />
                  </Link>
                )
              ) : (
                <button className="btn btn-primary" onClick={again}>
                  <RotateCcw /> Try the {stillWrong} again
                </button>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
