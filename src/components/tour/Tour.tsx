import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronLeft, ChevronRight, CircleHelp, X } from 'lucide-react';
import { Robot } from '@/components/learn/Robot';

/**
 * Guided tours: the screen goes dark, one part lights up, and Bit explains it in a bubble.
 * Each tour runs by itself the first time (per account, remembered in this browser);
 * the ? button in the top bar replays the tour of the page you are on.
 */

export interface TourStep {
  /** CSS selector or a function that finds the element; none = a bubble in the middle */
  target?: string | (() => Element | null);
  title: string;
  text: ReactNode;
  /** skip this step when its target is not on the page (e.g. a section only some lessons have) */
  optional?: boolean;
}
export interface TourDef {
  id: string;
  steps: TourStep[];
}

const find = (t: TourStep['target']): Element | null => {
  if (!t) return null;
  try {
    return typeof t === 'string' ? document.querySelector(t) : t();
  } catch {
    return null;
  }
};
/** visible on screen (a hidden mobile menu has no size) */
const shown = (el: Element | null) => {
  if (!el) return false;
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden';
};

function TourView({ def, onClose }: { def: TourDef; onClose: () => void }) {
  // drop optional steps whose target is missing (decided when the tour starts)
  const steps = useMemo(() => def.steps.filter((s) => !s.optional || shown(find(s.target))), [def]);
  const [i, setI] = useState(0);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const step = steps[i];

  // find the target, scroll it into view, keep its box up to date
  useLayoutEffect(() => {
    if (!step) return;
    let el = find(step.target);
    if (el && shown(el)) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    const measure = () => {
      el = find(step.target);
      setRect(el && shown(el) ? el.getBoundingClientRect() : null);
    };
    measure();
    const t = window.setInterval(measure, 250); // follows smooth scrolling and late layout
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', measure, true);
    return () => {
      window.clearInterval(t);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure, true);
    };
  }, [step]);

  // place the bubble next to the target (below if there is room, else above), inside the screen
  useLayoutEffect(() => {
    const b = bubble.current;
    if (!b) return;
    const bw = b.offsetWidth;
    const bh = b.offsetHeight;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (!rect || vw < 640) return setPos(null);
    const gap = 14;
    let top = rect.bottom + gap;
    if (top + bh > vh - 12) top = rect.top - gap - bh;
    if (top < 12) top = Math.min(vh - bh - 12, Math.max(12, rect.top + rect.height / 2 - bh / 2));
    let left = rect.left + rect.width / 2 - bw / 2;
    // a target in the left menu: put the bubble to its right
    if (rect.right < 300 && rect.width < 300) {
      left = rect.right + gap;
      top = Math.min(vh - bh - 12, Math.max(12, rect.top + rect.height / 2 - bh / 2));
    }
    left = Math.max(12, Math.min(vw - bw - 12, left));
    setPos({ top, left });
  }, [rect, i]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setI((x) => Math.min(steps.length - 1, x + 1));
      if (e.key === 'ArrowLeft') setI((x) => Math.max(0, x - 1));
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [steps.length, onClose]);

  if (!step) return null;
  const last = i === steps.length - 1;
  const pad = 6;
  return (
    <div className="tour" role="dialog" aria-modal="true" aria-labelledby="tour-title">
      {rect ? (
        <div className="tour-spot" style={{ top: rect.top - pad, left: rect.left - pad, width: rect.width + pad * 2, height: rect.height + pad * 2 }} />
      ) : (
        <div className="tour-dim" />
      )}
      <div ref={bubble} className={`tour-bubble ${pos ? '' : rect ? 'dock' : 'center'}`} style={pos ? { top: pos.top, left: pos.left } : undefined} key={i}>
        <div className="tour-head">
          <Robot mood={last ? 'celebrate' : i === 0 ? 'wave' : 'talk'} size={44} />
          <div>
            <small>
              Step {i + 1} of {steps.length}
            </small>
            <b id="tour-title">{step.title}</b>
          </div>
          <button className="tour-x" onClick={onClose} aria-label="Close the tour">
            <X />
          </button>
        </div>
        <div className="tour-text">{step.text}</div>
        <div className="tour-dots" aria-hidden>
          {steps.map((_, k) => (
            <i key={k} className={k === i ? 'on' : k < i ? 'seen' : ''} />
          ))}
        </div>
        <div className="tour-nav">
          <button className="btn btn-ghost btn-sm" onClick={onClose}>
            Skip tour
          </button>
          <div className="row" style={{ gap: 6 }}>
            {i > 0 && (
              <button className="btn btn-secondary btn-sm" onClick={() => setI(i - 1)}>
                <ChevronLeft /> Back
              </button>
            )}
            <button className="btn btn-primary btn-sm" onClick={() => (last ? onClose() : setI(i + 1))} autoFocus>
              {last ? 'Got it!' : 'Next'} {!last && <ChevronRight />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// the host: which tour belongs to this page, run it once, replay with ?
// ---------------------------------------------------------------------------

interface TourCtx {
  /** the tour for the page you are on (for the ? button) */
  current: TourDef | null;
  start: (def: TourDef) => void;
}
const Ctx = createContext<TourCtx>({ current: null, start: () => {} });
export const useTour = () => useContext(Ctx);

/**
 * pick(pathname) returns the tours for a page, in order: the first one not seen yet runs by itself.
 * storeKey keeps "seen" per account.
 */
export function TourHost({ storeKey, pick, children, ready = true, onSeen }: { storeKey: string; pick: (path: string) => TourDef[]; children: ReactNode; ready?: boolean; onSeen?: (ids: string[]) => void }) {
  const { pathname } = useLocation();
  const [running, setRunning] = useState<TourDef | null>(null);
  const tours = useMemo(() => pick(pathname), [pick, pathname]);
  const current = tours[tours.length - 1] ?? null;

  const seen = useCallback((): string[] => {
    try {
      return JSON.parse(localStorage.getItem(storeKey) ?? '[]') as string[];
    } catch {
      return [];
    }
  }, [storeKey]);
  const markSeen = useCallback(
    (id: string) => {
      try {
        const ids = Array.from(new Set([...seen(), id]));
        localStorage.setItem(storeKey, JSON.stringify(ids));
        onSeen?.(ids);
      } catch {
        /* storage blocked: the tour may show again next time */
      }
    },
    [storeKey, seen, onSeen],
  );

  // auto-start the first unseen tour of this page once its first target has appeared (lessons load lazily)
  useEffect(() => {
    if (running || !ready) return;
    const next = tours.find((t) => !seen().includes(t.id));
    if (!next) return;
    const first = next.steps.find((s) => !s.optional)?.target;
    let tries = 0;
    const t = window.setInterval(() => {
      tries++;
      // wait at least ~1.2 s so data-driven parts of the page (stats, tables) are there too
      if (tries >= 4 && (!first || find(first))) {
        window.clearInterval(t);
        if (!seen().includes(next.id)) setRunning(next);
      }
      // the page never showed its main part (e.g. a locked lesson): try again on the next visit
      if (tries > 20) window.clearInterval(t);
    }, 300);
    return () => window.clearInterval(t);
  }, [tours, running, seen, ready]);

  const close = useCallback(() => {
    if (running) markSeen(running.id);
    setRunning(null);
  }, [running, markSeen]);

  return (
    <Ctx.Provider value={{ current, start: setRunning }}>
      {children}
      {running && <TourView def={running} onClose={close} />}
    </Ctx.Provider>
  );
}

/** The ? button: replays this page's tour. */
export function HelpButton() {
  const { current, start } = useTour();
  if (!current) return null;
  return (
    <button className="icon-btn help-btn" onClick={() => start(current)} aria-label="How this page works" title="How this page works (tour)">
      <CircleHelp />
    </button>
  );
}

/** Finds a lesson section by its small heading (eyebrow), e.g. "Start here". */
export const sectionByEyebrow = (...words: string[]) => () =>
  Array.from(document.querySelectorAll('.lesson-section')).find((s) => {
    const o = s.querySelector('.overline')?.textContent?.toLowerCase() ?? '';
    return words.some((w) => o.includes(w.toLowerCase()));
  }) ?? null;
