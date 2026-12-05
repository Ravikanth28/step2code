import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { recordAnswer, useLessonQuiz, useQuizState } from '@/lib/quizStore';
import { mixOrder } from '@/lib/utils';
import { AlertTriangle, BookOpen, Check, CircleCheck, Lightbulb, Sparkles, XCircle } from 'lucide-react';
import { Confetti, Robot, type RobotMood } from './Robot';
import { ReportButton } from '@/components/report/ReportButton';

/** A titled block inside a lesson. */
export function Section({ id, eyebrow, title, children }: { id?: string; eyebrow?: string; title: string; children: ReactNode }) {
  return (
    <section className="lesson-section" id={id ?? 's-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}>
      {eyebrow && <span className="overline">{eyebrow}</span>}
      <h2>{title}</h2>
      <div className="lesson-body">{children}</div>
    </section>
  );
}

type CalloutKind = 'analogy' | 'tip' | 'mistake' | 'remember';
const CALLOUT: Record<CalloutKind, { icon: typeof Lightbulb; label: string }> = {
  analogy: { icon: Sparkles, label: 'Real-life example' },
  tip: { icon: Lightbulb, label: 'Tip' },
  mistake: { icon: AlertTriangle, label: 'Common mistake' },
  remember: { icon: BookOpen, label: 'Remember' },
};

export function Callout({ kind, title, children }: { kind: CalloutKind; title?: string; children: ReactNode }) {
  const { icon: Icon, label } = CALLOUT[kind];
  return (
    <aside className={`callout callout-${kind}`}>
      <Icon aria-hidden />
      <div>
        <b>{title ?? label}</b>
        <div>{children}</div>
      </div>
    </aside>
  );
}

/** An interactive panel inside a lesson. */
export function TryIt({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <div className="tryit">
      <div className="tryit-head">
        <span className="badge badge-brand">Try it</span>
        <div>
          <b>{title}</b>
          {hint && <p className="text-sm muted">{hint}</p>}
        </div>
      </div>
      <div className="tryit-body">{children}</div>
    </div>
  );
}

export interface QuizQuestion {
  q: ReactNode;
  code?: ReactNode;
  options: string[];
  answer: number;
  explain: ReactNode;
}

/**
 * End-of-lesson check. ONE TRY per question: the first click is final, the right answer is then shown.
 * Wrong answers are saved (as a snapshot of the question) for the module's "Fix your mistakes" quiz.
 * Calls onComplete when every question has been answered, right or wrong.
 */
export function Quiz({ questions, onComplete }: { questions: QuizQuestion[]; onComplete: () => void }) {
  const ctx = useLessonQuiz();
  const saved = useQuizState().answers[ctx?.slug ?? ''];
  const [local, setLocal] = useState<(number | null)[]>(() => questions.map(() => null));
  // with a lesson around it, the saved answers are the truth (a reload gives no second try)
  const picked = ctx && saved && saved.length === questions.length ? saved : local;
  const [last, setLast] = useState<{ ok: boolean; n: number } | null>(null);
  const answeredAll = picked.every((p) => p !== null);
  const correct = picked.filter((p, i) => p === questions[i].answer).length;
  const allRight = answeredAll && correct === questions.length;
  const missed = answeredAll ? questions.length - correct : 0;
  const boxes = useRef<(HTMLDivElement | null)[]>([]);
  // mixed once per set of questions (the parent passes a new array on every render)
  const sig = questions.map((q) => q.options.join('|')).join('||');
  const order = useMemo(() => questions.map((q) => mixOrder(q.options)), [sig]); // eslint-disable-line react-hooks/exhaustive-deps

  // answered earlier (or on another device) but the lesson is not marked done yet
  const doneRef = useRef(false);
  useEffect(() => {
    if (answeredAll && !doneRef.current) {
      doneRef.current = true;
      onComplete();
    }
  }, [answeredAll, onComplete]);

  const pick = (qi: number, oi: number) => {
    if (picked[qi] !== null) return; // one try only
    const ok = oi === questions[qi].answer;
    const next = picked.map((p, i) => (i === qi ? oi : p));
    setLocal(next);
    setLast((l) => ({ ok, n: (l?.n ?? 0) + 1 }));
    if (ctx) {
      const box = boxes.current[qi];
      const html = (sel: string) => box?.querySelector(sel)?.innerHTML ?? '';
      recordAnswer(ctx.slug, ctx.moduleId, qi, questions.length, oi, ok ? null : { lesson: ctx.slug, lessonTitle: ctx.title, q: html('.quiz-q-text'), code: html('.quiz-q-code') || undefined, options: questions[qi].options, answer: questions[qi].answer, explain: html('.quiz-explain-src') });
    }
  };

  const mood: RobotMood = allRight ? 'celebrate' : answeredAll ? 'happy' : !last ? 'think' : last.ok ? 'happy' : 'sad';
  const line = allRight
    ? 'All correct on the first try. Brilliant!'
    : answeredAll
      ? `Quiz done: ${correct} of ${questions.length} right. ${ctx ? `The ${missed} you missed ${missed === 1 ? 'is' : 'are'} saved for the Module ${ctx.moduleNumber} review: fix ${missed === 1 ? 'it' : 'them'} there.` : ''}`
      : !last
        ? 'One try per question, so read every option before you click.'
        : last.ok
          ? 'Correct! Keep going.'
          : 'Not this time. The right answer is shown in green. Read why, then go on.';

  return (
    <div className="quiz" id="lesson-quiz">
      <div className="quiz-head">
        <div className="quiz-robot">
          <Robot key={`${mood}-${last?.n ?? 0}`} mood={mood} size={52} />
          <div>
            <b>Check your understanding</b>
            <p className="text-sm muted anim-fade-up" key={line}>
              {line}
            </p>
          </div>
        </div>
        <span className={`badge ${allRight ? 'badge-success' : ''}`} style={{ alignSelf: 'center' }}>
          {answeredAll ? `${correct} / ${questions.length} correct` : `${picked.filter((p) => p !== null).length} / ${questions.length} answered`}
        </span>
        {allRight && <Confetti key="quiz-done" />}
      </div>
      <p className="quiz-rule text-xs">
        <Lightbulb aria-hidden /> One try per question. Wrong answers come back in the module review quiz at the end of the module.
      </p>
      {questions.map((q, qi) => {
        const p = picked[qi];
        const answered = p !== null;
        const right = p === q.answer;
        return (
          <div className="quiz-q" key={qi} ref={(el) => (boxes.current[qi] = el)}>
            <div className="quiz-q-title">
              <span className="quiz-num">{qi + 1}</span>
              <div className="quiz-q-text">{q.q}</div>
              {ctx && <ReportButton kind="quiz" target={`${ctx.slug}#${qi}`} title={`${ctx.title}: quiz question ${qi + 1}`} />}
            </div>
            {q.code && <div className="quiz-q-code">{q.code}</div>}
            <div className="options" role="radiogroup">
              {order[qi].map((oi) => (
                <button
                  key={oi}
                  role="radio"
                  aria-checked={p === oi}
                  className={`option ${p === oi ? (right ? 'correct' : 'wrong') : answered && oi === q.answer ? 'correct show' : ''}`}
                  onClick={() => pick(qi, oi)}
                  disabled={answered}
                >
                  <span className="radio" />
                  <span className="opt-text">{q.options[oi]}</span>
                  {p === oi && (right ? <CircleCheck className="opt-icon ok" /> : <XCircle className="opt-icon bad" />)}
                  {answered && !right && oi === q.answer && <CircleCheck className="opt-icon ok" />}
                </button>
              ))}
            </div>
            <div className="quiz-explain-src" hidden>
              {q.explain}
            </div>
            {answered && (
              <div className={`quiz-explain anim-fade-up ${right ? 'ok' : 'bad'}`} key={`${qi}-${p}`}>
                {right ? <Check aria-hidden /> : <XCircle aria-hidden />}
                <div>
                  {right ? (
                    q.explain
                  ) : (
                    <>
                      <b>The right answer is "{q.options[q.answer]}".</b> {q.explain}
                      {ctx && <em className="quiz-saved"> Saved for your Module {ctx.moduleNumber} review.</em>}
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/** A little terminal that shows commands and their output. */
export function Terminal({ lines }: { lines: { kind?: 'cmd' | 'out' | 'err' | 'warn' | 'dim'; text: string }[] }) {
  return (
    <div className="terminal">
      {lines.map((l, i) => (
        <div
          key={`${i}-${l.text}`}
          className={`anim-fade-up ${l.kind === 'err' ? 't-err' : l.kind === 'warn' ? 't-warn' : l.kind === 'dim' ? 't-dim' : l.kind === 'cmd' ? 't-cmd' : ''}`}
          style={{ animationDelay: `${i * 70}ms` }}
        >
          {l.kind === 'cmd' && <span className="t-dim">$ </span>}
          {l.text}
        </div>
      ))}
    </div>
  );
}
