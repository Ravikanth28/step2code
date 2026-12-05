// The Step2Code certificate, drawn as one SVG (landscape A4). The same picture is shown on the page,
// saved as a PNG for WhatsApp / LinkedIn, and printed to PDF. Fonts are embedded (base64) by the caller,
// so the PNG looks the same as the page.
import qrcode from 'qrcode-generator';

export type CertData = {
  /** unique certificate ID, e.g. S2C-M03-7K4P92 */
  id: string;
  /** the student's full name */
  name: string;
  kind: 'module' | 'course';
  /** e.g. "Module 3 · Loops" or "C Programming: Basics to Trees" */
  subject: string;
  /** one line under the subject */
  detail: string;
  issuedAt: number;
  /** full address of the public verify page */
  verifyUrl: string;
  /** the demo account: a "SAMPLE" mark across the certificate */
  demo?: boolean;
};

export type CertFont = { family: string; weight: number; style: 'normal' | 'italic'; dataUrl: string };

export const CERT_W = 1123;
export const CERT_H = 794;

// who signs every certificate
export const SIGNER = { title: 'Founder, Step2Code' };

/** The founder's signature: a hand-drawn stroke (not typed text), drawn in a 220 × 64 box. */
const SIGNATURE = [
  // a looped entry stroke rising into a tall first letter
  'M2,44 C8,54 20,48 29,33 C37,19 44,5 51,3 C57,1 56,14 52,27 C49,37 46,46 50,52',
  // the quick middle, small and uneven like real handwriting
  'C53,56 57,43 61,37 C64,33 66,40 69,41 C73,34 78,30 82,34 C85,38 80,45 86,43 C91,39 93,32 97,33 C99,36 97,42 101,41 C106,35 107,28 110,29 C112,33 109,42 114,42 C119,39 121,33 126,31 C131,30 131,41 136,39',
  // one tall loop, then a rising flourish that curls back
  'C142,35 146,12 153,6 C157,3 157,18 154,30 C152,39 158,42 164,36 C169,31 171,38 176,38 C182,36 184,30 189,31 C193,34 190,41 197,39 C206,36 214,22 221,13 C225,8 219,4 214,11',
  // the long swoosh under it
  'M0,60 C44,50 124,51 196,47 C211,46 220,43 228,38',
  // the cross stroke through the first letter
  'M22,35 C40,29 60,27 80,30',
];

const NAVY = '#0B1F3A';
const INK = '#1C2333';
const MUTED = '#5B6475';
const GOLD = '#B8892D';
const SERIF = "'Cormorant Garamond', 'Times New Roman', serif";
const SANS = "'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);
const r2 = (n: number) => Math.round(n * 100) / 100;

export const fmtCertDate = (t: number) => new Date(t).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });

/** A fine wavy line between two points (the "security paper" pattern in the frame). */
function wave(x1: number, y1: number, x2: number, y2: number, amp: number, period: number, phase: number) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const pts: string[] = [];
  for (let s = 0; s <= len; s += 2) {
    const o = amp * Math.sin((s / period) * Math.PI * 2 + phase);
    pts.push(`${r2(x1 + ux * s - uy * o)},${r2(y1 + uy * s + ux * o)}`);
  }
  return `M${pts.join('L')}`;
}

/** The guilloche rosette behind the text. */
function rosette(cx: number, cy: number) {
  const out: string[] = [];
  for (let i = 0; i < 48; i++) out.push(`<ellipse cx="${cx}" cy="${cy}" rx="250" ry="92" transform="rotate(${i * 3.75} ${cx} ${cy})"/>`);
  for (let i = 0; i < 36; i++) out.push(`<ellipse cx="${cx}" cy="${cy}" rx="150" ry="46" transform="rotate(${i * 5 + 2.5} ${cx} ${cy})"/>`);
  return `<g fill="none" stroke="${GOLD}" stroke-width="0.6" opacity="0.13">${out.join('')}</g>`;
}

/** A gold seal with a ring of text. */
function seal(cx: number, cy: number, uid: string) {
  const pts: string[] = [];
  const n = 36;
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2;
    const rad = i % 2 ? 62 : 70;
    pts.push(`${r2(cx + rad * Math.cos(a))},${r2(cy + rad * Math.sin(a))}`);
  }
  // the ring text sits between the inner circle (r 33) and the gold edge (r 52), and is stretched to fill the circle exactly
  const ring = 42;
  const around = r2(2 * Math.PI * ring - 3);
  return `
  <g>
    <path d="M${cx - 30},${cy + 50} L${cx - 46},${cy + 88} L${cx - 30},${cy + 78} L${cx - 20},${cy + 92} L${cx - 8},${cy + 58} Z" fill="#8A6420"/>
    <path d="M${cx + 30},${cy + 50} L${cx + 46},${cy + 88} L${cx + 30},${cy + 78} L${cx + 20},${cy + 92} L${cx + 8},${cy + 58} Z" fill="#8A6420"/>
    <polygon points="${pts.join(' ')}" fill="url(#gold)"/>
    <circle cx="${cx}" cy="${cy}" r="58" fill="none" stroke="#FFF3D1" stroke-width="1" opacity="0.8"/>
    <circle cx="${cx}" cy="${cy}" r="56" fill="${NAVY}"/>
    <circle cx="${cx}" cy="${cy}" r="52" fill="none" stroke="${GOLD}" stroke-width="1"/>
    <circle cx="${cx}" cy="${cy}" r="32" fill="none" stroke="${GOLD}" stroke-width="0.8"/>
    <path id="ring-${uid}" d="M${cx - ring},${cy} a${ring},${ring} 0 1,1 ${ring * 2},0 a${ring},${ring} 0 1,1 -${ring * 2},0" fill="none"/>
    <text font-family="${SANS}" font-size="7.6" font-weight="700" fill="#E9C46A"><textPath href="#ring-${uid}" startOffset="0" textLength="${around}" lengthAdjust="spacing">STEP2CODE • VERIFIED CERTIFICATE • C PROGRAMMING •</textPath></text>
    <path d="M${cx - 12},${cy - 9} l9,9 -9,9" fill="none" stroke="#E9C46A" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M${cx + 1},${cy + 11} h12" stroke="#E9C46A" stroke-width="3.4" stroke-linecap="round"/>
  </g>`;
}

function qr(url: string, x: number, y: number, size: number) {
  const q = qrcode(0, 'M');
  q.addData(url);
  q.make();
  const n = q.getModuleCount();
  const m = size / n;
  let d = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${r2(x + c * m)},${r2(y + r * m)}h${r2(m)}v${r2(m)}h-${r2(m)}z`;
  return `<rect x="${x - 5}" y="${y - 5}" width="${size + 10}" height="${size + 10}" fill="#fff" stroke="${GOLD}" stroke-width="0.8"/><path d="${d}" fill="${NAVY}"/>`;
}

function corner(x: number, y: number, sx: number, sy: number) {
  return `<g transform="translate(${x} ${y}) scale(${sx} ${sy})" fill="none" stroke="${GOLD}" stroke-width="1.2">
    <path d="M0,34 L0,0 L34,0"/><path d="M8,40 L8,8 L40,8" stroke-width="0.7"/>
    <path d="M0,0 L12,12" stroke-width="0.8"/><rect x="13" y="13" width="7" height="7" transform="rotate(45 16.5 16.5)" fill="${GOLD}" stroke="none"/>
  </g>`;
}

export function certificateSvg(c: CertData, fonts: CertFont[] = []): string {
  const W = CERT_W;
  const H = CERT_H;
  const cx = W / 2;
  const fontCss = fonts.map((f) => `@font-face{font-family:'${f.family}';font-weight:${f.weight};font-style:${f.style};src:url(${f.dataUrl}) format('woff2');}`).join('');
  const name = c.name.trim() || 'Student';
  const nameSize = Math.min(64, Math.round(780 / Math.max(8, name.length * 0.44)));
  const bandA = 22; // outer edge of the navy frame
  const bandB = 42; // inner edge of the navy frame
  const waves: string[] = [];
  for (const [ph, amp] of [
    [0, 3.2],
    [Math.PI, 3.2],
    [Math.PI / 2, 1.6],
  ] as const) {
    const m = (bandA + bandB) / 2;
    waves.push(wave(bandA + 6, m, W - bandA - 6, m, amp, 9, ph), wave(bandA + 6, H - m, W - bandA - 6, H - m, amp, 9, ph), wave(m, bandA + 6, m, H - bandA - 6, amp, 9, ph), wave(W - m, bandA + 6, W - m, H - bandA - 6, amp, 9, ph));
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <defs>
    <style>${fontCss}</style>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#F3D88A"/><stop offset="0.45" stop-color="#C9993A"/><stop offset="0.7" stop-color="#E9C46A"/><stop offset="1" stop-color="#8A6420"/>
    </linearGradient>
    <linearGradient id="goldText" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9993A"/><stop offset="1" stop-color="#8A6420"/></linearGradient>
    <radialGradient id="paper" cx="0.5" cy="0.45" r="0.75"><stop offset="0" stop-color="#FFFDF8"/><stop offset="1" stop-color="#F6F0E2"/></radialGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="#FBF8F1"/>
  <rect x="${bandA}" y="${bandA}" width="${W - bandA * 2}" height="${H - bandA * 2}" fill="${NAVY}"/>
  <path d="${waves.join('')}" fill="none" stroke="${GOLD}" stroke-width="0.7" opacity="0.75"/>
  <rect x="${bandA + 3}" y="${bandA + 3}" width="${W - (bandA + 3) * 2}" height="${H - (bandA + 3) * 2}" fill="none" stroke="${GOLD}" stroke-width="1"/>
  <rect x="${bandB}" y="${bandB}" width="${W - bandB * 2}" height="${H - bandB * 2}" fill="url(#paper)"/>
  <rect x="${bandB + 8}" y="${bandB + 8}" width="${W - (bandB + 8) * 2}" height="${H - (bandB + 8) * 2}" fill="none" stroke="${GOLD}" stroke-width="1.6"/>
  <rect x="${bandB + 13}" y="${bandB + 13}" width="${W - (bandB + 13) * 2}" height="${H - (bandB + 13) * 2}" fill="none" stroke="${GOLD}" stroke-width="0.6"/>
  ${corner(bandB + 20, bandB + 20, 1, 1)}${corner(W - bandB - 20, bandB + 20, -1, 1)}${corner(bandB + 20, H - bandB - 20, 1, -1)}${corner(W - bandB - 20, H - bandB - 20, -1, -1)}
  ${rosette(cx, 380)}

  <g transform="translate(${cx - 92} 80)">
    <rect width="34" height="34" rx="8" fill="#155EEF"/>
    <path d="M9.6,11.7l5.3,5.3-5.3,5.3" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17,23.4h7.4" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>
    <text x="46" y="25" font-family="${SANS}" font-size="24" font-weight="800" fill="${NAVY}" letter-spacing="1">Step2Code</text>
  </g>
  <text x="${cx}" y="138" text-anchor="middle" font-family="${SANS}" font-size="10.5" font-weight="600" letter-spacing="3.2" fill="${MUTED}">INTERACTIVE C PROGRAMMING &amp; DATA STRUCTURES</text>

  <text x="${cx}" y="210" text-anchor="middle" font-family="${SERIF}" font-size="66" font-weight="700" letter-spacing="14" fill="${NAVY}">CERTIFICATE</text>
  <g fill="url(#goldText)">
    <text x="${cx}" y="246" text-anchor="middle" font-family="${SANS}" font-size="15" font-weight="700" letter-spacing="7">OF COMPLETION</text>
  </g>
  <path d="M${cx - 250},241 H${cx - 108} M${cx + 108},241 H${cx + 250}" stroke="${GOLD}" stroke-width="1"/>
  <rect x="${cx - 256}" y="238" width="6" height="6" transform="rotate(45 ${cx - 253} 241)" fill="${GOLD}"/>
  <rect x="${cx + 250}" y="238" width="6" height="6" transform="rotate(45 ${cx + 253} 241)" fill="${GOLD}"/>

  <text x="${cx}" y="298" text-anchor="middle" font-family="${SERIF}" font-size="23" font-style="italic" font-weight="600" fill="${MUTED}">This is proudly presented to</text>
  <text x="${cx}" y="370" text-anchor="middle" font-family="${SERIF}" font-size="${nameSize}" font-style="italic" font-weight="700" fill="${NAVY}">${esc(name)}</text>
  <path d="M${cx - 290},392 H${cx - 10} M${cx + 10},392 H${cx + 290}" stroke="${GOLD}" stroke-width="1.2"/>
  <rect x="${cx - 4}" y="388" width="8" height="8" transform="rotate(45 ${cx} 392)" fill="${GOLD}"/>

  <text x="${cx}" y="432" text-anchor="middle" font-family="${SERIF}" font-size="21" font-weight="600" fill="${INK}">for successfully completing the ${c.kind === 'course' ? 'course' : 'module'}</text>
  <text x="${cx}" y="474" text-anchor="middle" font-family="${SERIF}" font-size="36" font-weight="700" fill="${NAVY}">${esc(c.subject)}</text>
  <text x="${cx}" y="504" text-anchor="middle" font-family="${SANS}" font-size="13.5" font-weight="500" fill="${MUTED}">${esc(c.detail)}</text>

  <g text-anchor="middle">
    <text x="262" y="647" font-family="${SERIF}" font-size="23" font-weight="700" fill="${NAVY}">${esc(fmtCertDate(c.issuedAt))}</text>
    <path d="M152,662 H372" stroke="${INK}" stroke-width="0.8"/>
    <text x="262" y="681" font-family="${SANS}" font-size="10" font-weight="700" letter-spacing="2.6" fill="${MUTED}">DATE OF ISSUE</text>

    <g transform="translate(684 594) skewX(-10)" fill="none" stroke="${NAVY}" stroke-linecap="round" stroke-linejoin="round">
      <path d="${SIGNATURE.slice(0, 3).join(' ')}" stroke-width="2.2"/>
      <path d="${SIGNATURE.slice(0, 3).join(' ')}" stroke-width="1.1" transform="translate(0.7 0.5)" opacity="0.7"/>
      <path d="${SIGNATURE[3]}" stroke-width="1.5" opacity="0.85"/>
      <path d="${SIGNATURE[4]}" stroke-width="1.6"/>
    </g>
    <path d="M690,662 H910" stroke="${INK}" stroke-width="0.8"/>
    <text x="800" y="681" font-family="${SANS}" font-size="10" font-weight="700" letter-spacing="2.6" fill="${MUTED}">${esc(SIGNER.title.toUpperCase())}</text>
  </g>
  ${seal(cx, 598, c.id.replace(/[^\w-]/g, ''))}
  ${qr(c.verifyUrl, W - bandB - 104, H - bandB - 112, 62)}
  <text x="${W - bandB - 73}" y="${H - bandB - 30}" text-anchor="middle" font-family="${SANS}" font-size="7.5" font-weight="700" letter-spacing="1.2" fill="${MUTED}">SCAN TO VERIFY</text>

  <text x="${cx}" y="${H - bandB - 28}" text-anchor="middle" font-family="${SANS}" font-size="10" fill="${MUTED}">Certificate ID <tspan font-weight="700" fill="${INK}" letter-spacing="1">${esc(c.id)}</tspan>   ·   Verify at <tspan fill="${INK}">${esc(c.verifyUrl.replace(/^https?:\/\//, ''))}</tspan></text>
  ${c.demo ? `<text x="${cx}" y="${H / 2 + 40}" text-anchor="middle" font-family="${SANS}" font-size="150" font-weight="800" fill="#D92D20" opacity="0.10" transform="rotate(-18 ${cx} ${H / 2})" letter-spacing="20">SAMPLE</text>` : ''}
</svg>`;
}
