import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarClock, CheckCircle2, ChevronDown, Circle, ClipboardList } from 'lucide-react';
import { useProgress } from '@/lib/progress';
import { usePractice } from '@/lib/practiceStore';
import { dueIn, dueText, itemInfo, useMyAssignments, type AssignItem } from '@/lib/assignments';

/** Done / total for each assignment, from the student's own progress in this browser (always up to date). */
export function useAssignStatus() {
  const list = useMyAssignments();
  const { isDone } = useProgress();
  const practice = usePractice();
  return useMemo(() => {
    const done = (it: AssignItem) => (it.t === 'lesson' ? isDone(`lesson-${it.id}`) : (practice[it.id]?.done.length ?? 0) >= 6);
    return list.map((a) => {
      const marks = a.items.map(done);
      const n = marks.filter(Boolean).length;
      return { a, marks, n, total: a.items.length, finished: n === a.items.length };
    });
  }, [list, isDone, practice]);
}

function Row({ s }: { s: ReturnType<typeof useAssignStatus>[number] }) {
  const [open, setOpen] = useState(false);
  const { a, marks, n, total, finished } = s;
  const left = dueIn(a.due);
  const tone = finished ? 'done' : left !== null && left < 0 ? 'late' : left !== null && left <= 2 ? 'soon' : '';
  const next = a.items.find((_, i) => !marks[i]);
  return (
    <li className={`asg-row ${tone}`}>
      <button className="asg-head" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span className="asg-icon" aria-hidden>
          {finished ? <CheckCircle2 /> : <ClipboardList />}
        </span>
        <span className="asg-main">
          <b>{a.title}</b>
          <span className="asg-meta">
            <CalendarClock aria-hidden /> {finished ? 'Finished. Well done!' : dueText(a.due)}
            {a.by && <> · from {a.by}</>}
          </span>
          <span className="asg-bar" aria-label={`${n} of ${total} done`}>
            <span style={{ width: `${total ? (n / total) * 100 : 0}%` }} />
          </span>
        </span>
        <span className="asg-count">
          {n}/{total}
        </span>
        <ChevronDown className={`asg-chev ${open ? 'open' : ''}`} aria-hidden />
      </button>
      {open && (
        <div className="asg-body">
          {a.note && <p className="asg-note">{a.note}</p>}
          <ul className="asg-items">
            {a.items.map((it, i) => {
              const info = itemInfo(it);
              return (
                <li key={it.t + it.id}>
                  <Link to={info.to} className={`asg-item ${marks[i] ? 'ok' : ''}`}>
                    {marks[i] ? <CheckCircle2 aria-label="done" /> : <Circle aria-label="not done" />}
                    <span>
                      {info.title}
                      <small>{info.sub}</small>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
      {!open && next && (
        <Link to={itemInfo(next).to} className="asg-next">
          Next: {itemInfo(next).title} →
        </Link>
      )}
    </li>
  );
}

/** Dashboard card: what the teacher has asked this student to do. Hidden when there is nothing. */
export function AssignmentsCard() {
  const status = useAssignStatus();
  const [all, setAll] = useState(false);
  if (status.length === 0) return null;
  const sorted = [...status].sort((x, y) => Number(x.finished) - Number(y.finished) || (dueIn(x.a.due) ?? 999) - (dueIn(y.a.due) ?? 999));
  const shown = all ? sorted : sorted.slice(0, 3);
  const todo = status.filter((s) => !s.finished).length;
  return (
    <section className="card asg-card" aria-label="Your assignments">
      <div className="asg-top">
        <div>
          <h2>Your assignments</h2>
          <p className="muted text-sm">{todo ? `${todo} to finish. Tap one to see what is inside.` : 'All finished. 🎉'}</p>
        </div>
      </div>
      <ul className="asg-list">
        {shown.map((s) => (
          <Row key={s.a.id} s={s} />
        ))}
      </ul>
      {sorted.length > 3 && (
        <button className="btn btn-ghost btn-sm" onClick={() => setAll((x) => !x)}>
          {all ? 'Show less' : `Show all ${sorted.length}`}
        </button>
      )}
    </section>
  );
}


