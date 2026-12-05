// Fonts for the certificate (embedded into the SVG as data, so the PNG and the PDF look exactly like the page),
// and the two downloads: a PNG picture and a PDF (through the browser's "Save as PDF" print dialog).
import cg600 from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2?url';
import cg700 from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-700-normal.woff2?url';
import cg600i from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-italic.woff2?url';
import cg700i from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-700-italic.woff2?url';
import jakarta from '@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2?url';
import { CERT_H, CERT_W, certificateSvg, type CertData, type CertFont } from './certificate';

const toData = (url: string) =>
  fetch(url)
    .then((r) => r.blob())
    .then(
      (b) =>
        new Promise<string>((ok, bad) => {
          const fr = new FileReader();
          fr.onload = () => ok(String(fr.result));
          fr.onerror = bad;
          fr.readAsDataURL(b);
        }),
    );

let fontsP: Promise<CertFont[]> | null = null;
/** Loaded once per visit. If a font cannot load, the certificate still draws with a fallback font. */
export function certFonts(): Promise<CertFont[]> {
  fontsP ??= Promise.all(
    (
      [
        ['Cormorant Garamond', 600, 'normal', cg600],
        ['Cormorant Garamond', 700, 'normal', cg700],
        ['Cormorant Garamond', 600, 'italic', cg600i],
        ['Cormorant Garamond', 700, 'italic', cg700i],
        ['Plus Jakarta Sans Variable', 500, 'normal', jakarta],
        ['Plus Jakarta Sans Variable', 600, 'normal', jakarta],
        ['Plus Jakarta Sans Variable', 700, 'normal', jakarta],
        ['Plus Jakarta Sans Variable', 800, 'normal', jakarta],
      ] as const
    ).map(([family, weight, style, url]) => toData(url).then((dataUrl) => ({ family, weight, style, dataUrl }) as CertFont).catch(() => null)),
  ).then((list) => list.filter((f): f is CertFont => !!f));
  return fontsP;
}

const fileName = (c: CertData, ext: string) => `Step2Code-certificate-${c.name.replace(/[^\w]+/g, '-').replace(/^-|-$/g, '')}-${c.id}.${ext}`;

function download(href: string, name: string) {
  const a = document.createElement('a');
  a.href = href;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/** A sharp PNG (2× size) for WhatsApp, Instagram or LinkedIn. */
export async function downloadPng(c: CertData) {
  const svg = certificateSvg(c, await certFonts());
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  try {
    const img = new Image();
    img.decoding = 'sync';
    await new Promise<void>((ok, bad) => {
      img.onload = () => ok();
      img.onerror = () => bad(new Error('Could not draw the certificate.'));
      img.src = url;
    });
    // give embedded fonts a moment to be used by the image
    await new Promise((ok) => setTimeout(ok, 150));
    const scale = 2;
    const canvas = document.createElement('canvas');
    canvas.width = CERT_W * scale;
    canvas.height = CERT_H * scale;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('This browser cannot make pictures.');
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, 'image/png'));
    if (!blob) throw new Error('Could not make the picture.');
    const png = URL.createObjectURL(blob);
    download(png, fileName(c, 'png'));
    setTimeout(() => URL.revokeObjectURL(png), 5000);
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Opens the print dialog with just the certificate on a landscape A4 page: choose "Save as PDF". */
export async function printPdf(c: CertData) {
  const svg = certificateSvg(c, await certFonts());
  const frame = document.createElement('iframe');
  frame.setAttribute('aria-hidden', 'true');
  frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;';
  document.body.appendChild(frame);
  const doc = frame.contentDocument;
  if (!doc) return frame.remove();
  doc.open();
  doc.write(
    `<!doctype html><html><head><meta charset="utf-8"><title>${fileName(c, 'pdf').replace(/\.pdf$/, '')}</title><style>@page{size:A4 landscape;margin:0}html,body{margin:0;padding:0}svg{display:block;width:297mm;height:210mm}</style></head><body>${svg}</body></html>`,
  );
  doc.close();
  await new Promise((ok) => setTimeout(ok, 400));
  frame.contentWindow?.focus();
  frame.contentWindow?.print();
  setTimeout(() => frame.remove(), 60000);
}
