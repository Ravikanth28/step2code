import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, X } from 'lucide-react';
import { PageHeader, Breadcrumbs } from '@/components/ui/Card';
import { Confetti, Robot } from '@/components/learn/Robot';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { course } from '@/data/course';
import { SKIP_TESTS } from '@/data/skipTests';
import { useProgress } from '@/lib/progress';
import { moduleFinished, useStepOn } from '@/lib/unlock';
import { mixOrder } from '@/lib/utils';

const PASS = 4;

/** 5 questions; 4 right counts the module as finished, so the next one (and its tracks, problems, bugs) opens. */
export function SkipTestPage() {
  const { module: id = '' } = useParams();
  const m = course.find((x) => x.id === id);
  const qs = SKIP_TESTS[id] ?? [];
  const { award, isDone } = useProgress();
  const on = useStepOn();
  const orders = useMemo(() => qs.map((q) => mixOrder(q.options)), [id]); // eslint-disable-line react-hooks/exhaustive-deps
  const [picked, setPicked] = useState<(number | null)[]>(() => qs.map(() => null));
  const [checked, setChecked] = useState(false);
  const [round, setRound] = useState(0);

  if (!m || !qs.length)
    return (
      <div className="step-gate">
        <Breadcrumbs crumbs={['C course', 'No skip test here']} />
        <h2>No skip test here</h2>
        <Link to="/app/learn" className="btn btn-primary">
          Back to the course
        </Link>
      </div>
    );

  const already = moduleFinished(m, isDone);
  const score = picked.filter((p, i) => p === qs[i].answer).length;
  const passed = checked && score >= PASS;
  const next = course[course.indexOf(m) + 1];
  const check = () => {
    setChecked(true);
    if (score >= PASS) award(`skip-${m.id}`, 20, `Passed the Module ${m.number} skip test`);
  };

  return (
    <div className="stack skip-test">
      <PageHeader
        crumbs={['C course', `Module ${m.number}`, 'Skip test']}
        title={`Skip test: Module ${m.number}, ${m.title}`}
        description={`Already know this? Get ${PASS} of ${qs.length} right and Module ${m.number} counts as finished${next ? `, so Module ${next.number} opens` : ''}. Its Logic gym tracks, problems and bugs open too.`}
        actions={
          <Link to="/app/learn" className="btn btn-ghost btn-sm">
            <ArrowLeft /> Course
          </Link>
        }
      />
      {!on && <div className="adm-note">Step-by-step unlocking is off for you, so everything is already open. You can still try the test for practice.</div>}
      {already && !checked && <div className="adm-ok">You have already finished this module.</div>}

      <ol className="skip-list" key={round}>
        {qs.map((q, i) => (
          <li key={i} className="card skip-q">
            <b>
              {i + 1}. {q.q}
            </b>
            {q.code && <CodeBlock lang="c" lines={q.code.split('\n')} showNumbers={false} />}
            <div className="skip-opts">
              {orders[i].map((k) => {
                const sel = picked[i] === k;
                const state = checked ? (k === q.answer ? 'right' : sel ? 'wrong' : '') : sel ? 'sel' : '';
                return (
                  <button key={k} type="button" className={`skip-opt ${state}`} disabled={checked} onClick={() => setPicked((p) => p.map((x, j) => (j === i ? k : x)))}>
                    {checked && k === q.answer && <Check />}
                    {checked && sel && k !== q.answer && <X />}
                    {q.options[k]}
                  </button>
                );
              })}
            </div>
          </li>
        ))}
      </ol>

      {!checked ? (
        <button className="btn btn-primary" disabled={picked.some((p) => p === null)} onClick={check} style={{ justifySelf: 'start' }}>
          Check my answers
        </button>
      ) : (
        <div className={`skip-result ${passed ? 'ok' : 'bad'}`} style={{ position: 'relative' }}>
          {passed && <Confetti count={16} />}
          <Robot mood={passed ? 'celebrate' : 'think'} size={64} />
          <div>
            <b>
              {score} / {qs.length} right. {passed ? `Module ${m.number} is done!` : `You need ${PASS} to skip.`}
            </b>
            <p>{passed ? (next ? `Module ${next.number} and everything that goes with it is open now.` : 'Everything in this module counts as finished.') : 'No problem: learn the module step by step, or look at the right answers and try again.'}</p>
            <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
              {passed && next?.lessons[0] ? (
                <Link to={`/app/learn/${next.lessons[0].slug}`} className="btn btn-primary btn-sm">
                  Start Module {next.number}
                </Link>
              ) : (
                <>
                  <Link to={`/app/learn/${m.lessons[0].slug}`} className="btn btn-primary btn-sm">
                    Learn Module {m.number}
                  </Link>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      setChecked(false);
                      setPicked(qs.map(() => null));
                      setRound((r) => r + 1);
                    }}
                  >
                    Try again
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
