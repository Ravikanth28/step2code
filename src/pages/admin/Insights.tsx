import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, BookOpen, Download, RefreshCw, Target, Users } from 'lucide-react';
import { Card, PageHeader, ProgressBar } from '@/components/ui/Card';
import { Feedback } from '@/components/ui/Feedback';
import { api, initials, type User } from '@/lib/api';
import { course } from '@/data/course';

/**
 * Class insights: how all students are doing, from their real saved progress.
 * Everything comes from /admin/students (each student's short summary, sent by their browser when
 * progress is saved). There are no classes: everyone uses the same course, so this covers all students.
 */
type Summary = Partial<{ xp: number; lessons: number; problems: number; logic: number; debug: number; streak: number; quizAnswered: number; quizWrong: number; module: number; fix: Record<string, number> }>;
type Student = User & { lastActive: number; summary: Summary };
type Status = 'help' | 'idle' | 'new' | 'ok';

const DAY = 86_400_000;
const MODULES = course.filter((m) => m.lessons.length);
const LAST = MODULES.length + 1; // summary.module when every lesson is done

const STATUS: Record<Status, { label: string; badge: string; order: number }> = {
  help: { label: 'Needs help', badge: 'badge-error', order: 0 },
  idle: { label: 'Inactive', badge: 'badge-warning', order: 1 },
  new: { label: 'Not started', badge: 'badge', order: 2 },
  ok: { label: 'On track', badge: 'badge-success', order: 3 },
};

const ago = (t: number) => {
  if (!t) return 'never';
  const s = (Date.now() - t) / 1000;
  if (s < 3600) return s < 60 ? 'just now' : `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  return `${Math.floor(s / 86400)} d ago`;
};
const accuracy = (s: Summary) => (s.quizAnswered ? Math.round(((s.quizAnswered - (s.quizWrong ?? 0)) / s.quizAnswered) * 100) : null);
const toFix = (s: Summary) => Object.values(s.fix ?? {}).reduce((n, x) => n + x, 0);
const moduleName = (n?: number) => (!n ? '—' : n >= LAST ? 'Finished the course' : `Module ${n}: ${MODULES.find((m) => m.number === n)?.title ?? ''}`);

function statusOf(st: Student): { status: Status; why: string } {
  const s = st.summary;
  const idleDays = st.lastActive ? Math.floor((Date.now() - st.lastActive) / DAY) : Infinity;
  // logging in alone counts as activity, so "not started" is about learning, not about the last visit
  if (!s.lessons && !s.xp) return { status: 'new', why: st.lastActive ? `Logged in ${ago(st.lastActive)}, no lesson done yet` : 'Has not logged in yet' };
  if (idleDays >= 7) return { status: 'idle', why: idleDays === Infinity ? 'Never active' : `No activity for ${idleDays} days` };
  const acc = accuracy(s);
  const fix = toFix(s);
  if (acc !== null && (s.quizAnswered ?? 0) >= 5 && acc < 50) return { status: 'help', why: `Quiz accuracy ${acc}%` };
  if (fix >= 5) return { status: 'help', why: `${fix} quiz mistakes to fix` };
  return { status: 'ok', why: fix ? `${fix} mistake${fix === 1 ? '' : 's'} to fix` : 'Doing fine' };
}

function downloadCsv(rows: (Student & { status: Status; why: string })[]) {
  const head = ['Name', 'Email', 'College', 'Year', 'Department', 'Plan', 'Status', 'Reason', 'Last active', 'Streak (days)', 'XP', 'Lessons done', 'Problems solved', 'Logic puzzles', 'Bug Hunt', 'Quiz answers', 'Quiz accuracy %', 'Mistakes to fix', 'Current module'];
  const cell = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const lines = rows.map((r) => {
    const s = r.summary;
    return [r.name, r.email, r.college, r.year, r.department, r.plan, STATUS[r.status].label, r.why, r.lastActive ? new Date(r.lastActive).toISOString().slice(0, 10) : 'never', s.streak ?? 0, s.xp ?? 0, s.lessons ?? 0, s.problems ?? 0, s.logic ?? 0, s.debug ?? 0, s.quizAnswered ?? 0, accuracy(s) ?? '', toFix(s), moduleName(s.module)].map(cell).join(',');
  });
  const blob = new Blob(['﻿' + [head.map(cell).join(','), ...lines].join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `step2code-class-insights-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

export function InsightsPage() {
  const [list, setList] = useState<Student[] | null>(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const load = () => {
    setBusy(true);
    api<{ students: Student[] }>('/admin/students')
      .then((d) => {
        setList(d.students.filter((s) => !s.demo));
        setErr('');
      })
      .catch((e: Error) => setErr(e.message))
      .finally(() => setBusy(false));
  };
  useEffect(load, []);

  const data = useMemo(() => {
    if (!list) return null;
    const rows = list.map((s) => ({ ...s, summary: s.summary ?? {}, ...statusOf({ ...s, summary: s.summary ?? {} }) })).sort((a, b) => STATUS[a.status].order - STATUS[b.status].order || (a.lastActive || 0) - (b.lastActive || 0));
    const week = rows.filter((s) => s.lastActive && Date.now() - s.lastActive < 7 * DAY).length;
    const sum = (k: 'lessons' | 'problems' | 'logic' | 'debug' | 'quizAnswered' | 'quizWrong') => rows.reduce((n, s) => n + (s.summary[k] ?? 0), 0);
    const answered = sum('quizAnswered');
    const acc = answered ? Math.round(((answered - sum('quizWrong')) / answered) * 100) : null;
    const help = rows.filter((s) => s.status === 'help').length;
    const idle = rows.filter((s) => s.status === 'idle').length;
    const synced = rows.filter((s) => s.summary.module);
    // a module counts a student once they reached it (their next lesson is in it or later)
    const stuck = MODULES.map((m) => {
      const reached = synced.filter((s) => (s.summary.module ?? 0) >= m.number);
      const withMistakes = reached.filter((s) => (s.summary.fix?.[String(m.number)] ?? 0) > 0);
      const mistakes = withMistakes.reduce((n, s) => n + (s.summary.fix?.[String(m.number)] ?? 0), 0);
      return { m, reached: reached.length, stuck: withMistakes.length, mistakes, pct: reached.length ? Math.round((withMistakes.length / reached.length) * 100) : 0 };
    })
      .filter((x) => x.reached > 0)
      .sort((a, b) => b.pct - a.pct || b.mistakes - a.mistakes);
    const now = [...MODULES.map((m) => ({ n: m.number, label: `Module ${m.number}: ${m.title}` })), { n: LAST, label: 'Finished the course' }]
      .map((x) => ({ ...x, count: synced.filter((s) => s.summary.module === x.n).length }))
      .filter((x) => x.count > 0);
    return { rows, week, lessons: sum('lessons'), problems: sum('problems'), extra: sum('logic') + sum('debug'), answered, acc, help, idle, synced: synced.length, stuck, now };
  }, [list]);

  const worst = data?.stuck.find((x) => x.stuck > 0);

  return (
    <>
      <PageHeader
        crumbs={['Admin', 'Class insights']}
        title="Class insights"
        description="How all your students are doing, from their real progress: who needs help, and on which topic."
        actions={
          <>
            <button className="btn btn-ghost" onClick={load} disabled={busy}>
              <RefreshCw /> Refresh
            </button>
            <button className="btn btn-secondary" onClick={() => data && downloadCsv(data.rows)} disabled={!data?.rows.length}>
              <Download /> Export CSV
            </button>
          </>
        }
      />
      {err && <div className="auth-error">{err}</div>}
      {!data && !err && <div className="content-loading">Loading your students…</div>}

      {data && data.rows.length === 0 && (
        <Card title="No students yet">
          <p className="muted">When students sign up, or you add them on the <Link to="/admin/students">Students</Link> page, their progress shows here.</p>
        </Card>
      )}

      {data && data.rows.length > 0 && (
        <div className="stack">
          <div className="grid-4">
            <Stat icon={Users} label="Students" value={String(data.rows.length)} foot={`${data.week} active this week`} />
            <Stat icon={BookOpen} label="Lessons done" value={String(data.lessons)} foot={`${data.problems} problems solved · ${data.extra} puzzles and bugs`} />
            <Stat icon={Target} label="Quiz accuracy" value={data.acc === null ? '—' : `${data.acc}%`} foot={data.answered ? `first try, from ${data.answered} answers` : 'No lesson quiz answers yet'} />
            <Stat icon={AlertTriangle} label="Need attention" value={String(data.help + data.idle)} foot={`${data.help} need help · ${data.idle} inactive 7+ days`} warn={data.help + data.idle > 0} />
          </div>

          {data.synced < data.rows.length && (
            <div className="adm-note">
              {data.rows.length - data.synced} of {data.rows.length} students have not opened the app since this page was added, so their quiz figures and current module are not known yet. They appear as soon as they do.
            </div>
          )}

          <div className="grid-2">
            <Card title="Where students get stuck" subtitle="Of the students who reached each module, the share with lesson-quiz mistakes still to fix.">
              {data.stuck.length === 0 ? (
                <p className="muted">No quiz data yet. This fills in as students take lesson quizzes.</p>
              ) : (
                data.stuck.map((t) => (
                  <div className="skill" key={t.m.id}>
                    <div className="skill-top">
                      <span>
                        Module {t.m.number}: {t.m.title}
                      </span>
                      <span>
                        {t.pct}% · {t.stuck} of {t.reached}
                      </span>
                    </div>
                    <ProgressBar value={t.pct} tone={t.pct > 40 ? 'danger' : undefined} />
                  </div>
                ))
              )}
              {worst && (
                <Feedback kind="hint">
                  <b>Suggested action:</b> Module {worst.m.number} ({worst.m.title}) is where students struggle most: {worst.stuck} of {worst.reached} have {worst.mistakes} quiz mistake{worst.mistakes === 1 ? '' : 's'} to fix. Go over it in class, and ask them to finish its "Fix your mistakes" quiz.
                </Feedback>
              )}
            </Card>

            <Card title="Where students are now" subtitle="The module of each student's next lesson.">
              {data.now.length === 0 ? (
                <p className="muted">Not known yet: this fills in as students open the app.</p>
              ) : (
                data.now.map((x) => (
                  <div className="skill" key={x.n}>
                    <div className="skill-top">
                      <span>{x.label}</span>
                      <span>
                        {x.count} student{x.count === 1 ? '' : 's'}
                      </span>
                    </div>
                    <ProgressBar value={data.synced ? Math.round((x.count / data.synced) * 100) : 0} tone={x.n === LAST ? 'success' : undefined} />
                  </div>
                ))
              )}
            </Card>
          </div>

          <Card title="Students" subtitle="Who needs attention first. Click a name to open the student." flush>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Status</th>
                    <th>Last active</th>
                    <th>Streak</th>
                    <th>Quiz accuracy</th>
                    <th>Lessons</th>
                    <th>Current module</th>
                  </tr>
                </thead>
                <tbody>
                  {data.rows.map((s) => {
                    const acc = accuracy(s.summary);
                    return (
                      <tr key={s.id}>
                        <td className="strong">
                          <Link to={`/admin/students?q=${encodeURIComponent(s.email)}`} className="person">
                            <span className="avatar">{initials(s.name)}</span>
                            <span>
                              {s.name}
                              <small className="muted" style={{ display: 'block', fontWeight: 400 }}>
                                {[s.year && `Year ${s.year}`, s.department].filter(Boolean).join(' · ') || s.email}
                              </small>
                            </span>
                          </Link>
                        </td>
                        <td>
                          <span className={`badge ${STATUS[s.status].badge}`} title={s.why}>
                            {STATUS[s.status].label}
                          </span>
                          <small className="muted" style={{ display: 'block' }}>
                            {s.why}
                          </small>
                        </td>
                        <td>{ago(s.lastActive)}</td>
                        <td>
                          {s.summary.streak ?? 0} day{s.summary.streak === 1 ? '' : 's'}
                        </td>
                        <td>{acc === null ? '—' : `${acc}%`}</td>
                        <td>{s.summary.lessons ?? 0}</td>
                        <td>{moduleName(s.summary.module)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}
    </>
  );
}

function Stat({ icon: Icon, label, value, foot, warn }: { icon: typeof Users; label: string; value: string; foot: string; warn?: boolean }) {
  return (
    <div className="card metric">
      <div className="metric-top">
        {label}
        <span className="metric-icon" style={warn ? { background: 'var(--error-50)', color: 'var(--error-600)' } : undefined}>
          <Icon />
        </span>
      </div>
      <div className="metric-value" style={warn ? { color: 'var(--error-600)' } : undefined}>
        {value}
      </div>
      <div className="metric-foot">{foot}</div>
    </div>
  );
}
