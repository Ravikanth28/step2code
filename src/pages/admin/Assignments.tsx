import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ClipboardList, Download, Plus, Trash2, X } from 'lucide-react';
import { PageHeader } from '@/components/ui/Card';
import { api, ApiError } from '@/lib/api';
import { useAdmin } from '@/lib/session';
import { course } from '@/data/course';
import { PRACTICE } from '@/data/practice';
import { dueText, fmtDue, type AssignItem, type Assignment } from '@/lib/assignments';

type Listed = Assignment & { students: number; done: number; started: number };
type Row = { id: string; name: string; email: string; college: string; year: string; department: string; lastActive: number; finished: string[] };

const itemTitle = (it: AssignItem) => {
  if (it.t === 'lesson') {
    for (const m of course) {
      const l = m.lessons.find((x) => x.slug === it.id);
      if (l) return `M${m.number} · ${l.title}`;
    }
    return it.id;
  }
  const p = PRACTICE.find((x) => x.slug === it.id);
  return p ? `Problem ${p.n} · ${p.title}` : it.id;
};
const classText = (a: { year: string; department: string }) => (!a.year && !a.department ? 'All students' : [a.year && `Year ${a.year}`, a.department].filter(Boolean).join(' · '));
const err = (e: unknown, d: string) => (e instanceof ApiError ? e.message : d);

/** Admin → Assignments: give lessons and problems to the class, then see who has finished. */
export function AdminAssignments() {
  const { user } = useAdmin();
  const [list, setList] = useState<Listed[] | null>(null);
  const [departments, setDepartments] = useState<string[]>([]);
  const [missing, setMissing] = useState(false);
  const [creating, setCreating] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [msg, setMsg] = useState('');

  const load = useCallback(() => {
    api<{ assignments: Listed[]; departments: string[]; missing: boolean }>('/admin/assignments')
      .then((r) => {
        setList(r.assignments);
        setDepartments(r.departments);
        setMissing(r.missing);
      })
      .catch((e) => {
        setList([]);
        setMsg(err(e, 'Could not load the assignments.'));
      });
  }, []);
  useEffect(load, [load]);

  if (openId) return <Detail id={openId} demo={!!user.demo} onBack={() => (setOpenId(null), load())} />;

  return (
    <>
      <PageHeader
        title="Assignments"
        description="Give your class lessons and practice problems to finish by a date. Students see them on their dashboard and in their reminders; you see who has finished."
        actions={
          !creating && (
            <button className="btn btn-primary" onClick={() => setCreating(true)} disabled={!!user.demo} title={user.demo ? 'The demo admin is view only' : undefined}>
              <Plus aria-hidden /> New assignment
            </button>
          )
        }
      />
      {missing && (
        <div className="ops-note" style={{ marginBottom: 16 }}>
          <b>Needs database update 010.</b> Run <code>server/supabase/010_records.sql</code> in Supabase → SQL Editor, then reload this page.
        </div>
      )}
      {msg && <div className="ops-note">{msg}</div>}
      {creating && (
        <CreateForm
          departments={departments}
          onCancel={() => setCreating(false)}
          onDone={() => {
            setCreating(false);
            load();
          }}
        />
      )}
      {!list ? (
        <p className="muted">Loading…</p>
      ) : list.length === 0 ? (
        !creating && (
          <div className="rpa-empty">
            <ClipboardList aria-hidden />
            <b>No assignments yet.</b>
            <p className="muted">Press “New assignment”, pick a few lessons or problems and a due date.</p>
          </div>
        )
      ) : (
        <ul className="asa-list">
          {list.map((a) => {
            const pct = a.students ? Math.round((a.done / a.students) * 100) : 0;
            return (
              <li key={a.id}>
                <button className="asa-item" onClick={() => setOpenId(a.id)}>
                  <span className="asa-main">
                    <b>{a.title}</b>
                    <span className="muted text-sm">
                      {a.items.length} item{a.items.length === 1 ? '' : 's'} · {classText(a)} · {dueText(a.due)}
                    </span>
                    <span className="asg-bar big" aria-hidden>
                      <span style={{ width: `${pct}%` }} />
                      <i style={{ width: `${a.students ? ((a.done + a.started) / a.students) * 100 : 0}%` }} />
                    </span>
                  </span>
                  <span className="asa-stats">
                    <b>
                      {a.done}/{a.students}
                    </b>
                    <small>finished</small>
                    <small className="muted">{a.started} in progress</small>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}

function CreateForm({ departments, onCancel, onDone }: { departments: string[]; onCancel: () => void; onDone: () => void }) {
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [due, setDue] = useState('');
  const [year, setYear] = useState('');
  const [dept, setDept] = useState('');
  const [picked, setPicked] = useState<AssignItem[]>([]);
  const [tab, setTab] = useState<'lessons' | 'problems'>('lessons');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const has = (t: AssignItem['t'], id: string) => picked.some((x) => x.t === t && x.id === id);
  const toggle = (t: AssignItem['t'], id: string) => setPicked((p) => (has(t, id) ? p.filter((x) => !(x.t === t && x.id === id)) : [...p, { t, id }]));
  const toggleModule = (slugs: string[]) => {
    const all = slugs.every((s) => has('lesson', s));
    setPicked((p) => (all ? p.filter((x) => !(x.t === 'lesson' && slugs.includes(x.id))) : [...p, ...slugs.filter((s) => !has('lesson', s)).map((id) => ({ t: 'lesson' as const, id }))]));
  };
  const today = new Date().toISOString().slice(0, 10);

  const save = async () => {
    setMsg('');
    setBusy(true);
    try {
      await api('/admin/assignments', { method: 'POST', body: { title, note, due, year, department: dept, items: picked } });
      onDone();
    } catch (e) {
      setMsg(err(e, 'Could not save. Try again.'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="card asa-form">
      <div className="asa-form-head">
        <h2>New assignment</h2>
        <button className="icon-btn" onClick={onCancel} aria-label="Close">
          <X />
        </button>
      </div>
      <div className="asa-grid">
        <label className="field">
          <span>Name</span>
          <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={100} placeholder="Week 3: loops" />
        </label>
        <label className="field">
          <span>Due date (optional)</span>
          <input className="input" type="date" value={due} min={today} onChange={(e) => setDue(e.target.value)} />
        </label>
        <label className="field">
          <span>Year</span>
          <select className="input" value={year} onChange={(e) => setYear(e.target.value)}>
            <option value="">Every year</option>
            {['1', '2', '3', '4', '5'].map((y) => (
              <option key={y} value={y}>
                Year {y}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Department</span>
          <select className="input" value={dept} onChange={(e) => setDept(e.target.value)}>
            <option value="">Every department</option>
            {departments.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>
        <label className="field asa-wide">
          <span>Note for students (optional)</span>
          <textarea className="input" rows={2} value={note} onChange={(e) => setNote(e.target.value)} maxLength={400} placeholder="Finish before Friday's lab. Ask me if you get stuck." />
        </label>
      </div>

      <div className="asa-pick-head">
        <div className="rpa-tabs" role="tablist" aria-label="What to add">
          <button role="tab" aria-selected={tab === 'lessons'} className={`rpa-tab ${tab === 'lessons' ? 'on' : ''}`} onClick={() => setTab('lessons')}>
            Lessons
          </button>
          <button role="tab" aria-selected={tab === 'problems'} className={`rpa-tab ${tab === 'problems' ? 'on' : ''}`} onClick={() => setTab('problems')}>
            Practice problems
          </button>
        </div>
        <span className="muted text-sm">{picked.length} chosen</span>
      </div>

      <div className="asa-pick">
        {tab === 'lessons'
          ? course
              .filter((m) => m.lessons.length)
              .map((m) => {
                const slugs = m.lessons.map((l) => l.slug);
                const n = slugs.filter((s) => has('lesson', s)).length;
                return (
                  <details key={m.id} className="asa-mod">
                    <summary>
                      <b>
                        Module {m.number} · {m.title}
                      </b>
                      <span className="muted text-sm">
                        {n ? `${n} of ${slugs.length} chosen` : `${slugs.length} lessons`}
                      </span>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={(e) => {
                          e.preventDefault();
                          toggleModule(slugs);
                        }}
                      >
                        {n === slugs.length ? 'Remove all' : 'Add whole module'}
                      </button>
                    </summary>
                    {m.lessons.map((l, i) => (
                      <label key={l.slug} className="asa-check">
                        <input type="checkbox" checked={has('lesson', l.slug)} onChange={() => toggle('lesson', l.slug)} />
                        <span>
                          {i + 1}. {l.title}
                        </span>
                      </label>
                    ))}
                  </details>
                );
              })
          : PRACTICE.map((p) => (
              <label key={p.slug} className="asa-check">
                <input type="checkbox" checked={has('problem', p.slug)} onChange={() => toggle('problem', p.slug)} />
                <span>
                  {p.n}. {p.title} <small className="muted">{p.level}</small>
                </span>
              </label>
            ))}
      </div>

      {picked.length > 0 && (
        <div className="asa-chips">
          {picked.map((it) => (
            <button key={it.t + it.id} className="asa-chip" onClick={() => toggle(it.t, it.id)} title="Remove">
              {itemTitle(it)} <X aria-hidden />
            </button>
          ))}
        </div>
      )}
      {msg && <div className="auth-error">{msg}</div>}
      <div className="asa-actions">
        <button className="btn btn-ghost" onClick={onCancel}>
          Cancel
        </button>
        <button className="btn btn-primary" onClick={save} disabled={busy || title.trim().length < 3 || !picked.length}>
          {busy ? 'Saving…' : `Give to ${year || dept ? classText({ year, department: dept }) : 'all students'}`}
        </button>
      </div>
    </section>
  );
}

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'done', label: 'Finished' },
  { id: 'started', label: 'In progress' },
  { id: 'none', label: 'Not started' },
] as const;

function Detail({ id, demo, onBack }: { id: string; demo: boolean; onBack: () => void }) {
  const [data, setData] = useState<{ assignment: Assignment; rows: Row[] } | null>(null);
  const [msg, setMsg] = useState('');
  const [filter, setFilter] = useState<(typeof FILTERS)[number]['id']>('all');
  useEffect(() => {
    api<{ assignment: Assignment; rows: Row[] }>(`/admin/assignments/${id}`)
      .then(setData)
      .catch((e) => setMsg(err(e, 'Could not load this assignment.')));
  }, [id]);

  const rows = useMemo(() => {
    if (!data) return [];
    const total = data.assignment.items.length;
    return data.rows
      .map((r) => ({ ...r, n: r.finished.length, state: r.finished.length === total ? 'done' : r.finished.length ? 'started' : 'none' }))
      .sort((x, y) => y.n - x.n || x.name.localeCompare(y.name));
  }, [data]);

  if (msg) return <div className="auth-error">{msg}</div>;
  if (!data) return <p className="muted">Loading…</p>;
  const a = data.assignment;
  const shown = rows.filter((r) => filter === 'all' || r.state === filter);
  const count = (s: string) => rows.filter((r) => r.state === s).length;

  const csv = () => {
    const q = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
    const head = ['Name', 'Email', 'College', 'Year', 'Department', 'Status', 'Done', 'Total', ...a.items.map(itemTitle)];
    const lines = rows.map((r) => [r.name, r.email, r.college, r.year, r.department, r.state === 'done' ? 'Finished' : r.state === 'started' ? 'In progress' : 'Not started', r.n, a.items.length, ...a.items.map((it) => (r.finished.includes(it.t + ':' + it.id) ? 'Yes' : 'No'))].map(q).join(','));
    const blob = new Blob(['﻿' + [head.map(q).join(','), ...lines].join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `assignment-${a.title.replace(/[^\w]+/g, '-').replace(/^-|-$/g, '')}.csv`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  };
  const remove = async () => {
    if (!window.confirm(`Delete “${a.title}”? Students will stop seeing it. Their progress on the lessons stays.`)) return;
    try {
      await api(`/admin/assignments/${a.id}`, { method: 'DELETE' });
      onBack();
    } catch (e) {
      setMsg(err(e, 'Could not delete. Try again.'));
    }
  };

  return (
    <>
      <button className="btn btn-ghost btn-sm" onClick={onBack} style={{ marginBottom: 12 }}>
        <ArrowLeft aria-hidden /> All assignments
      </button>
      <PageHeader
        title={a.title}
        description={`${classText(a)} · ${a.due ? `due ${fmtDue(a.due)}` : 'no due date'} · ${a.items.length} items${a.by ? ` · by ${a.by}` : ''}`}
        actions={
          <>
            <button className="btn btn-ghost" onClick={csv} disabled={!rows.length}>
              <Download aria-hidden /> Download CSV
            </button>
            <button className="btn btn-ghost asa-danger" onClick={remove} disabled={demo} title={demo ? 'The demo admin is view only' : undefined}>
              <Trash2 aria-hidden /> Delete
            </button>
          </>
        }
      />
      {a.note && <p className="asg-note">{a.note}</p>}
      <div className="asa-chips static">
        {a.items.map((it) => (
          <span key={it.t + it.id} className="asa-chip">
            {itemTitle(it)}
          </span>
        ))}
      </div>
      <div className="rpa-tabs" role="tablist" aria-label="Filter students">
        {FILTERS.map((f) => (
          <button key={f.id} role="tab" aria-selected={filter === f.id} className={`rpa-tab ${filter === f.id ? 'on' : ''}`} onClick={() => setFilter(f.id)}>
            {f.label}
            <span className="rpa-count">{f.id === 'all' ? rows.length : count(f.id)}</span>
          </button>
        ))}
      </div>
      {rows.length === 0 ? (
        <p className="muted">No students match this class yet. Check the year and department in the students' profiles.</p>
      ) : (
        <div className="we-tests-wrap card" style={{ padding: 0 }}>
          <table className="pg-table adm-table asa-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Class</th>
                <th>Progress</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((r) => (
                <tr key={r.id}>
                  <td>
                    <b>{r.name}</b>
                    <div className="muted text-xs">{r.email}</div>
                  </td>
                  <td className="text-sm">{[r.year && `Year ${r.year}`, r.department].filter(Boolean).join(' · ') || '—'}</td>
                  <td>
                    <span className="asg-bar" aria-hidden>
                      <span style={{ width: `${(r.n / a.items.length) * 100}%` }} />
                    </span>
                    <span className="text-xs muted">
                      {r.n} / {a.items.length}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${r.state === 'done' ? 'badge-success' : r.state === 'started' ? 'badge-warning' : ''}`}>{r.state === 'done' ? 'Finished' : r.state === 'started' ? 'In progress' : 'Not started'}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
