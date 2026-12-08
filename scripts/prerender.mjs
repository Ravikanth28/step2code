// After `vite build`: saves /learn and every free lesson as finished HTML in dist/
// (dist/learn/index.html, dist/learn/<slug>/index.html), so search engines read the lesson text
// without running JavaScript. The server sends these files for those addresses; the app then
// starts in the browser as usual. If anything goes wrong here the build still succeeds:
// the site just works like before (the browser fills the page in).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { createServer } from 'vite';
import { Writable } from 'node:stream';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');

// the lessons were written for a browser: give them the little they read while rendering
const mem = new Map();
globalThis.localStorage ??= {
  getItem: (k) => (mem.has(k) ? mem.get(k) : null),
  setItem: (k, v) => void mem.set(k, String(v)),
  removeItem: (k) => void mem.delete(k),
  clear: () => mem.clear(),
  key: (i) => [...mem.keys()][i] ?? null,
  get length() {
    return mem.size;
  },
};
globalThis.sessionStorage ??= globalThis.localStorage;
const noop = () => {};
const el = () => ({ dataset: {}, style: {}, classList: { add: noop, remove: noop, contains: () => false, toggle: noop }, setAttribute: noop, getAttribute: () => null, appendChild: noop, remove: noop, addEventListener: noop, removeEventListener: noop });
globalThis.document ??= { documentElement: el(), body: el(), head: el(), title: '', createElement: el, querySelector: () => null, querySelectorAll: () => [], getElementById: () => null, addEventListener: noop, removeEventListener: noop, visibilityState: 'visible', hidden: false };
globalThis.window ??= globalThis;
globalThis.matchMedia ??= () => ({ matches: false, addEventListener: noop, removeEventListener: noop, addListener: noop, removeListener: noop });
globalThis.addEventListener ??= noop;
globalThis.removeEventListener ??= noop;
globalThis.dispatchEvent ??= () => true;
globalThis.requestAnimationFrame ??= () => 0;
globalThis.cancelAnimationFrame ??= noop;
globalThis.scrollTo ??= noop;
globalThis.location ??= { href: 'https://step2code.sidanex.com/learn', pathname: '/learn', search: '', hash: '', origin: 'https://step2code.sidanex.com' };

// React warns that layout effects do not run on the server: expected here (they run in the browser)
const quiet = console.error;
console.error = (...a) => (String(a[0]).includes('useLayoutEffect does nothing on the server') ? undefined : quiet(...a));

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

let vite;
try {
  vite = await createServer({ root: ROOT, logLevel: 'error', server: { middlewareMode: true, hmr: false }, appType: 'custom', ssr: { noExternal: ['react-router-dom', 'react-router'], resolve: { conditions: ['module-sync', 'module', 'node', 'import', 'default'] } }, optimizeDeps: { noDiscovery: true, include: [] } });
  // the module → lessons list, so the server can check a student really finished a module before giving a certificate
  try {
    const { course } = await vite.ssrLoadModule('/src/data/course.ts');
    const map = course.filter((m) => m.status === 'available' && m.lessons.length).map((m) => ({ number: m.number, id: m.id, title: m.title, lessons: m.lessons.map((l) => l.slug) }));
    writeFileSync(join(DIST, 'course-map.json'), JSON.stringify(map));
    console.log(`🎓 course map saved for certificates (${map.length} modules)`);
  } catch (e) {
    console.warn('⚠ course map not saved (certificates cannot be issued until the next build):', e.message);
  }
  const { render, PAGES, SITE } = await vite.ssrLoadModule('/src/prerender.tsx');
  const shell = readFileSync(join(DIST, 'index.html'), 'utf8');
  if (!shell.includes('<div id="root"></div>')) throw new Error('dist/index.html has no empty <div id="root"></div>');

  let saved = 0;
  for (const p of PAGES) {
    const body = await new Promise((done, fail) => {
      let out = '';
      const sink = new Writable({
        write(chunk, _enc, next) {
          out += chunk.toString();
          next();
        },
        final(next) {
          done(out);
          next();
        },
      });
      render(p.path, sink, fail);
      setTimeout(() => fail(new Error(`timed out rendering ${p.path}`)), 30000).unref();
    });
    let html = shell
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(p.title)}</title>`)
      .replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${esc(p.description)}"`)
      .replace(/<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${SITE}${p.path}"`)
      .replace(/<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${SITE}${p.path}"`)
      .replace(/<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${esc(p.title)}"`)
      .replace(/<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${esc(p.description)}"`)
      .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
    if (p.jsonLd) html = html.replace('</head>', `<script type="application/ld+json" data-lesson-ld>${JSON.stringify(p.jsonLd).replace(/</g, '\\u003c')}</script>\n  </head>`);
    const dir = join(DIST, ...p.path.split('/').filter(Boolean));
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), html);
    saved++;
  }
  console.log(`\n📄 prerender: saved ${saved} public pages as HTML for search engines (dist/learn/)`);

  // sitemap: keeps every address already in public/sitemap.xml and adds the ones it is missing
  // (each saved lesson page, /shorts and every short that has its file), so new shorts reach Google without editing it by hand
  try {
    const file = join(DIST, 'sitemap.xml');
    const xml = readFileSync(file, 'utf8');
    const have = new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()));
    const { SHORTS, hasShortFile } = await vite.ssrLoadModule('/src/data/shorts/index.ts');
    const want = [
      ...PAGES.map((p) => ({ loc: SITE + p.path, freq: 'monthly', pri: '0.8' })),
      { loc: `${SITE}/shorts`, freq: 'weekly', pri: '0.8' },
      ...SHORTS.filter(hasShortFile).map((s) => ({ loc: `${SITE}/shorts/${s.slug}`, freq: 'monthly', pri: '0.6' })),
    ].filter((u) => !have.has(u.loc) && have.add(u.loc));
    if (want.length) {
      const add = want.map((u) => `  <url>\n    <loc>${esc(u.loc)}</loc>\n    <changefreq>${u.freq}</changefreq>\n    <priority>${u.pri}</priority>\n  </url>\n`).join('');
      writeFileSync(file, xml.replace('</urlset>', `${add}</urlset>`));
    }
    console.log(`🗺  sitemap: ${have.size} addresses (${want.length} added: lessons and shorts)`);
  } catch (e) {
    console.warn('⚠ sitemap not extended (public/sitemap.xml is used as it is):', e.message);
  }
} catch (e) {
  console.warn('\n⚠ prerender skipped (the site still works, Google just reads these pages more slowly):\n', e?.stack ?? e);
} finally {
  await vite?.close();
}
