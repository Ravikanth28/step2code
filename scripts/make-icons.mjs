// Draws the Step2Code logo (public/favicon.svg) as PNG icons + favicon.ico, with no extra packages.
// Google search results, phones ("Add to home screen") and old browsers need PNG/ICO, not only SVG.
// Run: node scripts/make-icons.mjs
import { writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';

const BLUE = [0x15, 0x5e, 0xef];
const WHITE = [255, 255, 255];
// the logo in its 32×32 box: rounded square (radius 8), ">" and "_" strokes 2.6 wide with round ends
const SEGS = [
  [9, 11, 14, 16],
  [14, 16, 9, 21],
  [16, 22, 23, 22],
];
const HALF = 1.3;

function segDist(px, py, [x1, y1, x2, y2]) {
  const dx = x2 - x1, dy = y2 - y1;
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}
function inRounded(px, py, r, full) {
  if (full) return px >= 0 && px <= 32 && py >= 0 && py <= 32;
  const cx = Math.max(r, Math.min(32 - r, px));
  const cy = Math.max(r, Math.min(32 - r, py));
  return Math.hypot(px - cx, py - cy) <= r;
}

/** RGBA pixels of the logo at n×n. full = square background (for iOS icons, which round the corners themselves). */
function draw(n, full = false) {
  const S = 4; // 4×4 samples per pixel for smooth edges
  const px = Buffer.alloc(n * n * 4);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      let bg = 0, fg = 0;
      for (let sy = 0; sy < S; sy++)
        for (let sx = 0; sx < S; sx++) {
          const u = ((x + (sx + 0.5) / S) / n) * 32;
          const v = ((y + (sy + 0.5) / S) / n) * 32;
          if (!inRounded(u, v, 8, full)) continue;
          bg++;
          if (SEGS.some((s) => segDist(u, v, s) <= HALF)) fg++;
        }
      const a = bg / (S * S);
      const k = bg ? fg / bg : 0;
      const i = (y * n + x) * 4;
      for (let c = 0; c < 3; c++) px[i + c] = Math.round(BLUE[c] * (1 - k) + WHITE[c] * k);
      px[i + 3] = Math.round(a * 255);
    }
  return px;
}

const CRC = new Int32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c;
});
const crc32 = (buf) => {
  let c = -1;
  for (const b of buf) c = CRC[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
};
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
function png(n, full) {
  const rgba = draw(n, full);
  const raw = Buffer.alloc(n * (n * 4 + 1));
  for (let y = 0; y < n; y++) rgba.copy(raw, y * (n * 4 + 1) + 1, y * n * 4, (y + 1) * n * 4);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(n, 0);
  ihdr.writeUInt32BE(n, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}
/** .ico holding PNG images (allowed since Windows Vista; every browser and Google read it). */
function ico(images) {
  const head = Buffer.alloc(6 + 16 * images.length);
  head.writeUInt16LE(0, 0);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(images.length, 4);
  let off = head.length;
  images.forEach(([n, data], i) => {
    const e = 6 + 16 * i;
    head[e] = n >= 256 ? 0 : n;
    head[e + 1] = n >= 256 ? 0 : n;
    head.writeUInt16LE(1, e + 4);
    head.writeUInt16LE(32, e + 6);
    head.writeUInt32LE(data.length, e + 8);
    head.writeUInt32LE(off, e + 12);
    off += data.length;
  });
  return Buffer.concat([head, ...images.map(([, d]) => d)]);
}

const out = new URL('../public/', import.meta.url);
for (const n of [48, 96, 192, 512]) writeFileSync(new URL(`icon-${n}.png`, out), png(n));
writeFileSync(new URL('apple-touch-icon.png', out), png(180, true));
writeFileSync(new URL('favicon.ico', out), ico([16, 32, 48].map((n) => [n, png(n)])));
console.log('icons written to public/');
