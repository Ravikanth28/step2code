import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Gauge, Languages, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { audioName, SLIDES, tamilBeats, tamilLesson, TAMIL_SLUGS, type Beat, type TamilLesson } from '@/lib/tamilBeats';
import { canSpeak, speak as speakEnglish, stopSpeaking, useVoiceReady } from '@/lib/voice';

const KEY = 's2c-tamil';
const EVENT = 's2c-tamil';
const VOICE_KEY = 's2c-tamil-voice';
const SPEED_KEY = 's2c-tamil-speed';
const SPEEDS = [0.8, 1, 1.2];

const read = (k: string) => {
  try {
    return typeof window !== 'undefined' ? localStorage.getItem(k) : null;
  } catch {
    return null;
  }
};
const write = (k: string, v: string) => {
  try {
    localStorage.setItem(k, v);
  } catch {
    /* storage blocked */
  }
};

/** Is the Tamil help switched on? Remembered in this browser, so it stays on for the next lesson. */
export function useTamil(): [boolean, (on: boolean) => void] {
  const [on, setOn] = useState(() => read(KEY) === '1');
  useEffect(() => {
    const sync = () => setOn(read(KEY) === '1');
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);
  const set = (v: boolean) => {
    write(KEY, v ? '1' : '0');
    setOn(v);
    window.dispatchEvent(new Event(EVENT));
  };
  return [on, set];
}

export const hasTamil = (slug: string) => TAMIL_SLUGS.includes(slug);

/** `code` in back ticks → <code>code</code>; everything else is plain text. */
function Text({ s }: { s: string }) {
  return (
    <>
      {s.split('`').map((part, i) => (i % 2 ? <code key={i}>{part}</code> : <Fragment key={i}>{part}</Fragment>))}
    </>
  );
}
const plain = (s: string) => s.replace(/`/g, '');

/** The "தமிழ்" switch in the lesson header (only on lessons that have Tamil slides). */
export function TamilToggle({ slug }: { slug: string }) {
  const [on, set] = useTamil();
  if (!hasTamil(slug)) return null;
  return (
    <button className={`tamil-toggle ${on ? 'on' : ''}`} onClick={() => set(!on)} aria-pressed={on} title={on ? 'Hide the Tamil explanation' : 'Show this lesson explained in Tamil, with voice'}>
      <Languages aria-hidden />
      <span lang="ta">தமிழ்</span>
      <i className="tamil-switch" aria-hidden>
        <i />
      </i>
    </button>
  );
}

// ---------------------------------------------------------------- voice

/** The recordings made by scripts/tamil-voice.mjs (lesson → file names), loaded once. */
let manifestP: Promise<Record<string, string[]> | null> | null = null;
const loadManifest = () =>
  (manifestP ??= fetch('/audio/ta/manifest.json')
    .then((r) => (r.ok ? (r.json() as Promise<Record<string, string[]>>) : null))
    .catch(() => null));

/** The best Tamil voice on this device (used only when there is no recording). */
function tamilVoice(): SpeechSynthesisVoice | null {
  if (!canSpeak()) return null;
  const ta = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith('ta'));
  const rank = (v: SpeechSynthesisVoice) => (/natural|neural|online/i.test(v.name) ? 3 : /google/i.test(v.name) ? 2 : 1);
  return ta.sort((a, b) => rank(b) - rank(a))[0] ?? null;
}
let taRun = 0;
function speakTamil(text: string, voice: SpeechSynthesisVoice, rate: number, onEnd: () => void) {
  stopSpeaking();
  const id = ++taRun;
  const parts = text.split(/(?<=[.!?])\s+/).filter(Boolean);
  const next = (i: number) => {
    if (id !== taRun) return;
    if (i >= parts.length) return onEnd();
    const u = new SpeechSynthesisUtterance(parts[i]);
    u.voice = voice;
    u.lang = voice.lang;
    u.rate = 0.95 * rate;
    u.onend = () => next(i + 1);
    u.onerror = () => id === taRun && onEnd();
    window.speechSynthesis.speak(u);
  };
  next(0);
}

// ---------------------------------------------------------------- slides

function Stage({ t, beat, title, pick, onPick }: { t: TamilLesson; beat: Beat; title: string; pick: number | null; onPick: (i: number) => void }) {
  switch (beat.slide) {
    case 0:
      return (
        <div className="ts-what">
          <span className="ts-icon" aria-hidden>
            {t.icon}
            <i className="ts-ring" />
          </span>
          <div>
            <small>{title}</small>
            <h3>Idhu enna?</h3>
            <span className="ts-underline" aria-hidden />
            {beat.part === 1 && (
              <p className="ts-need">
                <b>🤔 Edhukku venum?</b>
              </p>
            )}
          </div>
        </div>
      );
    case 1: {
      const scene = beat.part === 1 && t.scene2?.length ? t.scene2 : t.scene;
      const n = scene.length;
      return (
        <div className="ts-ex" key={beat.part}>
          <small className="ts-ex-tag">{beat.part === 1 ? 'Example 2' : 'Example 1'}</small>
        <div className="ts-scene" aria-label="Real life example pictures">
          {scene.map((s, i) => {
            const [emoji, ...label] = s.split(' ');
            return (
              <Fragment key={s}>
                {i > 0 && (
                  <span className="ts-arrow" style={{ animationDelay: `${i * 0.8 - 0.3}s` }} aria-hidden>
                    <i />
                  </span>
                )}
                <span className="ts-pic" style={{ animationDelay: `${i * 0.8}s, ${n * 0.8 + 0.6 + i * 0.9}s`, animationDuration: `0.5s, ${n * 0.9}s` }}>
                  <b aria-hidden>{emoji}</b>
                  <small>{label.join(' ')}</small>
                </span>
              </Fragment>
            );
          })}
        </div>
        </div>
      );
    }
    case 2:
      return (
        <ol className="ts-how">
          {t.how.map((h, i) => (
            <li key={h} style={{ animationDelay: `${0.4 + i * 2.6}s` }}>
              <span className="ts-how-dot" style={{ animationDelay: `${0.4 + i * 2.6}s` }}>
                {i + 1}
              </span>
              <p>
                <Text s={h} />
              </p>
            </li>
          ))}
        </ol>
      );
    case 3: {
      const st = t.state[beat.step] ?? {};
      const lit = t.steps[beat.step]?.line ?? -1;
      const prev = t.state[beat.step - 1]?.mem ?? [];
      return (
        <div className="ts-run">
          <pre className="ts-code" aria-label="Code">
            {t.code.map((l, i) => (
              <span key={i} className={`ts-line ${i === lit ? 'lit' : ''}`}>
                <i>{i + 1}</i>
                {l || ' '}
              </span>
            ))}
          </pre>
          <div className="ts-side">
            {st.mem && st.mem.length > 0 && (
              <div className="ts-mem" aria-label="Memory">
                <small>Memory (RAM)</small>
                <div className="ts-boxes">
                  {st.mem.map(([name, value]) => {
                    const changed = prev.find(([n]) => n === name)?.[1] !== value;
                    return (
                      <span key={name + value} className={`ts-box ${changed ? 'new' : ''}`}>
                        <b>{value}</b>
                        <small>{name}</small>
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
            {st.check && (
              <div className={`ts-check ${st.check[1] ? 'yes' : 'no'}`} key={st.check[0] + beat.step}>
                <code>{st.check[0]}</code>
                <b>{st.check[1] ? '✓ TRUE (1)' : '✗ FALSE (0)'}</b>
              </div>
            )}
            <div className="ts-console" aria-label="Output">
              <small>Output</small>
              <pre>
                {st.out ?? ''}
                <i className="ts-cursor" aria-hidden />
              </pre>
            </div>
          </div>
        </div>
      );
    }
    case 4:
      if (beat.part === 1 && t.tips?.length)
        return (
          <ul className="ts-points ts-tips" key="tips">
            {t.tips.map((p, i) => (
              <li key={p} style={{ animationDelay: `${0.3 + i * 2.2}s` }}>
                <span aria-hidden>💡</span>
                <p>
                  <Text s={p} />
                </p>
              </li>
            ))}
          </ul>
        );
      return (
        <ul className="ts-points">
          {t.points.map((p, i) => (
            <li key={p} style={{ animationDelay: `${0.3 + i * 1.6}s` }}>
              <span aria-hidden>{i + 1}</span>
              <p>
                <Text s={p} />
              </p>
            </li>
          ))}
        </ul>
      );
    case 5: {
      const two = beat.part === 1 && t.wrong2?.length && t.right2?.length;
      return (
        <div className="ts-mis" key={beat.part}>
          <small className="ts-ex-tag">{two ? 'Mistake 2' : 'Mistake 1'}</small>
          <div className="ts-vs">
            <div className="ts-bad">
              <b>✗ Thappu</b>
              <pre>{(two ? t.wrong2! : t.wrong).join('\n')}</pre>
            </div>
            <div className="ts-good">
              <b>✓ Sari</b>
              <pre>{(two ? t.right2! : t.right).join('\n')}</pre>
            </div>
          </div>
        </div>
      );
    }
    case 6: {
      const q = t.quiz;
      return (
        <div className="ts-quiz">
          <b className="ts-quiz-q">🧠 {q.q}</b>
          <div className="ts-quiz-opts">
            {q.options.map((o, i) => (
              <button key={o} className={`ts-opt ${pick === null ? '' : i === q.answer ? 'right' : i === pick ? 'wrong' : 'dim'}`} onClick={() => pick === null && onPick(i)} disabled={pick !== null}>
                <span>{String.fromCharCode(65 + i)}</span> {o}
              </button>
            ))}
          </div>
          {pick !== null && (
            <p className={`ts-why ${pick === q.answer ? 'ok' : 'bad'}`}>
              <b>{pick === q.answer ? '🎉 Correct!' : '😅 Paravaa illa!'}</b> <Text s={q.why} />
            </p>
          )}
        </div>
      );
    }
    default:
      return (
        <div className="ts-recap">
          <span className="ts-burst" aria-hidden>
            {['⭐', '✨', '🎉', '⭐', '✨', '🎉'].map((e, i) => (
              <i key={i} style={{ ['--a' as string]: `${i * 60}deg` }}>
                {e}
              </i>
            ))}
          </span>
          <span className="ts-trophy" aria-hidden>
            🏆
          </span>
          <p>
            <Text s={t.recap} />
          </p>
          {beat.part === 1 && t.exam && (
            <div className="ts-exam">
              <b>📝 Exam / interview la ketpaanga</b>
              <span>
                <Text s={t.exam} />
              </span>
            </div>
          )}
        </div>
      );
  }
}

/** Tamil slide lesson under the lesson title while the switch is on: 8 slides, read aloud, with play/pause/step/reset. */
export function TamilBox({ slug, title }: { slug: string; title: string }) {
  const [on, set] = useTamil();
  const t = useMemo(() => tamilLesson(slug), [slug]);
  const beats = useMemo(() => (t ? tamilBeats(t) : []), [t]);
  const [b, setB] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [pick, setPick] = useState<number | null>(null);
  const [voiceOn, setVoiceOn] = useState(() => read(VOICE_KEY) !== '0');
  const [speed, setSpeed] = useState(() => Number(read(SPEED_KEY)) || 1);
  const [files, setFiles] = useState<string[] | null>(null);
  useVoiceReady(); // re-render when the device's voices arrive
  const taName = tamilVoice()?.name ?? '';
  const audio = useRef<HTMLAudioElement | null>(null);
  const run = useRef(0);

  useEffect(() => {
    if (!on) return;
    void loadManifest().then((m) => setFiles(m?.[slug] ?? null));
  }, [on, slug]);

  const recording = useCallback((i: number) => (files && beats[i] && files[i] === audioName(beats[i].ta) ? `/audio/ta/${slug}/${files[i]}` : null), [files, beats, slug]);

  const stopAll = useCallback(() => {
    taRun++;
    stopSpeaking();
    if (audio.current) {
      audio.current.onended = null;
      audio.current.onerror = null;
      audio.current.pause();
    }
  }, []);

  // the player: read the current beat, then move on (or wait for the quiz answer)
  useEffect(() => {
    if (!playing || !beats[b]) return;
    const id = ++run.current;
    const beat = beats[b];
    let timer = 0;
    let guard = 0;
    const done = () => {
      if (id !== run.current) return;
      window.clearTimeout(guard);
      timer = window.setTimeout(() => {
        if (id !== run.current) return;
        if (beat.wait) setPlaying(false);
        else if (b < beats.length - 1) setB(b + 1);
        else setPlaying(false);
      }, 800);
    };
    const words = beat.say.split(/\s+/).length;
    const src = recording(b);
    if (voiceOn && src) {
      const a = (audio.current ??= new Audio());
      a.src = src;
      a.playbackRate = speed;
      a.onended = done;
      // a file that will not load: keep the slides moving on a timer
      a.onerror = () => {
        window.clearTimeout(guard);
        guard = window.setTimeout(done, Math.max(3500, (words * 420) / speed));
      };
      a.play().catch(() => id === run.current && setPlaying(false));
      guard = window.setTimeout(done, 60000);
    } else if (voiceOn && canSpeak()) {
      const voice = tamilVoice();
      if (voice) speakTamil(beat.ta, voice, speed, done);
      else speakEnglish(plain(beat.say), { onEnd: done });
      guard = window.setTimeout(done, Math.max(9000, (words * 900) / speed));
    } else timer = window.setTimeout(done, Math.max(3500, (words * 420) / speed));
    return () => {
      run.current++;
      window.clearTimeout(timer);
      window.clearTimeout(guard);
      stopAll();
    };
  }, [playing, b, beats, voiceOn, taName, speed, recording, stopAll]);

  useEffect(() => () => stopAll(), [stopAll]);
  useEffect(() => {
    if (!on) setPlaying(false);
  }, [on]);
  // every visit to the quiz starts unanswered
  useEffect(() => {
    if (beats[b]?.slide !== 6) setPick(null);
  }, [b, beats]);

  const clamp = useCallback((i: number) => Math.max(0, Math.min(beats.length - 1, i)), [beats.length]);
  const go = useCallback((i: number) => setB(clamp(i)), [clamp]);
  const stepBy = useCallback((d: number) => setB((x) => clamp(x + d)), [clamp]);
  if (!t || !on) return null;
  const beat = beats[b];
  const firstOf = (slide: number) => beats.findIndex((x) => x.slide === slide);
  const atQuiz = beat.slide === 6;
  const last = b === beats.length - 1;
  const hasRec = !!recording(b);
  const toggleVoice = () => {
    const v = !voiceOn;
    setVoiceOn(v);
    write(VOICE_KEY, v ? '1' : '0');
  };
  const nextSpeed = () => {
    const s = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length] ?? 1;
    setSpeed(s);
    write(SPEED_KEY, String(s));
  };
  const playLabel = playing ? 'Pause' : b === 0 ? 'Play with voice' : last ? 'Play again' : 'Continue';
  const onPlay = () => {
    if (playing) return setPlaying(false);
    if (last) {
      setB(0);
      return setPlaying(true);
    }
    if (atQuiz && pick !== null) setB(b + 1);
    setPlaying(true);
  };

  return (
    <section className="ts" aria-label="Tamil explanation" lang="ta-Latn">
      <div className="ts-top">
        <span className="tamil-badge" lang="ta">
          தமிழ்
        </span>
        <b>
          {beat.slide + 1}/{SLIDES.length} · {SLIDES[beat.slide]}
        </b>
        {voiceOn && <span className={`ts-voice ${hasRec ? 'rec' : ''}`}>{hasRec ? '🎙️ Pallavi · Tamil' : taName ? '📱 Tamil voice' : '🔈 English voice'}</span>}
        <button className="link-btn" onClick={() => set(false)}>
          Hide
        </button>
      </div>
      <div className="ts-dots" role="tablist" aria-label="Slides">
        {SLIDES.map((s, i) => (
          <button key={s} role="tab" aria-selected={beat.slide === i} className={`ts-dot ${beat.slide === i ? 'on' : beat.slide > i ? 'done' : ''}`} onClick={() => go(firstOf(i))} title={s}>
            <span>{s}</span>
          </button>
        ))}
      </div>

      <div className="ts-stage" key={`${beat.slide}`}>
        <Stage t={t} beat={beat} title={title} pick={pick} onPick={setPick} />
      </div>

      {!atQuiz && (
        <p className="ts-caption" aria-live="polite" key={`c${b}`}>
          {playing && voiceOn && (
            <span className="ts-wave" aria-hidden>
              <i />
              <i />
              <i />
              <i />
            </span>
          )}
          <Text s={beat.caption} />
        </p>
      )}

      <div className="ts-progress" aria-hidden>
        <span style={{ width: `${((b + 1) / beats.length) * 100}%` }} />
      </div>

      <div className="ts-controls">
        <button className="icon-btn" onClick={() => (setPlaying(false), setB(0))} aria-label="Start again" title="Start again">
          <RotateCcw />
        </button>
        <button className="icon-btn" onClick={() => stepBy(-1)} disabled={b === 0} aria-label="Previous step" title="Previous step">
          <ChevronLeft />
        </button>
        <button className="btn btn-primary ts-play" onClick={onPlay}>
          {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
          {playLabel}
        </button>
        <button className="icon-btn" onClick={() => stepBy(1)} disabled={last} aria-label="Next step" title="Next step">
          <ChevronRight />
        </button>
        <button className="icon-btn ts-speed" onClick={nextSpeed} aria-label={`Voice speed ${speed} times`} title="Voice speed">
          <Gauge aria-hidden />
          <small>{speed}×</small>
        </button>
        <button className={`icon-btn ${voiceOn ? '' : 'off'}`} onClick={toggleVoice} aria-pressed={voiceOn} aria-label={voiceOn ? 'Turn voice off' : 'Turn voice on'} title={voiceOn ? 'Voice on' : 'Voice off'}>
          {voiceOn ? <Volume2 /> : <VolumeX />}
        </button>
      </div>
      {voiceOn && !hasRec && canSpeak() && !taName && <p className="ts-note">Tamil voice recording innum ready aagala, adhanaala indha device oda English voice padikkum.</p>}
    </section>
  );
}
