import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, CheckCheck } from 'lucide-react';
import { api, daysLeft, fmtDate, PLAN_NAME } from '@/lib/api';
import { dayOf, useProgress, XP_PER_LEVEL } from '@/lib/progress';
import { useStudent } from '@/lib/session';
import { activeUid } from '@/lib/userKey';
import { UNLOCK_LOG } from '@/components/unlock/StepLock';
import type { PayRequest } from '@/components/pay/UpiPay';
import { useAssignStatus } from '@/components/assign/AssignmentsCard';
import { dueIn, dueText } from '@/lib/assignments';

/**
 * The student's reminders: streak about to end, close to the next level, new unlocks,
 * payment news and the plan running out. Worked out in the browser from the student's own data;
 * "read" is remembered per account in this browser.
 */

const DAILY_GOAL = 100;
interface Note {
  id: string;
  icon: string;
  title: string;
  text: string;
  to: string;
  at: number;
  tone?: 'warn' | 'good' | 'bad';
}

const readKey = () => `s2c-notif-read:${activeUid()}`;
const getRead = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(readKey()) ?? '[]') as string[];
  } catch {
    return [];
  }
};
const saveRead = (ids: string[]) => {
  try {
    localStorage.setItem(readKey(), JSON.stringify(ids.slice(-100)));
  } catch {
    /* storage blocked */
  }
};

function usePayments() {
  const [list, setList] = useState<PayRequest[]>([]);
  useEffect(() => {
    let stop = false;
    const load = () =>
      api<{ requests: PayRequest[] }>('/pay/requests')
        .then((r) => !stop && setList(r.requests))
        .catch(() => {});
    void load();
    const t = window.setInterval(load, 60000);
    return () => {
      stop = true;
      window.clearInterval(t);
    };
  }, []);
  return list;
}

export function NotificationBell() {
  const { user } = useStudent();
  const { xp, streak, level, days } = useProgress();
  const payments = usePayments();
  const assigns = useAssignStatus();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);
  const [read, setRead] = useState<string[]>(getRead);
  const [tick, setTick] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  // new unlocks are written by the "Unlocked!" popup
  useEffect(() => {
    const on = () => setTick((t) => t + 1);
    window.addEventListener('s2c-notify', on);
    return () => window.removeEventListener('s2c-notify', on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => box.current && !box.current.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  const notes = useMemo(() => {
    const out: Note[] = [];
    const today = dayOf();
    const todayXp = days[today] ?? 0;
    const now = Date.now();
    // streak: it ends at midnight if nothing is done today
    if (streak > 0 && todayXp === 0) {
      out.push({ id: `streak-${today}`, icon: '🔥', title: `Your ${streak}-day streak ends tonight`, text: `Do today's goal (${DAILY_GOAL} XP, about 2 lessons) to keep it going.`, to: '/app', at: now, tone: 'warn' });
    } else if (streak === 0 && todayXp === 0 && xp > 0) {
      out.push({ id: `start-${today}`, icon: '🌱', title: 'Start a new streak today', text: 'One lesson or a few puzzles is enough.', to: '/app', at: now });
    } else if (todayXp > 0 && todayXp < DAILY_GOAL) {
      out.push({ id: `goal-${today}`, icon: '🎯', title: `${DAILY_GOAL - todayXp} XP to today's goal`, text: 'You are close. One more puzzle or lab will do it.', to: '/app/logic', at: now });
    }
    // close to the next level
    const toNext = XP_PER_LEVEL - (xp % XP_PER_LEVEL);
    if (xp > 0 && toNext <= 30) out.push({ id: `level-${level + 1}`, icon: '⭐', title: `Only ${toNext} XP to Level ${level + 1}!`, text: 'Finish a lesson or solve a problem to level up.', to: '/app/learn', at: now - 1000, tone: 'good' });
    // unlocks
    try {
      const log = JSON.parse(localStorage.getItem(UNLOCK_LOG()) ?? '[]') as { at: number; labels: string[] }[];
      for (const u of log.slice(0, 5))
        out.push({ id: `unlock-${u.at}`, icon: '🔓', title: 'New things unlocked', text: u.labels.slice(0, 3).join(' · ') + (u.labels.length > 3 ? ` and ${u.labels.length - 3} more` : ''), to: '/app/learn', at: u.at, tone: 'good' });
    } catch {
      /* nothing logged */
    }
    // payments (the newest one that is not a cancelled request)
    const p = [...payments].sort((a, b) => b.createdAt - a.createdAt).find((r) => r.status !== 'failed');
    if (p && now - (p.decidedAt ?? p.createdAt) < 30 * 86400e3) {
      if (p.status === 'pending') out.push({ id: `paywait-${p.id}`, icon: '⏳', title: 'Your payment is being checked', text: `₹${p.amount} for ${PLAN_NAME[p.plan]}. Your plan opens as soon as it is approved.`, to: '/app/pricing', at: p.createdAt });
      if (p.status === 'paid') out.push({ id: `paid-${p.id}`, icon: '✅', title: `Payment approved: ${PLAN_NAME[p.plan]} is active`, text: p.validUntil ? `Open until ${fmtDate(p.validUntil)}.` : 'Enjoy every lesson.', to: '/app', at: p.decidedAt ?? p.createdAt, tone: 'good' });
      if (p.status === 'rejected') out.push({ id: `rejected-${p.id}`, icon: '❌', title: 'Your payment was not approved', text: `Reason: ${p.note ?? 'not given'}. Check the UTR and send it again.`, to: `/app/checkout/${p.plan}`, at: p.decidedAt ?? p.createdAt, tone: 'bad' });
    }
    // teacher assignments: new ones, and unfinished ones due within 2 days or late
    for (const s of assigns) {
      if (s.finished) continue;
      const left = dueIn(s.a.due);
      if (left !== null && left <= 2) out.push({ id: `assigndue-${s.a.id}-${left < 0 ? 'late' : left}`, icon: left < 0 ? '⚠️' : '📅', title: `${s.a.title}: ${dueText(s.a.due).split(' · ')[0].toLowerCase()}`, text: `${s.n} of ${s.total} done. Open your dashboard to finish it.`, to: '/app', at: now - 500, tone: left < 0 ? 'bad' : 'warn' });
      else if (now - s.a.at < 14 * 86400e3) out.push({ id: `assign-${s.a.id}`, icon: '📝', title: `New assignment: ${s.a.title}`, text: `${s.total} item${s.total === 1 ? '' : 's'} · ${dueText(s.a.due)}${s.a.by ? ` · from ${s.a.by}` : ''}`, to: '/app', at: s.a.at });
    }
    // plan running out
    if (user.plan !== 'free' && user.planExpiresAt) {
      const left = daysLeft(user.planExpiresAt);
      if (left <= 7) out.push({ id: `planend-${user.planExpiresAt}`, icon: '⏰', title: `Your ${PLAN_NAME[user.plan]} plan ends in ${left} day${left === 1 ? '' : 's'}`, text: `On ${fmtDate(user.planExpiresAt)}. Renew to keep everything open.`, to: '/app/pricing', at: now - 2000, tone: 'warn' });
    }
    if (user.planExpired) out.push({ id: `planended-${user.planExpiresAt}`, icon: '⏰', title: 'Your plan has ended', text: 'Renew to open the paid lessons again.', to: '/app/pricing', at: now - 3000, tone: 'warn' });
    return out.sort((a, b) => b.at - a.at);
  }, [days, streak, xp, level, payments, user, tick, assigns]);

  const unread = notes.filter((n) => !read.includes(n.id)).length;
  const markAll = () => {
    const ids = Array.from(new Set([...read, ...notes.map((n) => n.id)]));
    setRead(ids);
    saveRead(ids);
  };
  const go = (n: Note) => {
    const ids = Array.from(new Set([...read, n.id]));
    setRead(ids);
    saveRead(ids);
    setOpen(false);
    nav(n.to);
  };

  return (
    <div className="notif" ref={box}>
      <button className={`icon-btn notif-bell ${unread ? 'on' : ''}`} onClick={() => setOpen((o) => !o)} aria-label={unread ? `${unread} new reminders` : 'Reminders'} aria-expanded={open} title="Reminders">
        <Bell />
        {unread > 0 && <span className="notif-count">{unread > 9 ? '9+' : unread}</span>}
      </button>
      {open && (
        <div className="notif-panel" role="dialog" aria-label="Reminders">
          <div className="notif-head">
            <b>Reminders</b>
            {unread > 0 && (
              <button className="btn btn-ghost btn-sm" onClick={markAll}>
                <CheckCheck /> Mark all read
              </button>
            )}
          </div>
          {notes.length === 0 ? (
            <div className="notif-empty">You are all caught up. 🎉</div>
          ) : (
            <ul className="notif-list">
              {notes.map((n) => (
                <li key={n.id}>
                  <button className={`notif-item ${n.tone ?? ''} ${read.includes(n.id) ? 'read' : ''}`} onClick={() => go(n)}>
                    <span className="notif-icon" aria-hidden>
                      {n.icon}
                    </span>
                    <span className="notif-body">
                      <b>{n.title}</b>
                      <small>{n.text}</small>
                    </span>
                    {!read.includes(n.id) && <i className="notif-dot" aria-label="new" />}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
