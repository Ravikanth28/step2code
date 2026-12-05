import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Brain, Code2, Flag, HelpCircle, RefreshCw } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { api, ApiError } from '@/lib/api';
import { findLesson } from '@/data/course';
import { OPEN_TRACKS } from '@/data/gym/tracks';
import { usePuzzlePool } from '@/data/gym/load';

type Hard = {
  students: number;
  quiz: { key: string; slug: string; qi: number; answered: number; wrong: number; pct: number; q: string; lessonTitle: string; reports: number }[];
  programs: { id: string; title: string; tried: number; solved: number; stuck: number; pctStuck: number; avgFails: number; reports: number }[];
  puzzles: { id: string; solved: number; avg: number; withMistakes: number; reports: number }[];
};

const tone = (pct: number) => (pct >= 60 ? 'hq-bad' : pct >= 35 ? 'hq-mid' : 'hq-ok');

function Bar({ pct }: { pct: number }) {
  return (
    <span className={`hq-bar ${tone(pct)}`} aria-hidden>
      <span style={{ width: `${Math.max(4, pct)}%` }} />
    </span>
  );
}
const Reports = ({ n }: { n: number }) =>
  n > 0 ? (
    <Link to="/admin/reports" className="badge badge-error hq-rep" title="Open reports from students">
      <Flag aria-hidden /> {n}
    </Link>
  ) : null;

/** Admin → Class insights → Hardest questions: which questions, programs and puzzles to improve first. */
export function HardQuestions() {
  const [data, setData] = useState<Hard | null>(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const pool = usePuzzlePool(OPEN_TRACKS);
  const puzzleTitle = useMemo(() => Object.fromEntries((pool ?? []).map(({ p, t }) => [p.id, { title: p.title, track: t.title }])), [pool]);

  const load = useCallback(() => {
    setBusy(true);
    setErr('');
    api<Hard>('/admin/insights/hard')
      .then(setData)
      .catch((e) => setErr(e instanceof ApiError ? e.message : 'Could not load. Try again.'))
      .finally(() => setBusy(false));
  }, []);
  useEffect(load, [load]);

  if (err) return <div className="auth-error">{err}</div>;
  if (!data) return <div className="content-loading">Working out the hardest questions…</div>;

  return (
    <div className="hq">
      <div className="hq-intro">
        <p className="muted">
          From the saved progress of <b>{data.students}</b> student{data.students === 1 ? '' : 's'}. Fix the top items first: a question most students get wrong usually means the lesson needs a clearer explanation. 🚩 = open reports from students.
        </p>
        <button className="btn btn-ghost btn-sm" onClick={load} disabled={busy}>
          <RefreshCw aria-hidden /> Refresh
        </button>
      </div>

      <Card title="Quiz questions most often wrong" subtitle="First try only. Shown once at least 3 students answered it.">
        {data.quiz.length === 0 ? (
          <p className="muted hq-empty">
            <HelpCircle aria-hidden /> Not enough answers yet. This fills in as students take the lesson quizzes.
          </p>
        ) : (
          <ol className="hq-list">
            {data.quiz.map((q, i) => {
              const lesson = findLesson(q.slug)?.lesson;
              return (
                <li key={q.key} className="hq-row">
                  <span className="hq-rank">{i + 1}</span>
                  <div className="hq-main">
                    <b className="hq-q">{q.q || `Question ${q.qi + 1}`}</b>
                    <span className="muted text-xs">
                      {lesson ? `Module ${lesson.module.number} · ` : ''}
                      <Link to={`/app/learn/${q.slug}`} target="_blank" rel="noopener">
                        {q.lessonTitle || lesson?.title || q.slug}
                      </Link>{' '}
                      · question {q.qi + 1}
                    </span>
                  </div>
                  <div className="hq-stat">
                    <b className={tone(q.pct)}>{q.pct}% wrong</b>
                    <Bar pct={q.pct} />
                    <span className="muted text-xs">
                      {q.wrong} of {q.answered} students
                    </span>
                  </div>
                  <Reports n={q.reports} />
                </li>
              );
            })}
          </ol>
        )}
      </Card>

      <div className="hq-two">
        <Card title="Practice programs students get stuck on" subtitle="Tried, but not solved yet.">
          {data.programs.length === 0 ? (
            <p className="muted hq-empty">
              <Code2 aria-hidden /> No data yet. This fills in as students run the practice programs.
            </p>
          ) : (
            <ol className="hq-list">
              {data.programs.map((p, i) => (
                <li key={p.id} className="hq-row">
                  <span className="hq-rank">{i + 1}</span>
                  <div className="hq-main">
                    <b>{p.title || p.id}</b>
                    <span className="muted text-xs">
                      {p.solved} solved · {p.stuck} stuck · {p.avgFails} failed runs on average
                    </span>
                  </div>
                  <div className="hq-stat">
                    <b className={tone(p.pctStuck)}>{p.pctStuck}% stuck</b>
                    <Bar pct={p.pctStuck} />
                  </div>
                  <Reports n={p.reports} />
                </li>
              ))}
            </ol>
          )}
        </Card>

        <Card title="Logic puzzles with the most mistakes" subtitle="Average wrong tries before solving.">
          {data.puzzles.length === 0 ? (
            <p className="muted hq-empty">
              <Brain aria-hidden /> No data yet. This fills in as students solve logic puzzles.
            </p>
          ) : (
            <ol className="hq-list">
              {data.puzzles.map((p, i) => (
                <li key={p.id} className="hq-row">
                  <span className="hq-rank">{i + 1}</span>
                  <div className="hq-main">
                    <b>{puzzleTitle[p.id]?.title ?? p.id}</b>
                    <span className="muted text-xs">
                      {puzzleTitle[p.id]?.track ? `${puzzleTitle[p.id].track} · ` : ''}
                      {p.solved} solved · {p.withMistakes} needed more than one try
                    </span>
                  </div>
                  <div className="hq-stat">
                    <b className={tone(Math.min(100, p.avg * 33))}>{p.avg} mistakes</b>
                    <Bar pct={Math.min(100, p.avg * 33)} />
                  </div>
                  <Reports n={p.reports} />
                </li>
              ))}
            </ol>
          )}
        </Card>
      </div>
    </div>
  );
}
