/**
 * Deeper Tamil slide content (see tanglish.ts and tanglishMore.ts): each adds one more narrated step to a slide.
 *   why        slide 1 "Edhukku venum?": why we need this, from daily life
 *   scene2 …   slide 2: a second real-life example (pictures + narration)
 *   tips       slide 5: extra tips after the key points
 *   wrong2 …   slide 6: a second common mistake
 *   exam       slide 8: what exams / interviews ask about it
 * Tanglish captions, Tamil script for the voice. Code between `back ticks` stays as typed.
 * Please have a Tamil-speaking teacher read new entries before they go live.
 */
import { DEEP_1 } from './tanglishDeep1';
import { DEEP_2 } from './tanglishDeep2';
import { DEEP_3 } from './tanglishDeep3';

export interface TamilDeep {
  why: string;
  whyTa: string;
  /** "emoji label", 3–4 pictures */
  scene2: string[];
  example2: string;
  example2Ta: string;
  /** 2–3 extra tips */
  tips: string[];
  tipsTa: string;
  wrong2: string[];
  right2: string[];
  mistake2: string;
  mistake2Ta: string;
  exam: string;
  examTa: string;
}

const IF_ELSE: TamilDeep = {
  why: 'Life la daily decisions edukkurom: mazhai vandhaa kudai, illana illa. Program um appadi dhaan: situation ah paarthu vera vera velai seyyanum. Adhukku dhaan `if-else`.',
  whyTa: 'வாழ்க்கைல நாம தினமும் முடிவு எடுக்கறோம். மழை வந்தா குடை எடுப்போம், இல்லன்னா எடுக்க மாட்டோம். ப்ரோக்ராமும் அப்படித்தான். சூழ்நிலையைப் பார்த்து வேற வேற வேலை செய்யணும். அதுக்குத்தான் இஃப் எல்ஸ்.',
  scene2: ['🌧️ Mazhai peiyudhaa?', '☂️ Kudai edu', '😎 Cooling glass podu'],
  example2: 'Veliya pogum bodhu: mazhai peidhaa (`if`) kudai edu, illa na (`else`) cooling glass podu. Rendum orey nerathula nadakkaadhu: onnu mattum dhaan.',
  example2Ta: 'வெளிய போகும்போது மழை பெஞ்சா குடை எடுப்போம். இல்லன்னா கூலிங் கிளாஸ் போடுவோம். ரெண்டும் ஒரே நேரத்துல நடக்காது. ஒண்ணு மட்டும்தான் நடக்கும். இஃப் எல்ஸும் அப்படித்தான்.',
  tips: ['Compare panna `==` (rendu equal sign) use pannunga. `=` value ah maathidum.', 'Oru line block ku kooda `{ }` pottaa safe: apram line add pannaalum thappu varaadhu.', 'Even ah odd ah check panna: `if (n % 2 == 0)` na even.'],
  tipsTa: 'சில டிப்ஸ். கம்பேர் பண்ண ரெண்டு ஈக்குவல் சைன் போடுங்க. ஒரு ஈக்குவல் சைன் வேல்யூவையே மாத்திடும். ஒரே ஒரு லைன் இருந்தாலும் கர்லி பிராக்கெட் போட்டா சேஃப். ஈவனா ஆடான்னு பார்க்க, என் மாடுலோ ரெண்டு ஜீரோன்னா ஈவன்.',
  wrong2: ['if (x = 5)', '    printf("Five");  // eppavum true!'],
  right2: ['if (x == 5)', '    printf("Five");  // x 5 na mattum'],
  mistake2: '`if (x = 5)` la `=` x ku 5 ah assign pannidum, adhanaala condition eppavum true. Compare panna `==` venum.',
  mistake2Ta: 'இஃப் உள்ள ஒரு ஈக்குவல் சைன் போட்டா, எக்ஸ்க்கு அஞ்சை அசைன் பண்ணிடும். அதனால கண்டிஷன் எப்பவும் ட்ரூ ஆகிடும். கம்பேர் பண்ண ரெண்டு ஈக்குவல் சைன் வேணும்.',
  exam: 'Exam la adikkadi: "Even ah odd ah nu check panra program ezhudhu", "Rendu number la edhu periyadhu?". Rendume `if-else` dhaan.',
  examTa: 'எக்ஸாம்ல அடிக்கடி கேப்பாங்க. ஒரு நம்பர் ஈவனா ஆடான்னு செக் பண்ற ப்ரோக்ராம் எழுது. ரெண்டு நம்பர்ல எது பெரிசுன்னு கண்டுபிடி. ரெண்டுமே இஃப் எல்ஸ்தான்.',
};

export const TAMIL_DEEP: Record<string, TamilDeep> = { ...DEEP_1, ...DEEP_2, ...DEEP_3, 'if-else': IF_ELSE };
