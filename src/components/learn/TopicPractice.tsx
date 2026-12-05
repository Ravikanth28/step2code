import { useEffect, useRef, useState, type ReactNode } from 'react';
import { CheckCircle2, Lightbulb, PenLine, Play, RotateCcw, ThumbsUp, XCircle, Code2, Footprints } from 'lucide-react';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { runProgram } from '@/lib/cprog';
import { runMemOutput } from '@/lib/cmem';
import { useProgress } from '@/lib/progress';
import { ns } from '@/lib/userKey';
import { ProgramRunner } from './ProgramRunner';
import { MemRunner } from './MemRunner';
import { Confetti, Robot } from './Robot';
import { ReportButton } from '@/components/report/ReportButton';

/**
 * End-of-topic practice, in two parts:
 *  1. SelfCheck: questions answered without running anything first. The student writes an answer and
 *     Step2Code checks it: outputs are compared, code is run with tests, explanations are searched for key ideas.
 *  2. TopicPrograms: whole C programs on exactly this topic. The student writes the full program,
 *     runs it, and checks it against test inputs; hints and a solution help when stuck.
 */

// ---------------------------------------------------------------------------
// small per-account memory: everything lives in one store, synced to the student's account
export const TOPIC_KEY = 's2c-topic-v1';
type TopicStore = Record<string, unknown>;
function readTopic(): TopicStore {
  try {
    const raw = localStorage.getItem(ns(TOPIC_KEY));
    const v = raw ? JSON.parse(raw) : {};
    return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  } catch {
    return {};
  }
}
function useStored<T>(key: string, start: T) {
  const [v, setV] = useState<T>(() => {
    const got = readTopic()[key];
    return got === undefined ? start : (got as T);
  });
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    try {
      const all = readTopic();
      const empty = v === start || (typeof v === 'object' && v !== null && Object.keys(v).length === 0);
      if (empty) delete all[key];
      else all[key] = v;
      localStorage.setItem(ns(TOPIC_KEY), JSON.stringify(all));
    } catch {
      /* storage blocked: kept for this visit only */
    }
  }, [key, v]); // eslint-disable-line react-hooks/exhaustive-deps
  return [v, setV] as const;
}

// ---------------------------------------------------------------------------
// 1. Self-check questions, checked automatically

/** One idea a written answer must contain, found by any of these patterns (case does not matter). */
export interface KeyPoint {
  label: string;
  any: RegExp[];
}

/**
 * How the student's answer is checked:
 *  - exact: the text must match one of these (spaces, commas and case are ignored;
 *    matchCase: true keeps capital and small letters different, for string outputs like "heLLo");
 *  - points: written answers; each key idea is looked for in the student's words;
 *  - code: the student's code is run with test inputs. `wrap` turns a single line into a full program.
 *    numbers: true compares only the last number printed, so "15" and "Sum = 15" both count.
 *    mem: true runs it on the pointer / struct / heap engine (Module 9 on).
 */
export type SelfCheckRule =
  | { type: 'exact'; answers: string[]; matchCase?: boolean }
  | { type: 'points'; points: KeyPoint[] }
  | { type: 'code'; wrap?: (code: string) => string; tests: { input: string; expect: string }[]; numbers?: boolean; mem?: boolean };

export interface SelfQ {
  /** what kind of thinking: shown as a tag */
  kind: 'Explain' | 'Trace' | 'Write a line' | 'Find the bug' | 'Write a program';
  q: ReactNode;
  code?: string[];
  /** what the user types when this code runs (shown under the code) */
  input?: string;
  check: SelfCheckRule;
  /** the model answer, shown after checking */
  answer: ReactNode;
  answerCode?: string[];
}

interface Verdict {
  ok: boolean;
  /** points: which key ideas were found */
  found?: { label: string; ok: boolean }[];
  /** code: each test */
  tests?: { input: string; expect: string; got: string; ok: boolean; error?: string }[];
  /** the student said their answer means the same (only for written answers) */
  override?: boolean;
}

const flat = (s: string, matchCase = false) => (matchCase ? s : s.toLowerCase()).replace(/[\s,;]+/g, ' ').trim();
const lastNumber = (s: string) => (s.match(/-?\d+(\.\d+)?/g) ?? []).pop() ?? null;

function checkAnswer(rule: SelfCheckRule, text: string): Verdict {
  if (rule.type === 'exact') return { ok: rule.answers.some((a) => flat(a, rule.matchCase) === flat(text, rule.matchCase)) };
  if (rule.type === 'points') {
    const found = rule.points.map((p) => ({ label: p.label, ok: p.any.some((r) => r.test(text)) }));
    return { ok: found.every((f) => f.ok), found };
  }
  const src = rule.wrap ? rule.wrap(text) : text;
  let stuck: string | undefined;
  const tests = rule.tests.map((t) => {
    if (stuck) return { ...t, got: '', ok: false, error: stuck };
    const r = run(src, t.input, rule.mem);
    if (r.error && STUCK.test(r.error)) stuck = r.error;
    const ok = !r.error && (rule.numbers ? lastNumber(r.out) === lastNumber(t.expect) && lastNumber(r.out) !== null : norm(r.out) === norm(t.expect));
    return { ...t, got: r.out.slice(0, 300), ok, error: r.error };
  });
  return { ok: tests.every((t) => t.ok), tests };
}

export function SelfCheck({ id, questions }: { id: string; questions: SelfQ[] }) {
  const [typed, setTyped] = useStored<Record<number, string>>(`s2c-selfcheck-text-${id}`, {});
  const [verdicts, setVerdicts] = useStored<Record<number, Verdict>>(`s2c-selfcheck-v2-${id}`, {});
  const [nudge, setNudge] = useState<Record<number, boolean>>({});
  const { award } = useProgress();

  const done = Object.keys(verdicts).length;
  const right = Object.values(verdicts).filter((v) => v.ok || v.override).length;
  const finished = done === questions.length;

  useEffect(() => {
    if (finished && right >= Math.ceil(questions.length * 0.6)) award(`selfcheck-${id}`, 15, 'Finished the self-check questions');
  }, [finished, right]); // eslint-disable-line react-hooks/exhaustive-deps

  const check = (i: number) => {
    const text = (typed[i] ?? '').trim();
    if (!text) {
      setNudge((n) => ({ ...n, [i]: true }));
      return;
    }
    setNudge((n) => ({ ...n, [i]: false }));
    setVerdicts((v) => ({ ...v, [i]: checkAnswer(questions[i].check, text) }));
  };

  return (
    <div className="selfcheck">
      <div className="selfcheck-intro">
        <PenLine aria-hidden />
        <p>
          No computer needed to think: <b>write your answer</b> in the box and press <b>Check my answer</b>. Step2Code checks it: outputs and numbers are compared, code is run with test inputs, and for explanations it looks for the key ideas.
        </p>
      </div>

      <ol className="selfcheck-list">
        {questions.map((q, i) => {
          const v = verdicts[i];
          const good = !!v && (v.ok || !!v.override);
          return (
            <li key={i} className={`selfcheck-q ${v ? (good ? 'right' : 'wrong') : ''}`}>
              <div className="selfcheck-top">
                <span className="selfcheck-num">{i + 1}</span>
                <span className="selfcheck-kind">{q.kind}</span>
                {v && <span className={`badge ${good ? 'badge-success' : 'badge-warning'}`}>{good ? 'Correct' : 'Not yet'}</span>}
                <span style={{ marginLeft: 'auto' }}>
                  <ReportButton kind="selfcheck" target={`${id}#s${i}`} title={`Self-check question ${i + 1} (${id})`} />
                </span>
              </div>
              <div className="selfcheck-text">{q.q}</div>
              {q.code && <CodeBlock lang="c" lines={q.code} />}
              {q.input && (
                <p className="selfcheck-input-note">
                  The user types: <code>{q.input}</code>
                </p>
              )}
              <textarea
                className="selfcheck-input"
                id={`selfcheck-${id}-${i + 1}`}
                name={`answer-${i + 1}`}
                placeholder={q.check.type === 'code' ? 'Write your code here…' : 'Write your answer here…'}
                value={typed[i] ?? ''}
                onChange={(e) => setTyped((t) => ({ ...t, [i]: e.target.value }))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) check(i);
                }}
                rows={q.kind === 'Write a program' ? 8 : 2}
                spellCheck={false}
                aria-label={`Your answer to question ${i + 1}`}
              />
              {nudge[i] && <p className="selfcheck-nudge">Write your answer first, then check it. Even a guess helps you learn.</p>}
              <div className="row">
                <button className="btn btn-primary btn-sm" onClick={() => check(i)}>
                  <CheckCircle2 /> {v ? 'Check again' : 'Check my answer'}
                </button>
              </div>

              {v && (
                <div className={`selfcheck-result ${good ? 'ok' : 'bad'} anim-fade-up`}>
                  <div className="selfcheck-verdict">
                    {good ? <CheckCircle2 aria-hidden /> : <XCircle aria-hidden />}
                    <b>{good ? (v.override ? 'Marked correct (same idea in your words).' : 'Correct!') : verdictText(q.check, v)}</b>
                  </div>

                  {v.found && (
                    <ul className="selfcheck-points">
                      {v.found.map((f) => (
                        <li key={f.label} className={f.ok ? 'ok' : 'miss'}>
                          {f.ok ? <CheckCircle2 aria-hidden /> : <XCircle aria-hidden />} {f.label}
                        </li>
                      ))}
                    </ul>
                  )}

                  {v.tests && (
                    <div className="selfcheck-tests">
                      {v.tests.map((t, k) => (
                        <div key={k} className={t.ok ? 'ok' : 'miss'}>
                          {t.ok ? <CheckCircle2 aria-hidden /> : <XCircle aria-hidden />}
                          <span>
                            {t.input ? (
                              <>
                                input <code>{t.input.trim()}</code>:{' '}
                              </>
                            ) : null}
                            expected <code>{shown(t.expect)}</code>
                            {!t.ok && (
                              <>
                                , {t.error ? 'error' : 'yours'} <code>{t.error ?? shown(t.got)}</code>
                              </>
                            )}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {!good && q.check.type === 'points' && (
                    <button className="btn btn-ghost btn-sm selfcheck-override" onClick={() => setVerdicts((s) => ({ ...s, [i]: { ...v, override: true } }))}>
                      <ThumbsUp /> My answer says the same in other words
                    </button>
                  )}

                  <div className="selfcheck-answer">
                    <b>Model answer</b>
                    <div>{q.answer}</div>
                    {q.answerCode && <CodeBlock lang="c" lines={q.answerCode} />}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <div className={`selfcheck-score ${finished ? 'done' : ''}`}>
        <Robot mood={finished ? (right === questions.length ? 'celebrate' : 'happy') : 'think'} size={44} />
        <div>
          <b>{finished ? `You got ${right} of ${questions.length} correct.` : `${done} of ${questions.length} answered · ${right} correct`}</b>
          <span className="muted text-sm">
            {finished
              ? right === questions.length
                ? 'Perfect. You really understand this topic.'
                : `Fix the ${questions.length - right} marked "Not yet" and check again.`
              : 'Answer each one, then check it.'}
          </span>
        </div>
        {done > 0 && (
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => {
              setVerdicts({});
              setTyped({});
              setNudge({});
            }}
          >
            <RotateCcw /> Start again
          </button>
        )}
      </div>
    </div>
  );
}

function verdictText(rule: SelfCheckRule, v: Verdict) {
  if (rule.type === 'exact') return 'Not quite. Compare your answer with the model answer below.';
  if (rule.type === 'points') {
    const miss = v.found?.filter((f) => !f.ok).length ?? 0;
    return `Almost: ${miss} key idea${miss === 1 ? ' is' : 's are'} missing (marked with ✗). Add ${miss === 1 ? 'it' : 'them'} and check again.`;
  }
  const bad = v.tests?.filter((t) => !t.ok).length ?? 0;
  return v.tests?.some((t) => t.error) ? 'Your code has an error. Read the message, fix it and check again.' : `${bad} of ${v.tests?.length} tests gave a different output. Fix your code and check again.`;
}

// ---------------------------------------------------------------------------
// 2. Programs on this topic

export interface ProgTest {
  input: string;
  expect: string;
  hidden?: boolean;
}
export interface TopicProgram {
  id: string;
  level: 'Easy' | 'Medium' | 'Hard';
  title: string;
  task: ReactNode;
  starter: string[];
  tests: ProgTest[];
  hints: string[];
  solution: string[];
  /** run on the pointer / struct / heap engine, with the memory picture when stepping (Module 9 on) */
  mem?: boolean;
}

const norm = (s: string) =>
  s
    .replace(/\r/g, '')
    .split('\n')
    .map((l) => l.replace(/\s+$/, ''))
    .join('\n')
    .replace(/\n+$/, '');
const shown = (s: string) => (s.trim() === '' ? '(nothing)' : s.replace(/\n+$/, ''));

/** "a++; b++;" on one line → one statement per line (the runner reads one per line). Brackets, strings and comments are left alone. */
export function oneStatementPerLine(code: string) {
  return code
    .split('\n')
    .flatMap((line) => {
      const parts: string[] = [];
      let depth = 0;
      let quote = '';
      let start = 0;
      for (let i = 0; i < line.length; i++) {
        const c = line[i];
        if (quote) {
          if (c === '\\') i++;
          else if (c === quote) quote = '';
        } else if (c === '"' || c === "'") quote = c;
        else if (c === '/' && line[i + 1] === '/') break;
        else if (c === '/' && line[i + 1] === '*') {
          // a /* comment */ : jump past it (or stop if it runs on to the next line)
          const end = line.indexOf('*/', i + 2);
          if (end < 0) break;
          i = end + 1;
        }
        else if (c === '(') depth++;
        else if (c === ')') depth--;
        else if (c === ';' && depth === 0 && line.slice(i + 1).trim() && !/^\s*(\/\/|\/\*)/.test(line.slice(i + 1))) {
          parts.push(line.slice(start, i + 1));
          start = i + 1;
        }
      }
      parts.push(line.slice(start));
      const indent = /^\s*/.exec(line)![0];
      return parts.map((p, k) => (k === 0 ? p : indent + p.trim()));
    })
    .join('\n');
}

/** errors that mean every other test would hang too */
const STUCK = /INFINITE LOOP|STACK OVERFLOW|too many steps/i;

function run(code: string, input: string, mem = false) {
  if (mem) {
    const r = runMemOutput(oneStatementPerLine(code.replace(/\t/g, '    ')).split('\n'), input, 20000);
    return { out: r.out, error: r.error?.replace(/^Error:\s*/, '') ?? undefined };
  }
  const steps = runProgram(oneStatementPerLine(code.replace(/\t/g, '    ')).split('\n'), input, 100000, { echo: false, lean: true });
  const last = steps[steps.length - 1];
  return { out: last?.out ?? '', error: last?.kind === 'error' ? last.note.replace(/^Error:\s*/, '') : undefined };
}

export function TopicPrograms({ programs }: { programs: TopicProgram[] }) {
  return (
    <div className="topicprogs">
      {programs.map((p, i) => (
        <ProgramTask key={p.id} p={p} n={i + 1} />
      ))}
    </div>
  );
}

function ProgramTask({ p, n }: { p: TopicProgram; n: number }) {
  const { award, isDone } = useProgress();
  const [code, setCode] = useStored<string>(`s2c-topicprog-${p.id}`, p.starter.join('\n'));
  // failed checks before solving it (the admin's "Hardest questions" shows where students get stuck)
  const [fails, setFails] = useStored<{ n: number; t: string } | null>(`s2c-topicfails-${p.id}`, null);
  const [results, setResults] = useState<{ pass: boolean; got: string; error?: string }[] | null>(null);
  const [checks, setChecks] = useState(0);
  const [hints, setHints] = useState(0);
  const [sol, setSol] = useState(false);
  const [stepKey, setStepKey] = useState(0);
  const [stepping, setStepping] = useState(false);
  const gutter = useRef<HTMLDivElement>(null);
  const solved = isDone(`topicprog-${p.id}`);
  const sample = p.tests[0];
  const allPass = !!results && results.every((r) => r.pass);

  const check = () => {
    // once a test never stops, the others would too: do not freeze the page running them all to the step limit
    let stuck: string | undefined;
    const res = p.tests.map((t) => {
      if (stuck) return { pass: false, got: '', error: stuck };
      const r = run(code, t.input, p.mem);
      if (r.error && STUCK.test(r.error)) stuck = r.error;
      return { pass: !r.error && norm(r.out) === norm(t.expect), got: r.out, error: r.error };
    });
    setResults(res);
    setChecks((c) => c + 1);
    if (!res.every((r) => r.pass) && !solved) setFails({ n: (fails?.n ?? 0) + 1, t: p.title });
    if (res.every((r) => r.pass)) award(`topicprog-${p.id}`, p.level === 'Easy' ? 20 : 30, `Wrote the program: ${p.title}`);
  };

  const lines = code.split('\n').length;
  return (
    <div className={`codelab topicprog ${solved ? 'solved' : ''}`}>
      <div className="codelab-head">
        <span className="topicprog-num">{n}</span>
        <span className={`badge ${p.level === 'Easy' ? 'badge-success' : p.level === 'Medium' ? 'badge-warning' : 'badge-error'}`}>{p.level}</span>
        <b>{p.title}</b>
        {solved && (
          <span className="badge badge-success">
            <CheckCircle2 /> Solved
          </span>
        )}
        <span style={{ marginLeft: 'auto' }}>
          <ReportButton kind="program" target={p.id} title={`Practice program: ${p.title}`} />
        </span>
      </div>
      <div className="codelab-task">{p.task}</div>
      <div className="topicprog-sample">
        <div>
          <span>Sample input</span>
          <pre>{shown(sample.input)}</pre>
        </div>
        <div>
          <span>Expected output</span>
          <pre>{shown(sample.expect)}</pre>
        </div>
      </div>

      <div className="codelab-editor">
        <div className="codelab-area">
          <div className="codelab-gutter" ref={gutter} aria-hidden>
            {Array.from({ length: lines }, (_, k) => (
              <div key={k}>{k + 1}</div>
            ))}
          </div>
          <textarea
            className="codelab-text"
            id={`topicprog-code-${p.id}`}
            name="code"
            value={code}
            spellCheck={false}
            aria-label={`${p.title}: your program`}
            rows={Math.max(10, Math.min(24, lines + 1))}
            onChange={(e) => {
              setCode(e.target.value);
              setResults(null);
            }}
            onKeyDown={(e) => {
              if (e.key !== 'Tab') return;
              e.preventDefault();
              const ta = e.currentTarget;
              const a = ta.selectionStart;
              setCode(code.slice(0, a) + '    ' + code.slice(ta.selectionEnd));
              requestAnimationFrame(() => (ta.selectionStart = ta.selectionEnd = a + 4));
            }}
            onScroll={(e) => {
              if (gutter.current) gutter.current.scrollTop = e.currentTarget.scrollTop;
            }}
          />
        </div>
      </div>

      <div className="row">
        <button className="btn btn-primary btn-sm" onClick={check}>
          <Play /> Run and check
        </button>
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => {
            setStepping(true);
            setStepKey((k) => k + 1);
          }}
        >
          <Footprints /> Run step by step
        </button>
        <button className="btn btn-ghost btn-sm" onClick={() => setHints((h) => Math.min(p.hints.length, h + 1))} disabled={hints >= p.hints.length}>
          <Lightbulb /> Hint {hints < p.hints.length ? `(${hints + 1}/${p.hints.length})` : ''}
        </button>
        {(checks >= 2 || hints >= p.hints.length || solved) && (
          <button className="btn btn-ghost btn-sm" onClick={() => setSol((v) => !v)}>
            <Code2 /> {sol ? 'Hide' : 'Show'} solution
          </button>
        )}
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => {
            setCode(p.starter.join('\n'));
            setResults(null);
          }}
        >
          <RotateCcw /> Reset
        </button>
      </div>

      {hints > 0 && (
        <div className="codelab-hints">
          {p.hints.slice(0, hints).map((h) => (
            <div key={h}>
              <Lightbulb /> {h}
            </div>
          ))}
        </div>
      )}

      {results && (
        <div className="codelab-results anim-fade-up" style={{ position: 'relative' }}>
          {allPass && <Confetti count={16} />}
          <div className="row" style={{ gap: 10, flexWrap: 'nowrap', alignItems: 'center' }}>
            <Robot mood={allPass ? 'celebrate' : 'think'} size={44} />
            <b>{allPass ? `All ${p.tests.length} tests passed! Your program works.` : `${results.filter((r) => r.pass).length} of ${p.tests.length} tests passed. Look at the first red one, fix your program, and run again.`}</b>
          </div>
          <div className="codelab-tests">
            {p.tests.map((t, k) => {
              const r = results[k];
              const reveal = !t.hidden || r.pass || allPass;
              return (
                <div key={k} className={`codelab-test ${r.pass ? 'pass' : 'fail'}`}>
                  <div className="codelab-test-head">
                    {r.pass ? <CheckCircle2 /> : <XCircle />}
                    <b>Test {k + 1}</b>
                    {t.hidden && <span className="frame-badge">hidden test</span>}
                  </div>
                  {reveal ? (
                    <>
                      <div className="codelab-io">
                        <span>input:</span>
                        <code>{shown(t.input)}</code>
                      </div>
                      <div className="codelab-io">
                        <span>expected:</span>
                        <code>{shown(t.expect)}</code>
                      </div>
                      {!r.pass && (
                        <div className="codelab-io bad">
                          <span>{r.error ? 'error:' : 'your output:'}</span>
                          <code>{r.error ?? shown(r.got)}</code>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="text-sm muted">{r.error ? `Your program stopped with an error: ${r.error}` : 'A hidden test with a different input failed. Check the special cases too: equal values, 0, negative numbers, the smallest and largest inputs, a one-letter word, capital letters, extra spaces.'}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {sol && <CodeBlock lang="c" title="one possible solution" lines={p.solution} />}

      {stepping && (
        <div className="codelab-run">
          {p.mem ? (
            <MemRunner key={stepKey} id={`topicprog-run-${p.id}`} file="your_program.c" lines={code.replace(/\t/g, '    ').split('\n')} input={sample.input} maxSteps={4000} goal={`Your program with the sample input (${sample.input.trim() || 'none'}).`} />
          ) : (
            <ProgramRunner key={stepKey} id={`topicprog-run-${p.id}`} file="your_program.c" lines={code.replace(/\t/g, '    ').split('\n')} input={sample.input} maxSteps={4000} goal={`Your program with the sample input (${sample.input.trim() || 'none'}).`} />
          )}
        </div>
      )}
    </div>
  );
}
