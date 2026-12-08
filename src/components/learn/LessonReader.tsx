import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Pause, Play, SkipBack, SkipForward, Volume2, X } from 'lucide-react';
import { canSpeak, speak, stopSpeaking, useVoiceReady } from '@/lib/voice';

/**
 * Read the lesson aloud in English (feature 4), with the device's own voice: free, and it works offline.
 * It reads the headings, paragraphs and list items of the lesson on screen, one block at a time,
 * lights up the block being read and keeps it in view. Code boxes, quizzes and buttons are skipped.
 */

// parts of a lesson that are not prose
const SKIP = 'pre, code, button, nav, svg, table, form, label, [aria-hidden="true"], .no-read, .paywall, .tamil-box, .tamil-toggle, .reader-bar, .quiz, .mcq, .trace-box, .cpg, .runner, .code-block, .sh-player, details:not([open]) > :not(summary)';

/** C symbols said as words, so the voice does not spell out punctuation. */
export function speakable(text: string): string {
  return text
    .replace(/%d/g, ' percent d ')
    .replace(/%f/g, ' percent f ')
    .replace(/%c/g, ' percent c ')
    .replace(/%s/g, ' percent s ')
    .replace(/\\n/g, ' backslash n ')
    .replace(/\\0/g, ' backslash zero ')
    .replace(/==/g, ' equals equals ')
    .replace(/!=/g, ' not equal to ')
    .replace(/<=/g, ' less than or equal to ')
    .replace(/>=/g, ' greater than or equal to ')
    .replace(/&&/g, ' and ')
    .replace(/\|\|/g, ' or ')
    .replace(/\+\+/g, ' plus plus ')
    .replace(/--(?=\w|\s|$)/g, ' minus minus ')
    .replace(/->/g, ' arrow ')
    .replace(/[{};#`]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function blocksOf(root: Element): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>('h1, h2, h3, h4, p, li, .lead')].filter((el) => {
    if (el.closest(SKIP)) return false;
    // a list item that holds paragraphs is read through them
    if (el.tagName === 'LI' && el.querySelector('p')) return false;
    // .lead is often a <p>: read it once
    if (el.classList.contains('lead') && el.tagName !== 'P' && el.querySelector('p')) return false;
    if (!el.offsetParent && getComputedStyle(el).position !== 'fixed') return false;
    return (el.innerText ?? '').trim().length > 2;
  });
}

export function ListenButton() {
  const voiceReady = useVoiceReady();
  const me = useRef<HTMLButtonElement>(null);
  const blocks = useRef<HTMLElement[]>([]);
  const [at, setAt] = useState(-1); // block being read, -1 = not reading
  const [paused, setPaused] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const mark = (i: number) => {
    blocks.current.forEach((b, k) => b.classList.toggle('read-now', k === i));
    const el = blocks.current[i];
    if (el) {
      const r = el.getBoundingClientRect();
      if (r.top < 80 || r.bottom > window.innerHeight - 90) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const readFrom = useCallback((i: number) => {
    const list = blocks.current;
    if (i < 0 || i >= list.length) {
      stopSpeaking();
      list.forEach((b) => b.classList.remove('read-now'));
      setAt(-1);
      setPaused(false);
      return;
    }
    setAt(i);
    setPaused(false);
    mark(i);
    speak(speakable(list[i].innerText), { onEnd: () => readFrom(i + 1) });
  }, []);

  const stop = useCallback(() => {
    stopSpeaking();
    blocks.current.forEach((b) => b.classList.remove('read-now'));
    setAt(-1);
    setPaused(false);
  }, []);

  // stop when the lesson changes or closes
  useEffect(() => () => stop(), [stop]);

  const start = () => {
    const root = me.current?.closest('article') ?? document.querySelector('article.lesson');
    if (!root) return;
    blocks.current = blocksOf(root);
    // begin at the first block on screen, so "Listen" reads what the student is looking at
    const first = blocks.current.findIndex((b) => b.getBoundingClientRect().bottom > 90);
    readFrom(Math.max(0, first));
  };

  const pause = () => {
    // speechSynthesis.pause() is unreliable on phones: stop, and start this block again on Play
    stopSpeaking();
    setPaused(true);
  };

  // prerendered pages have no voice on the server: show the button after the page wakes up
  if (!mounted || !canSpeak()) return null;
  const reading = at >= 0;
  return (
    <>
      <button ref={me} type="button" className={`listen-btn ${reading ? 'on' : ''}`} onClick={reading ? stop : start} aria-pressed={reading} title={voiceReady ? 'Read this lesson aloud in English' : 'Read aloud (your device voice)'}>
        <Volume2 aria-hidden /> {reading ? 'Stop' : 'Listen'}
      </button>
      {reading &&
        createPortal(
          <div className="reader-bar" role="region" aria-label="Reading the lesson aloud">
            <span className="reader-wave" aria-hidden>
              <i />
              <i />
              <i />
            </span>
            <span className="reader-text">
              <b>{paused ? 'Paused' : 'Reading aloud'}</b>
              <small>
                Part {at + 1} of {blocks.current.length}
              </small>
            </span>
            <button type="button" onClick={() => readFrom(at - 1)} disabled={at === 0} aria-label="Read the part before">
              <SkipBack />
            </button>
            <button type="button" className="main" onClick={() => (paused ? readFrom(at) : pause())} aria-label={paused ? 'Play' : 'Pause'}>
              {paused ? <Play /> : <Pause />}
            </button>
            <button type="button" onClick={() => readFrom(at + 1)} aria-label="Read the next part">
              <SkipForward />
            </button>
            <button type="button" onClick={stop} aria-label="Stop reading">
              <X />
            </button>
          </div>,
          document.body,
        )}
    </>
  );
}
