import { useEffect, useState } from 'react';

/**
 * Read-aloud with the device's built-in voices (free, works offline on most phones).
 * Picks the most natural English voice the device has: Indian English first, then
 * "Natural"/"Online"/"Google" voices (Edge, Chrome, Android), then any English voice.
 * Speaks sentence by sentence: some browsers stop long texts after ~15 seconds, and
 * it lets the page highlight the sentence being read.
 */

export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

function score(v: SpeechSynthesisVoice): number {
  const n = v.name.toLowerCase();
  const lang = v.lang.toLowerCase();
  if (!lang.startsWith('en')) return -1;
  let s = 10;
  if (lang === 'en-in') s += 30;
  else if (lang === 'en-gb' || lang === 'en-us') s += 8;
  if (/natural|neural|online/.test(n)) s += 50; // Edge / Windows natural voices
  if (/google/.test(n)) s += 25; // Chrome and Android voices
  if (/(neerja|prabhat|heera|ravi|rishi|veena)/.test(n)) s += 10; // Indian English voices
  if (/(compact|eloquence|espeak)/.test(n)) s -= 20; // robotic engines
  return s;
}

let chosen: SpeechSynthesisVoice | null = null;
export function bestVoice(): SpeechSynthesisVoice | null {
  if (!canSpeak()) return null;
  const all = window.speechSynthesis.getVoices();
  if (!all.length) return null;
  if (chosen && all.includes(chosen)) return chosen;
  chosen = [...all].sort((a, b) => score(b) - score(a))[0] ?? null;
  if (chosen && score(chosen) < 0) chosen = null;
  return chosen;
}

/** Voices load late on some browsers: re-render when they arrive. */
export function useVoiceReady(): boolean {
  const [ready, setReady] = useState(() => !!bestVoice());
  useEffect(() => {
    if (!canSpeak()) return;
    const on = () => setReady(!!bestVoice());
    on();
    window.speechSynthesis.addEventListener?.('voiceschanged', on);
    return () => window.speechSynthesis.removeEventListener?.('voiceschanged', on);
  }, []);
  return ready;
}

export const splitSentences = (text: string): string[] =>
  text
    .replace(/\s+/g, ' ')
    .trim()
    .split(/(?<=[.!?])\s+(?=[A-Z0-9"“(])/)
    .filter(Boolean);

let runId = 0;

/** Stop anything being read. */
export function stopSpeaking() {
  runId++;
  if (canSpeak()) window.speechSynthesis.cancel();
}

/**
 * Read text aloud. onSentence(i) fires as sentence i starts; onEnd when everything is read
 * (or when another speak/stop cut it short).
 */
export function speak(text: string, o: { onSentence?: (i: number) => void; onEnd?: () => void } = {}) {
  if (!canSpeak()) return;
  stopSpeaking();
  const id = runId;
  const parts = splitSentences(text);
  const voice = bestVoice();
  const natural = !!voice && /natural|neural|online|google/i.test(voice.name);
  const next = (i: number) => {
    if (id !== runId) return;
    if (i >= parts.length) return o.onEnd?.();
    const u = new SpeechSynthesisUtterance(parts[i]);
    if (voice) {
      u.voice = voice;
      u.lang = voice.lang;
    } else u.lang = 'en-IN';
    u.rate = natural ? 0.95 : 0.88; // a little slower for robotic voices: easier to follow
    u.pitch = 1;
    u.onstart = () => id === runId && o.onSentence?.(i);
    u.onend = () => next(i + 1);
    u.onerror = () => id === runId && o.onEnd?.();
    window.speechSynthesis.speak(u);
  };
  next(0);
}

/** One button state for "Listen / Stop" plus the sentence being read. */
export function useSpeaker() {
  const [speaking, setSpeaking] = useState(false);
  const [sentence, setSentence] = useState(-1);
  useEffect(() => () => stopSpeaking(), []); // stop when the page closes
  return {
    speaking,
    sentence,
    toggle: (text: string) => {
      if (speaking) {
        stopSpeaking();
        setSpeaking(false);
        setSentence(-1);
        return;
      }
      setSpeaking(true);
      speak(text, {
        onSentence: setSentence,
        onEnd: () => {
          setSpeaking(false);
          setSentence(-1);
        },
      });
    },
    stop: () => {
      stopSpeaking();
      setSpeaking(false);
      setSentence(-1);
    },
  };
}
