import { Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, ChevronDown, ChevronRight, ChevronUp, Code2, Gauge, Pause, Play, RotateCcw, Share2, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { Robot } from '@/components/learn/Robot';
import { useProgress } from '@/lib/progress';
import { saveProgramAs } from '@/lib/programStore';
import { canSpeak, speak, stopSpeaking } from '@/lib/voice';
import { shortAudioName, type ArrBox, type BugScene, type Scene, type Short, type Step, type VarBox, type WatchScene } from '@/data/shorts/types';
import type { ShortEntry } from '@/data/shorts';
import { ShortPic } from './pics';
import '@/styles/shorts.css';

// ---------------------------------------------------------------------------- text

/** {gold word} and `code` inside a line of text. */
export function M({ s }: { s: string }) {
  return (
    <>
      {s.split(/(`[^`]+`|\{[^}]+\})/g).map((p, i) =>
        p.startsWith('`') && p.endsWith('`') && p.length > 1 ? (
          <code key={i}>{p.slice(1, -1)}</code>
        ) : p.startsWith('{') && p.endsWith('}') ? (
          <span key={i} className="sh-k">
            {p.slice(1, -1)}
          </span>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}

const fmt = (x: number) => {
  const s = Math.max(0, Math.floor(x));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

// ---------------------------------------------------------------------------- voice files

type Timing = { ms: number; w: [number, number, string][] };
let manifestP: Promise<Record<string, string[]> | null> | null = null;
const loadManifest = () =>
  (manifestP ??= fetch('/audio/shorts/en/manifest.json')
    .then((r) => (r.ok ? (r.json() as Promise<Record<string, string[]>>) : null))
    .catch(() => null));
const timingCache = new Map<string, Promise<Timing | null>>();
const loadTiming = (url: string) => {
  let p = timingCache.get(url);
  if (!p) {
    p = fetch(url)
      .then((r) => (r.ok ? (r.json() as Promise<Timing>) : null))
      .catch(() => null);
    timingCache.set(url, p);
  }
  return p;
};

const VOICE_KEY = 's2c-shorts-voice';
const SPEEDS = [1, 1.25, 1.5];
const readKey = (k: string) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
const writeKey = (k: string, v: string) => {
  try {
    localStorage.setItem(k, v);
  } catch {
    /* storage blocked */
  }
};

// ---------------------------------------------------------------------------- watch scene: state at a moment

type State = Omit<Step, 'at'>;
function stateAt(steps: Step[], local: number): { st: State; idx: number } {
  const st: Record<string, unknown> = {};
  let idx = -1;
  steps.forEach((s, i) => {
    if (s.at > local) return;
    idx = i;
    for (const [k, v] of Object.entries(s)) if (k !== 'at' && v !== undefined) st[k] = v;
  });
  return { st: st as State, idx };
}

function Vars({ v }: { v: VarBox[] }) {
  return (
    <div className={`sh-vars ${v.length >= 4 ? 'many' : ''}`}>
      {v.map((b) => (
        <div key={b.n} className={`sh-var ${b.s ?? ''}`}>
          {b.t && <small className="sh-var-t">{b.t}</small>}
          <div className="sh-var-box" key={`${b.n}=${b.v}${b.lost ?? ''}`}>
            <b>
              {b.v}
              {b.lost && <span className="sh-lost">{b.lost}</span>}
            </b>
          </div>
          <small className="sh-var-n">{b.n}</small>
        </div>
      ))}
    </div>
  );
}

function Arr({ a }: { a: ArrBox }) {
  const ptrAt = (i: number) => Object.entries(a.ptr ?? {}).filter(([, x]) => x === i).map(([n]) => n);
  return (
    <div className="sh-arr">
      <small className="sh-arr-name">{a.name}</small>
      <div className="sh-arr-row">
        {a.v.map((x, i) => {
          const p = ptrAt(i);
          const cls = a.bad?.includes(i) ? 'bad' : a.hl?.includes(i) ? 'hot' : a.ok?.includes(i) ? 'good' : '';
          return (
            <div key={i} className="sh-cell-wrap">
              <span className="sh-ptr">{p.length ? `${p.join(',')}▾` : ''}</span>
              <span className={`sh-cell ${cls}`} key={`${i}:${x}`}>
                {x}
              </span>
              {!a.noIdx && <small className="sh-idx">{i}</small>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Grid({ g }: { g: NonNullable<State['grid']> }) {
  const has = (l: [number, number][] | undefined, r: number, c: number) => !!l?.some(([a, b]) => a === r && b === c);
  return (
    <div className="sh-arr">
      <small className="sh-arr-name">{g.name}</small>
      <div className="sh-grid" style={{ gridTemplateColumns: `22px repeat(${g.v[0]?.length ?? 1}, 30px)` }}>
        <span />
        {g.v[0]?.map((_, c) => (
          <small key={c} className="sh-idx">
            {c}
          </small>
        ))}
        {g.v.map((row, r) => (
          <Fragment key={r}>
            <small className="sh-idx">{r}</small>
            {row.map((x, c) => (
              <span key={`${c}:${x}`} className={`sh-cell ${has(g.hl, r, c) ? 'hot' : has(g.ok, r, c) ? 'good' : ''}`}>
                {x}
              </span>
            ))}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

function List({ l }: { l: NonNullable<State['list']> }) {
  const ptrAt = (i: number) => [...Object.entries(l.ptr ?? {}).filter(([, x]) => x === i).map(([n]) => n), ...(l.cur === i ? ['cur'] : [])];
  return (
    <div className="sh-list">
      {l.v.map((x, i) => {
        const p = ptrAt(i);
        const cls = l.hl?.includes(i) || l.cur === i ? 'hot' : l.ok?.includes(i) ? 'good' : '';
        return (
          <Fragment key={i}>
            <div className="sh-node-wrap">
              <span className="sh-ptr">{p.length ? `${p.join(',')}▾` : ''}</span>
              <span className={`sh-node ${cls}`} key={`${i}:${x}`}>
                <b>{x}</b>
                <i />
              </span>
            </div>
            <span className="sh-link" aria-hidden>
              →
            </span>
          </Fragment>
        );
      })}
      <span className="sh-null">{l.circular ? '↺ head' : 'NULL'}</span>
    </div>
  );
}

function Tree({ t }: { t: NonNullable<State['tree']> }) {
  const W = 280;
  const pos = (i: number) => {
    const level = Math.floor(Math.log2(i + 1));
    const first = 2 ** level - 1;
    const n = 2 ** level;
    return { x: ((i - first + 0.5) / n) * W, y: 18 + level * 40 };
  };
  const nodes = t.v.map((v, i) => ({ v, i })).filter((n) => n.v !== null && n.i < 15);
  // only as tall as the levels it has: a one-node tree must not take the room of a four-level one
  const deepest = Math.max(0, ...nodes.map((n) => n.i));
  const H = 36 + Math.floor(Math.log2(deepest + 1)) * 40;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="sh-tree" role="img" aria-label="Binary tree">
      {nodes.map(({ i }) => {
        if (i === 0) return null;
        const p = pos(Math.floor((i - 1) / 2));
        const c = pos(i);
        return <line key={`e${i}`} x1={p.x} y1={p.y} x2={c.x} y2={c.y} stroke="#2c3866" strokeWidth="2" />;
      })}
      {nodes.map(({ v, i }) => {
        const c = pos(i);
        const cls = t.cur === i || t.hl?.includes(i) ? 'hot' : t.ok?.includes(i) ? 'good' : '';
        return (
          <g key={`n${i}:${v}`} className={`sh-tnode ${cls}`}>
            <circle cx={c.x} cy={c.y} r="14" />
            <text x={c.x} y={c.y + 4} textAnchor="middle">
              {v}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function Stack({ s }: { s: NonNullable<State['stack']> }) {
  return (
    <div className="sh-stack">
      <small className="sh-arr-name">{s.title}</small>
      <div className="sh-stack-col">
        {[...s.v].reverse().map((x, j) => {
          const i = s.v.length - 1 - j;
          return (
            <span key={`${i}:${x}`} className={`sh-frame ${s.hl === i ? 'hot' : ''}`}>
              {x}
            </span>
          );
        })}
        {!s.v.length && <span className="sh-frame empty">empty</span>}
      </div>
    </div>
  );
}

function Buckets({ b }: { b: NonNullable<State['buckets']> }) {
  return (
    <div className="sh-buckets">
      {b.v.map((chain, i) => (
        <div key={i} className={`sh-bucket ${b.hl === i ? 'hot' : ''}`}>
          <small>{i}</small>
          <span className="sh-bucket-row">
            {chain.length ? (
              chain.map((x, j) => (
                <Fragment key={`${j}:${x}`}>
                  {j > 0 && <i>→</i>}
                  <b>{x}</b>
                </Fragment>
              ))
            ) : (
              <em>empty</em>
            )}
          </span>
        </div>
      ))}
    </div>
  );
}

function Editor({ code, lit, mark, out, fixed }: { code: string[]; lit?: number | null; mark?: Step['mark']; out?: string | null; fixed?: { ln: number; text: string } }) {
  return (
    <div className="sh-ed">
      <div className="sh-ed-bar">
        <i />
        <i />
        <i />
        <span>main.c</span>
      </div>
      <div className="sh-ed-code">
        {code.map((l, i) => {
          const n = i + 1;
          const text = fixed && fixed.ln === n ? fixed.text : l;
          const cls = fixed && fixed.ln === n ? 'good' : mark && mark.ln === n ? mark.s : lit === n ? 'lit' : '';
          return (
            <div key={i} className={`sh-ln ${cls}`}>
              <em>{n}</em>
              <span>{text || ' '}</span>
            </div>
          );
        })}
      </div>
      {out !== undefined && <pre className="sh-out">{out ? `> ${out}` : ' '}</pre>}
    </div>
  );
}

/** Runs before paint in the browser (and quietly on the server). */
const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Shrinks its pictures to fit the space above the code. A tall grid plus two arrays on a small
 * phone must never slide under the code window, so the whole picture is scaled down instead.
 */
function FitBox({ className, children }: { className: string; children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(1);
  useIsoLayoutEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const fit = () => {
      const h = i.offsetHeight;
      const w = i.scrollWidth;
      const next = Math.max(0.5, Math.min(1, h ? (o.clientHeight - 2) / h : 1, w ? o.clientWidth / w : 1));
      setK((old) => (Math.abs(old - next) > 0.01 ? next : old));
    };
    fit();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(fit);
    ro.observe(o);
    ro.observe(i);
    return () => ro.disconnect();
  }, []);
  return (
    <div className={className} ref={outer}>
      <div className="sh-fit" ref={inner} style={k < 1 ? { transform: `scale(${k.toFixed(3)})` } : undefined}>
        {children}
      </div>
    </div>
  );
}

/**
 * Which arrays of a watch scene share a line. Short arrays (like A and B in a merge) sit side by side
 * when all their cells fit on a phone; the choice is made once per scene from the widest each array
 * gets, so nothing jumps between steps. Matrix rows ("row" in the name) always stay stacked.
 */
function arrLines(steps: Step[]): Map<string, number> {
  const width = new Map<string, number>();
  for (const st of steps)
    for (const a of st.arr ?? []) {
      const cells = a.v.reduce((w, x) => w + Math.max(33, String(x).length * 8 + 14), 0);
      width.set(a.name, Math.max(width.get(a.name) ?? 0, cells, a.name.length * 7));
    }
  const line = new Map<string, number>();
  let n = 0;
  let used = 0;
  for (const [name, w] of width) {
    const alone = /\brow\b/i.test(name);
    if (line.size && (alone || used + 16 + w > 290 || used < 0)) {
      n++;
      used = 0;
    }
    line.set(name, n);
    used = alone ? -1 : used ? used + 16 + w : w;
  }
  return line;
}

function WatchView({ s, local }: { s: WatchScene; local: number }) {
  const { st } = stateAt(s.steps, local);
  const lines = useMemo(() => {
    const at = arrLines(s.steps);
    const out: string[][] = [];
    for (const [name, n] of at) (out[n] ??= []).push(name);
    return out;
  }, [s.steps]);
  const boxes = (
    <>
      {st.vars && st.vars.length > 0 && <Vars v={st.vars} />}
      {lines.map((names, i) => {
        const here = (st.arr ?? []).filter((a) => names.includes(a.name));
        return here.length ? (
          <div key={i} className="sh-arr-line">
            {here.map((a) => (
              <Arr key={a.name} a={a} />
            ))}
          </div>
        ) : null;
      })}
    </>
  );
  // a stack next to arrays or boxes sits at their right (it wraps below when there is no room), so tall scenes stay big on a phone
  const side = !!st.stack && (!!st.vars?.length || !!st.arr?.length);
  return (
    <div className="sh-watch">
      <p className="sh-h sm">
        <M s={s.head} />
      </p>
      <FitBox className="sh-vis">
        {side ? (
          <div className="sh-side">
            <div className="sh-side-main">{boxes}</div>
            <Stack s={st.stack!} />
          </div>
        ) : (
          boxes
        )}
        {st.grid && <Grid g={st.grid} />}
        {st.list && <List l={st.list} />}
        {st.tree && <Tree t={st.tree} />}
        {!side && st.stack && <Stack s={st.stack} />}
        {st.buckets && <Buckets b={st.buckets} />}
        {st.check && (
          <div className={`sh-check ${st.check[1] ? 'yes' : 'no'}`} key={st.check.join()}>
            <code>{st.check[0]}</code>
            <b>{st.check[1] ? '✓ TRUE' : '✗ FALSE'}</b>
          </div>
        )}
      </FitBox>
      <Editor code={s.code} lit={st.ln} mark={st.mark} out={st.out ?? ''} />
    </div>
  );
}

// ---------------------------------------------------------------------------- the other scenes

function BugView({ s, local, picked, onPick }: { s: BugScene; local: number; picked: number | null; onPick: (i: number) => void }) {
  const auto = s.d - 1.6;
  const done = picked === s.answer || local >= auto;
  const left = Math.max(0, Math.ceil(auto - local));
  return (
    <div className="sh-bug">
      <p className="sh-h">
        Bug <span className="sh-k">pidi!</span>
      </p>
      <Editor code={s.code} mark={local > 0.4 && !done ? { ln: s.bad, s: 'bad' } : null} fixed={done ? { ln: s.bad, text: s.options[s.answer] } : undefined} />
      <div className="sh-opts">
        {s.options.map((o, i) => (
          <button key={o} type="button" className={`sh-chip code ${done && i === s.answer ? 'ok' : picked === i && i !== s.answer ? 'no' : ''}`} onClick={() => !done && onPick(i)} disabled={done}>
            {o}
          </button>
        ))}
      </div>
      <div className="sh-bug-foot">
        <span className={`sh-ring sm ${done ? 'ok' : ''}`}>{done ? '✓' : left}</span>
        <span className="sh-bug-msg">
          {done ? (picked === s.answer ? <span className="sh-xp">Correct · +10 XP</span> : <span className="sh-k">Answer: line {s.bad}</span>) : picked !== null ? <span className="sh-no">Try again</span> : 'Tap the right fix'}
        </span>
      </div>
      {done && <p className="sh-why">{s.why}</p>}
    </div>
  );
}

function SceneView({ s, local, picked, onPick, guess, onGuess, finish }: { s: Scene; local: number; picked: number | null; onPick: (i: number) => void; guess: number | null; onGuess: (i: number) => void; finish: ReactNode }) {
  switch (s.kind) {
    case 'hook': {
      const reveal = Math.min(4, s.d - 2);
      const shown = local >= reveal;
      const count = local < 1 ? 3 : local < reveal ? Math.max(1, 3 - Math.floor(((local - 1) / (reveal - 1)) * 3)) : null;
      return (
        <div className="sh-hook">
          <p className="sh-h lg">
            <M s={s.q} />
          </p>
          {s.code && <Editor code={s.code} />}
          <div className="sh-opts">
            {s.options.map((o, i) => (
              <button key={o} type="button" className={`sh-chip ${shown ? (i === s.answer ? 'ok' : 'no') : guess === i ? 'pk' : ''}`} onClick={() => onGuess(i)}>
                {o}
              </button>
            ))}
          </div>
          <span className={`sh-ring ${shown ? 'ok' : ''}`}>{shown ? '✓' : count}</span>
          <small className="sh-hint">{shown ? (guess === null ? 'Watch why 👇' : guess === s.answer ? 'You guessed right!' : 'Not quite: watch why') : 'Tap your guess'}</small>
        </div>
      );
    }
    case 'story':
      return (
        <div className="sh-story">
          <p className="sh-h">
            <M s={s.head} />
          </p>
          <div className="sh-pics">
            <ShortPic name={s.pic} />
            {s.pic2 && (
              <>
                <span className="sh-arrow">→</span>
                <ShortPic name={s.pic2} size={64} />
              </>
            )}
          </div>
          {s.cards.map(([a, b], i) => (
            <div key={a} className={`sh-card ${local >= 1.2 + i * 1.4 ? 'on' : ''}`}>
              <span>{a}</span>
              <b>{b}</b>
            </div>
          ))}
        </div>
      );
    case 'memory': {
      const gap = (s.d * 0.65) / Math.max(1, s.rows.length);
      return (
        <div className="sh-mem">
          <p className="sh-h">
            <M s={s.head} />
          </p>
          {s.rows.map((r, i) => (
            <div key={r.label} className={`sh-row ${local >= 0.8 + i * gap ? 'on' : ''}`}>
              <code>{r.label}</code>
              <span className="sh-cells">
                {Array.from({ length: r.cells }, (_, c) => (
                  <i key={c} style={{ transitionDelay: `${c * 0.12}s` }}>
                    {r.vals?.[c] ?? ''}
                  </i>
                ))}
              </span>
              <small>{r.note}</small>
            </div>
          ))}
          {s.foot && <p className="sh-foot">{s.foot}</p>}
        </div>
      );
    }
    case 'watch':
      return <WatchView s={s} local={local} />;
    case 'rule':
      return (
        <div className="sh-rule">
          <p className="sh-h">
            <M s={s.head} />
          </p>
          {s.lines.map(([a, b], i) => (
            <p key={a} className={`sh-rl ${local >= 0.4 + i * 1.1 ? 'on' : ''}`}>
              <b>
                <M s={a} />
              </b>
              <span>
                <M s={b} />
              </span>
            </p>
          ))}
        </div>
      );
    case 'bug':
      return <BugView s={s} local={local} picked={picked} onPick={onPick} />;
    default:
      return <>{finish}</>;
  }
}

// ---------------------------------------------------------------------------- the feed around the player

const noop = () => undefined;
const SWIPED_KEY = 's2c-shorts-swiped';
const NO_FOCUS = { inert: '' } as object; // the peeking shorts are pictures only: no tab stops inside them

/** The bottom line of the screen, like a real short: the channel, the title, and which part is playing. */
function ScreenFoot({ entry, part, parts }: { entry: ShortEntry; part: number; parts: number }) {
  return (
    <div className="sh-ft">
      <span className="sh-by">
        <i className="sh-logo" aria-hidden>
          &gt;_
        </i>
        <b>Step2Code</b>
        <em>{entry.title}</em>
      </span>
      <span className="sh-part">
        {part} / {parts}
      </span>
    </div>
  );
}

/** The first frame of the short above or below. It slides in while the finger drags, like a shorts feed. */
function Cover({ entry, short, where }: { entry: ShortEntry; short?: Short | null; where: 'above' | 'below' }) {
  const first = short?.scenes[0];
  const total = short ? short.scenes.reduce((a, s) => a + s.d, 0) : 70;
  const segs = short?.scenes ?? Array.from({ length: 8 }, () => ({ d: 1 }));
  return (
    <div className={`sh-phone sh-cover ${where}`} aria-hidden {...NO_FOCUS}>
      <div className="sh-seg">
        {segs.map((s, i) => (
          <span key={i} style={{ flex: s.d }}>
            <i style={{ width: 0 }} />
          </span>
        ))}
      </div>
      <div className="sh-hd">
        <span>
          M{entry.moduleNumber} · {entry.moduleTitle.toUpperCase()}
        </span>
        <span>0:00 / {fmt(total)}</span>
      </div>
      <div className="sh-sub">
        {(first?.say ?? entry.title).split(/\s+/).map((w, i) => (
          <Fragment key={i}>
            <b>{w}</b>{' '}
          </Fragment>
        ))}
      </div>
      <div className="sh-stage">
        {first ? (
          <SceneView s={first} local={0} picked={null} onPick={noop} guess={null} onGuess={noop} finish={null} />
        ) : (
          <div className="sh-cover-wait">
            <b>{entry.title}</b>
            <small>70 seconds</small>
          </div>
        )}
      </div>
      <div className="sh-cap" />
      <ScreenFoot entry={entry} part={1} parts={segs.length} />
    </div>
  );
}

/** The phone's own top line on the big-screen frame: the clock, the camera pill and the battery. */
function StatusBar() {
  const now = new Date();
  return (
    <div className="sh-status" aria-hidden>
      <span>{`${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`}</span>
      <i className="sh-island" />
      <span className="sh-sig">
        <i />
        <i />
        <i />
        <b />
      </span>
    </div>
  );
}

// ---------------------------------------------------------------------------- the player

export interface ShortPlayerProps {
  entry: ShortEntry;
  short: Short;
  next?: ShortEntry | null;
  prev?: ShortEntry | null;
  /** the next / previous short's data, when loaded: their first frame peeks in during a swipe */
  nextShort?: Short | null;
  prevShort?: Short | null;
  onNext?: () => void;
  onPrev?: () => void;
  /** start playing at once (true when the student came from the previous short) */
  autoStart?: boolean;
  /** inside the student area (else the public page: links go to sign up) */
  inApp?: boolean;
  /** the page line ("All shorts", "Short 7 of 114"): on a laptop it sits beside the phone, not above it */
  head?: ReactNode;
}

export function ShortPlayer({ entry, short, next, prev, nextShort, prevShort, onNext, onPrev, autoStart = false, inApp = true, head }: ShortPlayerProps) {
  const scenes = short.scenes;
  const starts = useMemo(() => scenes.reduce<number[]>((a, _s, i) => (a.push(i ? a[i - 1] + scenes[i - 1].d : 0), a), []), [scenes]);
  const total = starts[starts.length - 1] + scenes[scenes.length - 1].d;
  const [k, setK] = useState(0);
  const [local, setLocal] = useState(0);
  const [playing, setPlaying] = useState(autoStart);
  const [speed, setSpeed] = useState(1);
  const [voiceOn, setVoiceOn] = useState(() => readKey(VOICE_KEY) !== '0');
  const [files, setFiles] = useState<string[] | null>(null);
  const [timing, setTiming] = useState<Timing | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [guess, setGuess] = useState<number | null>(null);
  const [toast, setToast] = useState('');
  const audio = useRef<HTMLAudioElement | null>(null);
  const talking = useRef(false); // device voice still reading this scene
  const playToken = useRef(0); // which audio start is the latest
  const localRef = useRef(0);
  const { award } = useProgress();
  const navigate = useNavigate();
  const scene = scenes[k];

  useEffect(() => {
    void loadManifest().then((m) => setFiles(m?.[short.slug] ?? null));
  }, [short.slug]);

  const clipUrl = useCallback(
    (i: number) => {
      const name = shortAudioName(scenes[i].say);
      return files?.[i] === name ? `/audio/shorts/en/${short.slug}/${name}` : null;
    },
    [files, scenes, short.slug],
  );

  const stopVoice = useCallback(() => {
    talking.current = false;
    stopSpeaking();
    if (audio.current) {
      audio.current.onended = null;
      audio.current.pause();
    }
  }, []);

  // a new scene: reset its clock, start its voice
  useEffect(() => {
    localRef.current = 0;
    setLocal(0);
    setPicked(null);
    setTiming(null);
    stopVoice();
    const url = clipUrl(k);
    if (url) void loadTiming(`${url}.json`).then((t) => setTiming(t));
  }, [k, clipUrl, stopVoice]);

  // play / pause the voice with the player
  useEffect(() => {
    if (!playing || !voiceOn) {
      stopVoice();
      return;
    }
    const url = clipUrl(k);
    if (url) {
      const a = (audio.current ??= new Audio());
      const src = `${url}.mp3`;
      if (!a.src.endsWith(src)) a.src = src;
      else if (a.ended && localRef.current >= 0.05) return () => stopVoice(); // this part was already read out
      if (localRef.current < 0.05) a.currentTime = 0;
      a.playbackRate = speed;
      talking.current = true;
      a.onended = () => (talking.current = false);
      const token = ++playToken.current;
      a.play().catch((err: unknown) => {
        // a newer scene or a pause cut this start short: not a problem
        if (token !== playToken.current || (err as { name?: string })?.name === 'AbortError') return;
        // the browser blocked sound until the student taps: wait for the tap
        talking.current = false;
        setPlaying(false);
      });
    } else if (canSpeak() && localRef.current < 0.3) {
      talking.current = true;
      speak(scene.say, { onEnd: () => (talking.current = false) });
    }
    return () => stopVoice();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, voiceOn, k, files]);

  useEffect(() => {
    if (audio.current) audio.current.playbackRate = speed;
  }, [speed]);
  useEffect(() => () => stopVoice(), [stopVoice]);

  // the clock
  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      const dt = ((now - last) / 1000) * speed;
      last = now;
      const a = audio.current;
      const fromAudio = talking.current && a && !a.paused && a.src;
      let t = fromAudio ? a.currentTime : localRef.current + dt;
      if (t >= scene.d) {
        if (talking.current) t = scene.d - 0.01; // the voice is still speaking: hold the last frame
        else if (k < scenes.length - 1) {
          setK(k + 1);
          return;
        } else {
          t = scene.d;
          setPlaying(false);
        }
      }
      localRef.current = t;
      setLocal(t);
    }, 80);
    return () => window.clearInterval(id);
  }, [playing, speed, k, scene.d, scenes.length]);

  // XP once the student reaches the end
  useEffect(() => {
    if (scene.kind === 'finish') award(`short-${short.slug}`, 5, `Short: ${short.title}`);
  }, [scene.kind, award, short.slug, short.title]);

  const goScene = useCallback((i: number) => {
    const j = Math.max(0, Math.min(scenes.length - 1, i));
    setK((cur) => {
      if (cur === j) {
        localRef.current = 0;
        setLocal(0);
        if (audio.current) audio.current.currentTime = 0;
      }
      return j;
    });
  }, [scenes.length]);
  const restart = () => {
    goScene(0);
    setPlaying(true);
  };
  const toggle = () => {
    if (k === scenes.length - 1 && local >= scene.d - 0.05) return restart();
    setPlaying((p) => !p);
  };
  const toggleVoice = () => {
    setVoiceOn((v) => {
      writeKey(VOICE_KEY, v ? '0' : '1');
      return !v;
    });
  };

  const [bugOk, setBugOk] = useState(false);
  const pick = (i: number) => {
    setPicked(i);
    if (scene.kind === 'bug' && i === scene.answer) {
      setBugOk(true);
      award(`short-bug-${short.slug}`, 10, `Bug fixed: ${short.title}`);
    }
  };

  const codeIt = () => {
    if (!inApp) return navigate('/register/student');
    const r = saveProgramAs(`Short: ${short.title}`.slice(0, 40), short.play.code, short.play.input ?? '', `short:${short.slug}`);
    if (!r) {
      setToast('You have 40 saved programs. Delete one in My programs first.');
      return;
    }
    navigate('/app/playground');
  };

  // ---- the swipe feed: the screen follows the finger, the next / previous short peeks in, then snaps over
  const screenRef = useRef<HTMLDivElement>(null);
  const [dy, setDy] = useState(0); // how far the screen is pulled, in px (negative = up, towards the next short)
  const [snap, setSnap] = useState(false); // animate to the target (off while the finger is down)
  const [flash, setFlash] = useState<{ play: boolean; n: number } | null>(null);
  const [hint, setHint] = useState(false);
  const [note, setNote] = useState('');
  const busy = useRef(false);
  const moved = useRef(false);
  const gesture = useRef<{ x: number; y: number; t: number; id: number; on: boolean } | null>(null);

  /** Go to the next (1) or previous (-1) short with the slide; at the first / last short just nudge and come back. */
  const commit = (dir: 1 | -1) => {
    if (busy.current) return;
    setSnap(true);
    const target = dir === 1 ? next : prev;
    if (!target) {
      setDy(dir === 1 ? -36 : 36);
      window.setTimeout(() => setDy(0), 170);
      if (dir === 1) setNote('That was the last short. Well done!');
      return;
    }
    busy.current = true;
    setPlaying(false);
    setHint(false);
    writeKey(SWIPED_KEY, '1');
    setDy(-dir * (screenRef.current?.clientHeight ?? 640));
    const still = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => (dir === 1 ? onNext : onPrev)?.(), still ? 0 : 330);
  };
  const commitRef = useRef(commit);
  commitRef.current = commit;

  const onPointerDown = (e: React.PointerEvent) => {
    if (busy.current || (e.pointerType === 'mouse' && e.button !== 0)) return;
    gesture.current = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId, on: false };
    moved.current = false;
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    const ddy = e.clientY - g.y;
    const ddx = e.clientX - g.x;
    if (!g.on) {
      if (Math.abs(ddx) > 16 && Math.abs(ddx) > Math.abs(ddy)) gesture.current = null; // a sideways move is not a swipe
      if (Math.abs(ddy) < 10 || Math.abs(ddx) > Math.abs(ddy)) return;
      g.on = true;
      moved.current = true;
      setSnap(false);
      try {
        e.currentTarget.setPointerCapture(e.pointerId); // keep getting the moves even outside the phone
      } catch {
        /* some browsers refuse: the drag still works inside the phone */
      }
    }
    const end = (ddy < 0 && !next) || (ddy > 0 && !prev);
    setDy(end ? ddy * 0.22 : ddy); // at the first / last short it only stretches a little
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const g = gesture.current;
    gesture.current = null;
    if (!g || !g.on) return;
    const ddy = e.clientY - g.y;
    const speed = ddy / Math.max(1, performance.now() - g.t); // px per ms
    const h = screenRef.current?.clientHeight ?? 640;
    if (ddy < -h * 0.2 || (speed < -0.45 && ddy < -30)) commit(1);
    else if (ddy > h * 0.2 || (speed > 0.45 && ddy > 30)) commit(-1);
    else {
      setSnap(true);
      setDy(0);
    }
  };
  const onPointerCancel = () => {
    gesture.current = null;
    setSnap(true);
    setDy(0);
  };
  // a drag must not also press the button it started on
  const onClickCapture = (e: React.MouseEvent) => {
    if (!moved.current) return;
    moved.current = false;
    e.stopPropagation();
    e.preventDefault();
  };
  // a tap on the picture (not on a button) plays / pauses, like a real short
  const onTap = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button, a, input, textarea, select, label')) return;
    const willPlay = !playing || (k === scenes.length - 1 && local >= scene.d - 0.05);
    toggle();
    setFlash({ play: willPlay, n: Date.now() });
  };

  // mouse wheel / trackpad over the phone: one short per flick
  const deviceRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = deviceRef.current;
    if (!el) return;
    let sum = 0;
    let last = 0;
    let lockUntil = 0;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      e.preventDefault();
      const now = performance.now();
      if (now < lockUntil) return;
      if (now - last > 250) sum = 0;
      last = now;
      sum += e.deltaY;
      if (Math.abs(sum) > 80) {
        lockUntil = now + 900; // a trackpad keeps sending wheel events after one flick
        const dir = sum > 0 ? 1 : -1;
        sum = 0;
        commitRef.current(dir);
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  // first time on a touch screen: show "swipe up" once
  useEffect(() => {
    if (!next || readKey(SWIPED_KEY) || !window.matchMedia?.('(pointer: coarse)').matches) return;
    const on = window.setTimeout(() => setHint(true), 2600);
    const off = window.setTimeout(() => setHint(false), 9000);
    return () => {
      window.clearTimeout(on);
      window.clearTimeout(off);
    };
  }, [next]);

  useEffect(() => {
    if (!flash) return;
    const t = window.setTimeout(() => setFlash(null), 650);
    return () => window.clearTimeout(t);
  }, [flash]);
  useEffect(() => {
    if (!note) return;
    const t = window.setTimeout(() => setNote(''), 2600);
    return () => window.clearTimeout(t);
  }, [note]);

  const share = async () => {
    const url = `${window.location.origin}/shorts/${short.slug}`;
    const nav = navigator as Navigator & { share?: (d: { title: string; text: string; url: string }) => Promise<void> };
    if (nav.share) {
      try {
        await nav.share({ title: `${short.title} in 70 seconds`, text: `Learn ${short.title} in C in 70 seconds`, url });
      } catch {
        /* closed the share sheet */
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setNote('Link copied');
    } catch {
      setNote(url);
    }
  };

  // keyboard: space play/pause · ← → scenes · ↑ ↓ shorts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)) return;
      if (e.key === ' ') {
        e.preventDefault();
        toggle();
      } else if (e.key === 'ArrowRight') goScene(k + 1);
      else if (e.key === 'ArrowLeft') goScene(local < 1.5 ? k - 1 : k);
      else if (e.key === 'ArrowDown' && onNext) {
        e.preventDefault();
        commit(1);
      } else if (e.key === 'ArrowUp' && onPrev) {
        e.preventDefault();
        commit(-1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(''), 3000);
    return () => window.clearTimeout(t);
  }, [toast]);

  // subtitles: the word being spoken glows
  const words = scene.say.split(/\s+/).filter(Boolean);
  let spoken: number;
  if (timing && timing.w.length) {
    const ms = local * 1000;
    spoken = timing.w.filter((w) => w[0] <= ms).length;
  } else spoken = Math.min(words.length, Math.ceil((local / (scene.d * 0.85)) * words.length));
  const capNow = [...(scene.cap ?? [])].reverse().find(([at]) => local >= at)?.[1];
  const t = starts[k] + Math.min(local, scene.d);

  const finish = (
    <div className="sh-finish">
      <Robot mood="celebrate" size={92} />
      <p className="sh-h">
        You learned <span className="sh-k">{short.title}</span>
      </p>
      <span className="sh-xp">{bugOk ? '+15 XP · bug fixed' : '+5 XP'}</span>
      <button type="button" className="sh-btn gold" onClick={codeIt}>
        <Code2 aria-hidden /> Code it yourself
      </button>
      <Link className="sh-btn" to={inApp ? `/app/learn/${entry.lesson}` : `/learn/${entry.lesson}`}>
        Full lesson <ChevronRight aria-hidden />
      </Link>
      {next && (
        <button type="button" className="sh-next" onClick={() => commit(1)}>
          <ChevronUp aria-hidden /> Next short · {next.title}
        </button>
      )}
    </div>
  );

  const lessonUrl = inApp ? `/app/learn/${entry.lesson}` : `/learn/${entry.lesson}`;
  return (
    <div className="sh-wrap">
      <div className="sh-stagebox">
        {head && <div className="sh-head">{head}</div>}
        <div className="sh-device" ref={deviceRef}>
          <span className="sh-keys" aria-hidden />
          <div
            className="sh-screen"
            ref={screenRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerCancel}
            onClickCapture={onClickCapture}
          >
            <StatusBar />
            <div className={`sh-track ${snap ? 'snap' : ''}`} style={{ transform: dy ? `translate3d(0, ${dy}px, 0)` : undefined }}>
              {prev && <Cover entry={prev} short={prevShort} where="above" />}
              <div className="sh-phone sh-now" onClick={onTap}>
                <div className="sh-seg" aria-hidden>
                  {scenes.map((s, i) => (
                    <span key={i} style={{ flex: s.d }}>
                      <i style={{ width: `${i < k ? 100 : i > k ? 0 : Math.min(100, (local / s.d) * 100)}%` }} />
                    </span>
                  ))}
                </div>
                <div className="sh-hd">
                  <span>
                    M{entry.moduleNumber} · {entry.moduleTitle.toUpperCase()}
                  </span>
                  <span>
                    {fmt(t)} / {fmt(total)}
                  </span>
                </div>
                <div className="sh-sub" aria-live="off">
                  {words.map((w, i) => (
                    <Fragment key={i}>
                      <b className={i < spoken - 1 ? 'on' : i === spoken - 1 ? 'now' : ''}>{w}</b>{' '}
                    </Fragment>
                  ))}
                </div>
                <div className="sh-stage" key={k}>
                  <SceneView s={scene} local={local} picked={picked} onPick={pick} guess={guess} onGuess={setGuess} finish={finish} />
                </div>
                <div className="sh-cap">{capNow && <span className="sh-pill" key={capNow}>{capNow}</span>}</div>
                <ScreenFoot entry={entry} part={k + 1} parts={scenes.length} />
                {!playing && local < 0.05 && k === 0 && (
                  <button type="button" className="sh-big-play" onClick={() => setPlaying(true)} aria-label={`Play the short: ${short.title}`}>
                    <Play aria-hidden />
                    <b>{short.title}</b>
                    <small>70 seconds · tap to play</small>
                  </button>
                )}
                {toast && <div className="sh-toast">{toast}</div>}
                {note && <div className="sh-toast ok">{note}</div>}
              </div>
              {next && <Cover entry={next} short={nextShort} where="below" />}
            </div>
            {flash && (
              <span className="sh-flash" key={flash.n} aria-hidden>
                {flash.play ? <Play /> : <Pause />}
              </span>
            )}
            {hint && (
              <div className="sh-swipe-hint" aria-hidden>
                <ChevronUp />
                Swipe up for the next short
              </div>
            )}
          </div>
        </div>
        <div className="sh-rail" role="toolbar" aria-label="Move between shorts">
          <button type="button" className="sh-rail-nav" onClick={() => commit(-1)} disabled={!prev} aria-label={prev ? `Previous short: ${prev.title}` : 'This is the first short'} title={prev ? prev.title : 'First short'}>
            <ChevronUp />
          </button>
          <button type="button" className="sh-rail-nav" onClick={() => commit(1)} disabled={!next} aria-label={next ? `Next short: ${next.title}` : 'This is the last short'} title={next ? next.title : 'Last short'}>
            <ChevronDown />
          </button>
          <span className="sh-rail-gap" aria-hidden />
          <Link className="sh-act" to={lessonUrl} title="Open the full lesson">
            <span>
              <BookOpen aria-hidden />
            </span>
            <small>Lesson</small>
          </Link>
          <button type="button" className="sh-act" onClick={codeIt} title="Write this program yourself">
            <span>
              <Code2 aria-hidden />
            </span>
            <small>Code it</small>
          </button>
          <button type="button" className="sh-act" onClick={() => void share()} title="Share this short">
            <span>
              <Share2 aria-hidden />
            </span>
            <small>Share</small>
          </button>
        </div>

        <div className="sh-ctl" role="toolbar" aria-label="Short controls">
          <button type="button" className="icon-btn" onClick={restart} aria-label="Start again" title="Start again">
            <RotateCcw />
          </button>
          <button type="button" className="icon-btn" onClick={() => goScene(local < 1.5 ? k - 1 : k)} aria-label="Previous part" title="Previous part">
            <SkipBack />
          </button>
          <button type="button" className="btn btn-primary sh-play" onClick={toggle}>
            {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
            {playing ? 'Pause' : k === scenes.length - 1 && local >= scene.d - 0.05 ? 'Replay' : 'Play'}
          </button>
          <button type="button" className="icon-btn" onClick={() => goScene(k + 1)} aria-label="Next part" title="Next part">
            <SkipForward />
          </button>
          <button type="button" className="icon-btn sh-speed" onClick={() => setSpeed((s) => SPEEDS[(SPEEDS.indexOf(s) + 1) % SPEEDS.length])} aria-label={`Speed ${speed} times`} title="Speed">
            <Gauge aria-hidden />
            <small>{speed}×</small>
          </button>
          <button type="button" className={`icon-btn ${voiceOn ? '' : 'off'}`} onClick={toggleVoice} aria-pressed={voiceOn} aria-label={voiceOn ? 'Turn voice off' : 'Turn voice on'} title={voiceOn ? 'Voice on' : 'Voice off'}>
            {voiceOn ? <Volume2 /> : <VolumeX />}
          </button>
        </div>
        <div className="sh-nav">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => commit(-1)} disabled={!prev}>
            <ChevronUp aria-hidden />
            <span>
              <small>Previous</small>
              <b>{prev ? prev.title : 'First short'}</b>
            </span>
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => commit(1)} disabled={!next}>
            <ChevronDown aria-hidden />
            <span>
              <small>Up next</small>
              <b>{next ? next.title : 'Last short'}</b>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
