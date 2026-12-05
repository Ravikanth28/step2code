// The narration of a Tamil slide lesson, in order. Used by the player (src/components/learn/Tanglish.tsx)
// and by the voice script (scripts/tamil-voice.mjs), so both agree on which recording belongs to which step.
// No React here: the script loads this file in Node.
import { TANGLISH, type Tanglish } from '@/data/tanglish';
import { TAMIL_DEEP, type TamilDeep } from '@/data/tanglishDeep';
import { TAMIL_MORE, type TamilMore } from '@/data/tanglishMore';

export type TamilLesson = Tanglish & TamilMore & Partial<TamilDeep>;

export function tamilLesson(slug: string): TamilLesson | null {
  const a = TANGLISH[slug];
  const b = TAMIL_MORE[slug];
  return a && b ? { ...a, ...b, ...TAMIL_DEEP[slug] } : null;
}
export const TAMIL_SLUGS = Object.keys(TANGLISH).filter((s) => TAMIL_MORE[s]);

/** The voice the recordings are made with (female, Tamil, India). */
export const TAMIL_VOICE = 'ta-IN-PallaviNeural';

export const SLIDES = ['Idhu enna?', 'Real life example', 'Eppadi work aagudhu?', 'Code la paarpom', 'Mukkiyamaana points', 'Thappu vs Sari', 'Test pannunga', 'Nyabagam vachukko'] as const;

/** One narrated moment: which slide, which code step, the caption on screen, what is read aloud. */
export interface Beat {
  slide: number;
  step: number;
  /** 0 = the slide's main part, 1 = its deeper second part (why / 2nd example / tips / 2nd mistake / exam) */
  part: 0 | 1;
  caption: string;
  /** Tanglish, read by an English voice when there is no recording and no Tamil voice */
  say: string;
  /** Tamil script: what the recording says */
  ta: string;
  /** the player stops here until the student answers */
  wait?: boolean;
}

export function tamilBeats(t: TamilLesson): Beat[] {
  const b = (slide: number, caption: string, say: string, ta: string, part: 0 | 1 = 0, step = -1): Beat => ({ slide, step, part, caption, say, ta });
  const out: Beat[] = [b(0, t.idea, t.idea, t.ideaTa)];
  if (t.why && t.whyTa) out.push(b(0, t.why, t.why, t.whyTa, 1));
  out.push(b(1, t.example, t.example, t.exampleTa));
  if (t.scene2?.length && t.example2 && t.example2Ta) out.push(b(1, t.example2, t.example2, t.example2Ta, 1));
  out.push(b(2, 'Ulla enna nadakkudhu nu step by step paarpom 👆', t.how.join(' '), t.howTa));
  t.steps.forEach((s, i) => out.push(b(3, s.say, s.say, s.ta, 0, i)));
  out.push(b(4, 'Indha points ah nyabagam vachukkonga 👆', t.points.join(' '), t.pointsTa));
  if (t.tips?.length && t.tipsTa) out.push(b(4, 'Innum konjam useful tips 💡', t.tips.join(' '), t.tipsTa, 1));
  out.push(b(5, t.mistake, t.mistake, t.mistakeTa));
  if (t.wrong2?.length && t.right2?.length && t.mistake2 && t.mistake2Ta) out.push(b(5, t.mistake2, t.mistake2, t.mistake2Ta, 1));
  out.push({ ...b(6, t.quiz.q, t.quiz.q, t.quiz.qTa), wait: true });
  out.push(b(7, t.exam ? t.recap : 'Super! Ippo keela English lesson la animation um practice um try pannunga 👇', t.recap, t.recapTa));
  if (t.exam && t.examTa) out.push(b(7, 'Super! Ippo keela English lesson la animation um practice um try pannunga 👇', t.exam, t.examTa, 1));
  return out;
}

/** A short fingerprint of the text: a new recording is needed when the text changes. */
function fnv(s: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}
/** File name of the recording of a text: /audio/ta/<slug>/<name>. Depends only on the text, so adding
 *  or moving steps keeps the recordings that are still used. */
export const audioName = (ta: string) => `${fnv(`${TAMIL_VOICE}|${ta}`)}.mp3`;
