import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Sparkles, X } from 'lucide-react';
import { Confetti, Robot } from '@/components/learn/Robot';
import { useProgress } from '@/lib/progress';
import { activeUid } from '@/lib/userKey';
import { openItems, useStepOn, useUnlock, type UnlockTarget } from '@/lib/unlock';
import { course } from '@/data/course';

/** Shown instead of a page that is not unlocked yet. */
export function StepGate({ t, children }: { t: UnlockTarget; children: ReactNode }) {
  const { lock } = useUnlock();
  const why = lock(t);
  if (!why) return <>{children}</>;
  const skip = why.skipModule ? course.find((m) => m.id === why.skipModule) : null;
  return (
    <div className="step-gate">
      <Robot mood="think" size={88} />
      <span className="step-gate-badge">
        <Lock /> Not unlocked yet
      </span>
      <h2>Keep going: this opens soon</h2>
      <p>{why.text}</p>
      <div className="row" style={{ gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to={why.to} className="btn btn-primary">
          {why.toLabel}
        </Link>
        {skip && (
          <Link to={`/app/learn/skip/${skip.id}`} className="btn btn-secondary">
            Already know Module {skip.number}? Take the skip test
          </Link>
        )}
      </div>
      <small className="muted">Things open step by step as you learn, like levels in a game.</small>
    </div>
  );
}

/** A small "locked" tag for lists (lessons, tracks, problems, bugs). */
export function StepTag({ t }: { t: UnlockTarget }) {
  const { lock } = useUnlock();
  const why = lock(t);
  if (!why) return null;
  return (
    <span className="step-tag" title={why.text}>
      <Lock aria-hidden /> {shortReason(why.text)}
    </span>
  );
}
const shortReason = (text: string) => {
  const f = /mistakes? from Module (\d+)/i.exec(text);
  if (f) return `Fix Module ${f[1]} mistakes`;
  const m = /finish Module (\d+)/i.exec(text);
  if (m) return `After Module ${m[1]}`;
  return 'Finish previous lesson';
};

/** Remembers recent unlocks so the notification bell can list them. */
export const UNLOCK_LOG = () => `s2c-unlock-log:${activeUid()}`;
function logUnlock(labels: string[]) {
  try {
    const list = JSON.parse(localStorage.getItem(UNLOCK_LOG()) ?? '[]') as { at: number; labels: string[] }[];
    localStorage.setItem(UNLOCK_LOG(), JSON.stringify([{ at: Date.now(), labels }, ...list].slice(0, 10)));
    window.dispatchEvent(new Event('s2c-notify'));
  } catch {
    /* storage blocked */
  }
}

/**
 * Watches progress and celebrates when finishing a module opens new things.
 * The first time it runs it only remembers what is already open (no popup for old progress).
 */
export function UnlockWatcher() {
  const on = useStepOn();
  const { done, isDone } = useProgress();
  const [news, setNews] = useState<{ key: string; label: string; to: string }[] | null>(null);
  const key = `s2c-unlocked:${activeUid()}`;
  const open = useMemo(() => (on ? openItems(isDone) : []), [on, done]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!on) return;
    let known: string[] | null = null;
    try {
      const raw = localStorage.getItem(key);
      known = raw ? (JSON.parse(raw) as string[]) : null;
    } catch {
      known = null;
    }
    const now = open.map((x) => x.key);
    if (known) {
      const fresh = open.filter((x) => !known!.includes(x.key));
      if (fresh.length) {
        setNews(fresh);
        logUnlock(fresh.map((x) => x.label));
      }
    }
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(new Set([...(known ?? []), ...now]))));
    } catch {
      /* storage blocked: no popup next time either */
    }
  }, [open, on, key]);
  if (!news) return null;
  return (
    <div className="step-backdrop" role="dialog" aria-modal="true" aria-labelledby="unlock-title" onClick={() => setNews(null)}>
      <div className="unlock-modal anim-pop" onClick={(e) => e.stopPropagation()}>
        <Confetti count={18} />
        <button className="unlock-close" onClick={() => setNews(null)} aria-label="Close">
          <X />
        </button>
        <Robot mood="celebrate" size={84} />
        <h2 id="unlock-title">
          <Sparkles /> Unlocked!
        </h2>
        <p className="muted">You finished a module, so new things are open:</p>
        <ul className="unlock-list">
          {news.slice(0, 8).map((n) => (
            <li key={n.key}>
              <Link to={n.to} onClick={() => setNews(null)}>
                {n.label}
              </Link>
            </li>
          ))}
          {news.length > 8 && <li className="muted">…and {news.length - 8} more</li>}
        </ul>
        <button className="btn btn-primary" onClick={() => setNews(null)}>
          Let's go
        </button>
      </div>
    </div>
  );
}
