import { useEffect, useState } from 'react';
import { api } from './api';
import { findLesson } from '@/data/course';
import { PRACTICE } from '@/data/practice';

/** One thing to do in an assignment: a lesson (by slug) or a practice problem (by slug). */
export interface AssignItem {
  t: 'lesson' | 'problem';
  id: string;
}
export interface Assignment {
  id: string;
  at: number;
  title: string;
  note: string;
  items: AssignItem[];
  /** YYYY-MM-DD, or '' for no due date */
  due: string;
  year: string;
  department: string;
  by: string;
}

/** Title and link of an item, for lists. */
export function itemInfo(it: AssignItem): { title: string; to: string; sub: string } {
  if (it.t === 'lesson') {
    const l = findLesson(it.id)?.lesson;
    return { title: l?.title ?? it.id, to: `/app/learn/${it.id}`, sub: l ? `Module ${l.module.number} · lesson` : 'Lesson' };
  }
  const p = PRACTICE.find((x) => x.slug === it.id);
  return { title: p?.title ?? it.id, to: `/app/problems/practice/${it.id}`, sub: p ? `Problem ${p.n} · ${p.level}` : 'Problem' };
}

/** Days from today to the due date (negative = late), or null when there is no due date. */
export function dueIn(due: string): number | null {
  if (!due) return null;
  const [y, m, d] = due.split('-').map(Number);
  const end = new Date(y, m - 1, d).getTime();
  const t = new Date();
  const today = new Date(t.getFullYear(), t.getMonth(), t.getDate()).getTime();
  return Math.round((end - today) / 86400e3);
}
export const fmtDue = (due: string) => (due ? new Date(due + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '');
export function dueText(due: string): string {
  const n = dueIn(due);
  if (n === null) return 'No due date';
  if (n < 0) return `${-n} day${n === -1 ? '' : 's'} late`;
  if (n === 0) return 'Due today';
  if (n === 1) return 'Due tomorrow';
  return `Due in ${n} days · ${fmtDue(due)}`;
}

// one shared copy for the dashboard card and the bell, refreshed every 2 minutes
let cache: Assignment[] = [];
let loadedAt = 0;
let pending: Promise<void> | null = null;
const subs = new Set<(a: Assignment[]) => void>();
function refresh(force = false) {
  if (!force && (pending || Date.now() - loadedAt < 60000)) return;
  pending = api<{ assignments: Assignment[] }>('/me/assignments')
    .then((r) => {
      cache = r.assignments;
      loadedAt = Date.now();
      subs.forEach((f) => f(cache));
    })
    .catch(() => {})
    .finally(() => {
      pending = null;
    });
}

/** The teacher's assignments for the signed-in student. */
export function useMyAssignments(): Assignment[] {
  const [list, setList] = useState<Assignment[]>(cache);
  useEffect(() => {
    subs.add(setList);
    refresh();
    const t = window.setInterval(() => refresh(true), 120000);
    return () => {
      subs.delete(setList);
      window.clearInterval(t);
    };
  }, []);
  return list;
}
