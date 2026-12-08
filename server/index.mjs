// Step2Code backend: accounts, sessions, plans, demo payments, admin settings and progress sync.
// Storage: Supabase when SUPABASE_* keys are set (production), else one JSON file (local development).
// No dependencies: only Node's built-in modules. Run: node server/index.mjs
import './env.mjs';
import http from 'node:http';
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';
import { openStore } from './store/index.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT ?? 8787);
const DIST = resolve(HERE, '..', 'dist');
const PROD = process.env.NODE_ENV === 'production' || process.argv.includes('--prod');
const ADMIN_INVITE = process.env.ADMIN_INVITE_CODE ?? 'STEP2CODE-ADMIN';
const SESSION_DAYS = 7;

// Switches (set them on Render under Environment). Safe defaults: demo admin and demo payments are OFF in production.
const flag = (name, dflt) => (process.env[name] === undefined ? dflt : /^(1|true|yes|on)$/i.test(process.env[name]));
const FEATURES = {
  demoStudent: flag('ENABLE_DEMO_STUDENT', true),
  demoAdmin: flag('ENABLE_DEMO_ADMIN', !PROD),
  demoPayments: flag('DEMO_PAYMENTS', !PROD),
};
/** How long one payment keeps a plan active. */
const PLAN_MONTHS = Math.min(36, Math.max(1, Math.round(Number(process.env.PLAN_MONTHS ?? 3))));

const store = await openStore({ dataDir: resolve(process.env.DATA_DIR ?? join(HERE, 'data')) });
const SECRET = process.env.SESSION_SECRET ?? store.secret;
const PUBLIC_URL = (process.env.PUBLIC_URL ?? '').replace(/\/+$/, '');
/** The real domain (from PUBLIC_URL). Pages opened on the old Render address are sent there with a 301. */
const PUBLIC_HOST = (() => {
  try {
    return PUBLIC_URL ? new URL(PUBLIC_URL).host.toLowerCase() : '';
  } catch {
    return '';
  }
})();
const LEGAL_VERSION = '2026-12-03'; // bump when the Terms / Privacy Policy change

// ---------------------------------------------------------------------------
// monitoring: numbers kept in memory (reset when the server restarts) + errors also saved to the audit log
// ---------------------------------------------------------------------------
const STARTED = Date.now();
let health = { at: 0, ok: true, dbMs: 0 }; // last database check (reused for 30 s so the public health URL cannot be used to flood the database)
const metrics = { perMinute: new Map(), status: { '2xx': 0, '3xx': 0, '4xx': 0, '5xx': 0 }, apiMs: 0, apiCount: 0 };
const recentErrors = [];
let errorsThisMinute = { minute: 0, n: 0 };
function track(status, ms, isApi) {
  const minute = Math.floor(Date.now() / 60000);
  metrics.perMinute.set(minute, (metrics.perMinute.get(minute) ?? 0) + 1);
  for (const k of metrics.perMinute.keys()) if (k < minute - 60) metrics.perMinute.delete(k);
  metrics.status[`${Math.floor(status / 100)}xx`] = (metrics.status[`${Math.floor(status / 100)}xx`] ?? 0) + 1;
  if (isApi) {
    metrics.apiMs += ms;
    metrics.apiCount++;
  }
}
/** Remember an error for the admin's System page (max 30 saved per minute, so a flood cannot fill the database). */
function recordError(source, message, extra = {}) {
  const e = { at: Date.now(), source, message: String(message).slice(0, 500), ...extra };
  recentErrors.unshift(e);
  recentErrors.length = Math.min(recentErrors.length, 50);
  const minute = Math.floor(Date.now() / 60000);
  if (errorsThisMinute.minute !== minute) errorsThisMinute = { minute, n: 0 };
  if (++errorsThisMinute.n <= 30) store.audit({ kind: 'error', action: `error.${source}`, role: extra.role ?? 'system', email: extra.email ?? null, target: extra.path ?? extra.url ?? null, details: { message: e.message, stack: String(extra.stack ?? '').slice(0, 1500) }, ip: extra.ip ?? null }).catch(() => {});
}
process.on('unhandledRejection', (e) => recordError('server', e?.message ?? e, { stack: e?.stack }));

/** Who did what: written in the background, never slows a request down. */
function audit(req, action, { user, role, email, target, details } = {}) {
  store.audit({ action, role: user?.role ?? role ?? 'visitor', actorId: user?.id, email: user?.email ?? email ?? null, target: target ?? null, details: details ?? {}, ip: req ? clientIp(req) : null }).catch(() => {});
}
// the audit log keeps 180 days
const purgeOld = () => store.purgeAudit(Date.now() - 180 * 86400e3).catch(() => {});
setTimeout(purgeOld, 60_000);
setInterval(purgeOld, 24 * 3600e3);

// ---------------------------------------------------------------------------
// sessions: signed tokens in HttpOnly cookies, one cookie per role so the two never mix
// ---------------------------------------------------------------------------

const COOKIE = { student: 's2c_student', admin: 's2c_admin' };
const b64 = (s) => Buffer.from(s).toString('base64url');
const sign = (data) => crypto.createHmac('sha256', SECRET).update(data).digest('base64url');

function makeToken(user) {
  const body = b64(JSON.stringify({ uid: user.id, role: user.role, iat: Date.now(), exp: Date.now() + SESSION_DAYS * 86400e3 }));
  return `${body}.${sign(body)}`;
}
function readToken(token) {
  if (!token || !token.includes('.')) return null;
  const [body, sig] = token.split('.');
  const good = sign(body);
  if (sig.length !== good.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good))) return null;
  try {
    const t = JSON.parse(Buffer.from(body, 'base64url').toString());
    return t.exp > Date.now() ? t : null;
  } catch {
    return null;
  }
}
function cookies(req) {
  return Object.fromEntries(
    (req.headers.cookie ?? '')
      .split(';')
      .map((c) => c.trim().split('='))
      .filter((p) => p[0])
      .map(([k, ...v]) => [k, decodeURIComponent(v.join('='))]),
  );
}
function setCookie(res, req, name, value, maxAge) {
  const secure = PROD || req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : '';
  const prev = res.getHeader('Set-Cookie') ?? [];
  res.setHeader('Set-Cookie', [...prev, `${name}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`]);
}
/** Log this account out on every device (not the shared demo accounts: one visitor would log out all the others). */
async function endSessions(user) {
  if (user && !user.demo) await store.endSessions(user.id, Date.now()).catch(() => false);
}
const startSession = (res, req, user) => setCookie(res, req, COOKIE[user.role], makeToken(user), SESSION_DAYS * 86400);
/** The signed-in user for this role, or null. A student cookie can never give admin access, and the reverse. */
async function sessionUser(req, role) {
  const t = readToken(cookies(req)[COOKIE[role]]);
  if (!t || t.role !== role) return null;
  const u = await store.getUser(t.uid);
  if (!u || u.role !== role) return null;
  if (u.sessionsAfter && (t.iat ?? 0) < u.sessionsAfter) return null; // logged out / password changed after this cookie was made
  if (u.demo && !(await demoAllowed(role))) return null; // demo switched off: old demo sessions stop working
  return u;
}

// ---------------------------------------------------------------------------
// helpers
// ---------------------------------------------------------------------------

const PLAN_RANK = { free: 0, basic: 1, premium: 2 };
const pubErr = (status, message) => Object.assign(new Error(message), { status, public: true });

/** Same day, n months later (31 Jan + 1 month = 28/29 Feb). */
function addMonths(t, n) {
  const d = new Date(t);
  const day = d.getDate();
  d.setMonth(d.getMonth() + n);
  if (d.getDate() < day) d.setDate(0);
  return d.getTime();
}
/** The plan the student really has now: a paid plan whose end date has passed counts as free. */
const effectivePlan = (u) => (u.plan !== 'free' && u.planExpiresAt && u.planExpiresAt <= Date.now() ? 'free' : u.plan);

const publicUser = (u) => ({
  id: u.id,
  role: u.role,
  name: u.name,
  email: u.email,
  college: u.college ?? '',
  year: u.year ?? '',
  department: u.department ?? '',
  plan: effectivePlan(u),
  paidPlan: u.plan,
  planExpiresAt: u.plan === 'free' ? null : u.planExpiresAt ?? null,
  planExpired: u.plan !== 'free' && effectivePlan(u) === 'free',
  demo: !!u.demo,
  createdAt: u.createdAt,
});
/** The demo admin needs this password (set DEMO_ADMIN_PASSWORD). With it set, the demo admin works in production too. */
const DEMO_ADMIN_PASSWORD = process.env.DEMO_ADMIN_PASSWORD ?? '';
const samePassword = (a, b) => {
  const x = crypto.createHash('sha256').update(String(a)).digest();
  const y = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
};
/** Big changes (a student's plan) need the admin to type their own password again. */
async function adminPasswordOk(a, pw) {
  pw = String(pw ?? '');
  if (!pw) return false;
  if (a.demo) return DEMO_ADMIN_PASSWORD ? samePassword(pw, DEMO_ADMIN_PASSWORD) : !PROD; // local demo admin without a password: any text
  const u = await store.login({ role: 'admin', email: a.email, password: pw }).catch(() => null);
  return !!u && u.id === a.id;
}

/** Is the demo account for this role usable right now? (demo student: also the admin's switch) */
async function demoAllowed(role) {
  if (role === 'admin') return (FEATURES.demoAdmin || !!DEMO_ADMIN_PASSWORD) && (await store.getSettings()).demoAdmin !== false;
  return FEATURES.demoStudent && (await store.getSettings()).demoStudent !== false;
}
/**
 * Step-by-step unlocking: the admin's main switch, and per-student exceptions ('open' or 'steps').
 * Who has an exception is private: the public settings only say whether the main switch is on.
 */
const unlockOf = (s) => ({ on: !!s.unlock?.on, users: s.unlock?.users ?? {} });
const stepUnlockFor = (u, s) => {
  if (u.role !== 'student') return false;
  const mode = unlockOf(s).users[u.id];
  return mode === 'open' ? false : mode === 'steps' ? true : unlockOf(s).on;
};
const unlockModeOf = (u, s) => unlockOf(s).users[u.id] ?? 'default';

/**
 * Admin "reset progress": the student starts again from the beginning. Saved programs stay.
 * The reset time is stored in the progress blob ('s2c-reset'); browsers with older progress
 * drop their copy instead of sending it back (see /api/me/progress PUT and the student gate).
 */
/** Kept by a progress reset: saved programs, and what the student has already seen (tours, payment notices, read reminders). */
const RESET_KEEPS = ['s2c-c-programs', 's2c-pay-seen', 's2c-notif-read', 's2c-tours:student'];
async function resetProgress(userId, at) {
  const cur = await store.getProgress(userId);
  const blob = { 's2c-reset': String(at) };
  for (const k of RESET_KEEPS) if (cur?.blob?.[k]) blob[k] = cur.blob[k];
  await store.putProgress(userId, blob, {});
}
const resetAtOf = (blob) => Number(blob?.['s2c-reset'] ?? 0) || 0;
const publicSettings = async () => {
  const s = await store.getSettings();
  return { ...s, unlock: { on: unlockOf(s).on }, unlockReady: s.unlockReady !== false, features: { ...FEATURES, demoStudent: FEATURES.demoStudent && s.demoStudent !== false, demoAdmin: (FEATURES.demoAdmin || !!DEMO_ADMIN_PASSWORD) && s.demoAdmin !== false, demoAdminServer: FEATURES.demoAdmin || !!DEMO_ADMIN_PASSWORD, demoAdminPassword: !!DEMO_ADMIN_PASSWORD }, planMonths: PLAN_MONTHS };
};

/**
 * What buying `plan` costs now, and until when it will be valid.
 *  new plan: full price, PLAN_MONTHS from today · same plan again: renew, PLAN_MONTHS added after the current end date
 *  Basic → Premium: only the difference, valid until the Basic end date · Premium already includes Basic: null
 */
function quote(prices, u, plan) {
  const cur = effectivePlan(u);
  if (cur === plan) return { kind: 'renew', amount: prices[plan], validUntil: addMonths(Math.max(Date.now(), u.planExpiresAt ?? Date.now()), PLAN_MONTHS) };
  if (cur === 'premium' && plan === 'basic') return null;
  if (cur === 'basic' && plan === 'premium') return { kind: 'upgrade', amount: Math.max(0, prices.premium - prices.basic), validUntil: u.planExpiresAt ?? addMonths(Date.now(), PLAN_MONTHS) };
  return { kind: 'new', amount: prices[plan], validUntil: addMonths(Date.now(), PLAN_MONTHS) };
}

/** The end date an admin chose: a date, a number of months, or no end (scholarship). */
function expiryFrom(b, plan, current) {
  if (plan === 'free' || b.noExpiry === true) return null;
  if (b.planExpiresAt !== undefined && b.planExpiresAt !== null) {
    const t = Number(b.planExpiresAt);
    if (!(t > Date.now())) throw pubErr(400, 'The end date must be in the future.');
    return t;
  }
  if (b.months !== undefined) {
    const m = Math.round(Number(b.months));
    if (!(m >= 1 && m <= 36)) throw pubErr(400, 'Months must be between 1 and 36.');
    return addMonths(Date.now(), m);
  }
  if (current && current.plan === plan && current.planExpiresAt && current.planExpiresAt > Date.now()) return current.planExpiresAt;
  return addMonths(Date.now(), PLAN_MONTHS);
}

/** Hide personal details for the demo admin: a***@g***.com, ******54, first letter of names, last 4 of a UTR. */
const maskText = (t) =>
  t
    .replace(/([A-Za-z0-9])[A-Za-z0-9._%+-]*@([A-Za-z0-9])[A-Za-z0-9.-]*\.([A-Za-z]{2,})\b/g, '$1***@$2***.$3')
    .replace(/(\+?91[- ]?)?\b[6-9]\d{7}(\d{2})\b/g, '********$2');
function demoMask(v, people, key = '') {
  if (typeof v === 'string') {
    if (key === 'utr') return v ? `••••${v.slice(-4)}` : v;
    if (key === 'ip') return v ? '•••' : v;
    if (people.has(v)) return `${v[0]}•••`;
    return maskText(v);
  }
  if (Array.isArray(v)) return v.map((x) => demoMask(x, people, key));
  if (v && typeof v === 'object') {
    const o = {};
    for (const [k, x] of Object.entries(v)) o[k] = k === 'upi' && x && typeof x === 'object' ? { ...x, id: x.id ? maskText(String(x.id)).replace(/^[^@]+/, '••••') : x.id } : demoMask(x, people, k);
    return o;
  }
  return v;
}

// ---- "Report a problem"
const REPORT_KINDS = ['lesson', 'quiz', 'selfcheck', 'program', 'debug', 'puzzle', 'page'];
const REPORT_REASONS = ['wrong', 'confusing', 'broken', 'other'];
const reportHits = new Map();

/**
 * The hardest things in the course, from every (real) student's saved progress:
 * lesson quiz questions most often wrong on the first try, practice programs students got stuck on,
 * and logic puzzles solved with the most mistakes. Open problem reports are counted next to each.
 */
function hardInsights(all, reports) {
  const parse = (v) => {
    try {
      return typeof v === 'string' ? JSON.parse(v) : v && typeof v === 'object' ? v : null;
    } catch {
      return null;
    }
  };
  const quiz = new Map();
  const progs = new Map();
  const puzzles = new Map();
  for (const { blob } of all) {
    const qz = parse(blob['s2c-quiz-v1']);
    if (qz) {
      const open = {};
      for (const mod of Object.values(qz.mistakes ?? {})) for (const [k, v] of Object.entries(mod ?? {})) open[k] = v;
      const firstWrong = qz.firstWrong ?? {};
      for (const [slug, arr] of Object.entries(qz.answers ?? {})) {
        if (!Array.isArray(arr)) continue;
        arr.forEach((pick, qi) => {
          if (pick === null || pick === undefined) return;
          const key = `${slug}#${qi}`;
          const q = quiz.get(key) ?? { key, slug, qi, answered: 0, wrong: 0, q: '', lessonTitle: '' };
          q.answered++;
          const snap = firstWrong[key] ?? open[key];
          if (snap) {
            q.wrong++;
            if (!q.q) {
              q.q = String(snap.q ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 300);
              q.lessonTitle = String(snap.lessonTitle ?? '');
            }
          }
          quiz.set(key, q);
        });
      }
    }
    const topic = parse(blob['s2c-topic-v1']) ?? {};
    const done = new Set(parse(blob['s2c-progress-v1'])?.done ?? []);
    for (const [k, v] of Object.entries(topic)) {
      if (!k.startsWith('s2c-topicfails-') || !v || typeof v !== 'object') continue;
      const id = k.slice('s2c-topicfails-'.length);
      const p = progs.get(id) ?? { id, title: '', tried: 0, solved: 0, stuck: 0, fails: 0 };
      p.title ||= String(v.t ?? '');
      p.tried++;
      p.fails += Number(v.n) || 0;
      if (done.has(`topicprog-${id}`)) p.solved++;
      else p.stuck++;
      progs.set(id, p);
    }
    const gym = parse(blob['s2c-gym-v1']);
    for (const [id, st] of Object.entries(gym?.solved ?? {})) {
      const p = puzzles.get(id) ?? { id, solved: 0, mistakes: 0, withMistakes: 0 };
      p.solved++;
      p.mistakes += Number(st?.mistakes) || 0;
      if (st?.mistakes > 0) p.withMistakes++;
      puzzles.set(id, p);
    }
  }
  const openReports = {};
  for (const r of Array.isArray(reports) ? reports : []) if (r.status === 'open' && r.data?.target) openReports[r.data.target] = (openReports[r.data.target] ?? 0) + 1;
  const pct = (x, y) => (y ? Math.round((x / y) * 100) : 0);
  return {
    students: all.length,
    quiz: [...quiz.values()]
      .filter((q) => q.answered >= 3 && q.wrong > 0)
      .map((q) => ({ ...q, pct: pct(q.wrong, q.answered), reports: openReports[q.key] ?? 0 }))
      .sort((x, y) => y.pct - x.pct || y.answered - x.answered)
      .slice(0, 20),
    programs: [...progs.values()]
      .map((p) => ({ ...p, pctStuck: pct(p.stuck, p.tried), avgFails: p.tried ? Math.round((p.fails / p.tried) * 10) / 10 : 0, reports: openReports[p.id] ?? 0 }))
      .sort((x, y) => y.stuck - x.stuck || y.avgFails - x.avgFails)
      .slice(0, 15),
    puzzles: [...puzzles.values()]
      .filter((p) => p.solved >= 3)
      .map((p) => ({ ...p, avg: Math.round((p.mistakes / p.solved) * 10) / 10, reports: openReports[p.id] ?? 0 }))
      .sort((x, y) => y.avg - x.avg)
      .slice(0, 15),
  };
}

/** Everything as one JSON file (passwords are never included). */
async function sendBackup(req, res, who) {
  const data = await store.backup();
  audit(req, 'backup.download', { ...who, details: Object.fromEntries(Object.entries(data).map(([k, v]) => [k, v.length])) });
  const body = JSON.stringify({ app: 'Step2Code', exportedAt: new Date().toISOString(), storage: store.kind.split(' ')[0], note: 'Passwords are not included (they stay in Supabase Auth).', ...data }, null, 1);
  res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Content-Disposition': `attachment; filename="step2code-backup-${new Date().toISOString().slice(0, 10)}.json"` });
  return res.end(body);
}

function send(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(body));
}
const fail = (res, status, error) => send(res, status, { error });

function readBody(req, limit = 512 * 1024) {
  return new Promise((ok, bad) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > limit) {
        bad(Object.assign(new Error('Request too large'), { status: 413, public: true }));
        req.destroy();
      } else chunks.push(c);
    });
    req.on('end', () => {
      if (!chunks.length) return ok({});
      try {
        ok(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        bad(Object.assign(new Error('Invalid JSON'), { status: 400, public: true }));
      }
    });
    req.on('error', bad);
  });
}

/** The visitor's real IP. The first X-Forwarded-For entry can be faked by the visitor, so use the one added by the host. */
// Cloudflare sets cf-connecting-ip itself (a visitor cannot fake it there), so trust it only behind Cloudflare:
// on Render, or when TRUST_CLOUDFLARE=1. Anywhere else a visitor could send a fake one to dodge the login locks.
const TRUST_CF = process.env.TRUST_CLOUDFLARE ? process.env.TRUST_CLOUDFLARE === '1' : !!process.env.RENDER;
function clientIp(req) {
  const cf = TRUST_CF && req.headers['cf-connecting-ip'];
  if (cf) return String(cf);
  const xff = String(req.headers['x-forwarded-for'] ?? '')
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean);
  return xff[xff.length - 1] ?? req.socket.remoteAddress ?? '?';
}

// rate limit for sign-in, sign-up and password pages: 120 tries per minute per IP.
// A whole college lab shares ONE internet address, so this must let a full class log in together.
// Guessing one student's password is stopped by the per-email lock below (5 wrong tries), not by this.
const PER_IP_PER_MIN = 120;
const hits = new Map();
function limited(req) {
  const ip = clientIp(req);
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < 60_000)) hits.delete(k);
  return list.length > PER_IP_PER_MIN;
}

// error reports from visitors who are not signed in: 3 a minute per IP, 60 an hour in all, the same message once per 10 minutes
const visitorReports = { ip: new Map(), hour: [], seen: new Map() };
function visitorReportOk(ip, message) {
  const now = Date.now();
  const mine = (visitorReports.ip.get(ip) ?? []).filter((t) => now - t < 60_000);
  visitorReports.hour = visitorReports.hour.filter((t) => now - t < 3600e3);
  if (now - (visitorReports.seen.get(message) ?? 0) < 600e3 || mine.length >= 3 || visitorReports.hour.length >= 60) return false;
  mine.push(now);
  visitorReports.ip.set(ip, mine);
  visitorReports.hour.push(now);
  visitorReports.seen.set(message, now);
  if (visitorReports.ip.size > 5000) visitorReports.ip.clear();
  if (visitorReports.seen.size > 2000) visitorReports.seen.clear();
  return true;
}

// account lockout: 5 wrong passwords for one email (any IP) lock that email for 15 minutes.
// Keyed by the typed email, so the answer is the same whether or not the account exists.
const LOCK_TRIES = 5;
const LOCK_MS = 15 * 60_000;
const fails = new Map();
const lockKey = (role, email) => `${role}:${email}`;
/** Minutes left on a lock, or 0. */
// Also per internet address (IP): 100 wrong logins from one IP in 15 minutes, whatever emails were typed, pause that IP for 15 minutes.
// This stops someone trying one password against many different emails, but is high enough that a lab of
// students who share one address (and sometimes mistype) is not locked out together.
const IP_TRIES = 100;
const ipKey = (req) => `ip:${clientIp(req)}`;
const triesFor = (key) => (key.startsWith('ip:') ? IP_TRIES : LOCK_TRIES);
function lockedFor(key) {
  const now = Date.now();
  const list = (fails.get(key) ?? []).filter((t) => now - t < LOCK_MS);
  if (list.length) fails.set(key, list);
  else fails.delete(key);
  return list.length >= triesFor(key) ? Math.max(1, Math.ceil((list[0] + LOCK_MS - now) / 60_000)) : 0;
}
function noteFail(key) {
  fails.set(key, [...(fails.get(key) ?? []), Date.now()].slice(-triesFor(key)));
  if (fails.size > 20000) for (const k of fails.keys()) if (!lockedFor(k)) fails.delete(k);
}

// Same rules as src/lib/validate.ts (the forms check first; these are the real checks).
const EMAIL = /^[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/;
const emailOk = (e) => EMAIL.test(e) && !/\.\.|^\.|\.@|@-|-\./.test(e);
const clean = (s, max = 80) => String(s ?? '').trim().slice(0, max);

/** What is wrong with a new password, or null. Same rule for sign-up, reset, profile and admin resets (not for logging in). */
function passwordProblem(pw, label = 'The password') {
  if (pw.length < 8) return `${label} is too short: it needs at least 8 characters.`;
  if (pw.length > 12) return `${label} is too long: use at most 12 characters.`;
  if (!pw.trim()) return `${label} cannot be only spaces.`;
  if (!/[A-Za-z]/.test(pw) || !/\d/.test(pw)) return `${label} needs at least one letter and one number.`;
  return null;
}

/** What is wrong with a person's name, or null: only letters, spaces, dots, hyphens and apostrophes, at least 2 letters. */
function nameProblem(name) {
  if (!name) return 'Please enter your full name.';
  if (/\d/.test(name)) return 'The name cannot have numbers.';
  if (!/^[\p{L}\p{M} .'-]+$/u.test(name)) return "The name can only have letters, spaces, dots ( . ), hyphens ( - ) and apostrophes ( ' ).";
  if ((name.match(/\p{L}/gu) ?? []).length < 2) return 'Please enter your full name (at least 2 letters).';
  if (name.length > 60) return 'The name is too long: use at most 60 characters.';
  return null;
}

/** Checks and tidies the fields of a new account. Throws a message the user can read. */
function accountFields(b, { needPassword = true } = {}) {
  const f = { name: clean(b.name), email: clean(b.email, 120).toLowerCase(), college: clean(b.college, 120), year: clean(b.year, 4), department: clean(b.department, 40) };
  f.name = f.name.replace(/\s+/g, ' ');
  const nameErr = nameProblem(f.name);
  if (nameErr) throw pubErr(400, nameErr);
  if (!emailOk(f.email)) throw pubErr(400, 'Please enter a valid email address, like name@gmail.com.');
  if (needPassword) {
    const pw = String(b.password ?? '');
    const pwErr = passwordProblem(pw);
    if (pwErr) throw pubErr(400, pwErr);
    f.password = pw;
  }
  return f;
}
const SUMMARY_KEYS = ['xp', 'lessons', 'problems', 'logic', 'debug', 'streak', 'quizAnswered', 'quizWrong', 'module'];
const num = (v, max) => Math.min(max, Math.max(0, Math.round(Number(v) || 0)));
/** The short progress summary the admin sees (Students and Class insights): only known keys, numbers in a sane range. */
const cleanSummary = (s) => {
  const out = Object.fromEntries(SUMMARY_KEYS.map((k) => [k, num(s?.[k], 1_000_000)]));
  // quiz mistakes still to fix, by module number ("1".."40")
  const fix = {};
  if (s?.fix && typeof s.fix === 'object') for (const [k, v] of Object.entries(s.fix).slice(0, 40)) if (/^\d{1,2}$/.test(k) && num(v, 1000) > 0) fix[k] = num(v, 1000);
  out.fix = fix;
  return out;
};

// ---------------------------------------------------------------------------
// API
// ---------------------------------------------------------------------------

async function api(req, res, url) {
  const path = url.pathname;
  const method = req.method;
  const role = url.searchParams.get('role') === 'admin' ? 'admin' : 'student';

  // UptimeRobot calls this every 5 minutes: it keeps Render awake AND touches the database,
  // so the free Supabase project never pauses. Answers 503 when the database is down, so you get an alert.
  if (path === '/api/health') {
    if (Date.now() - health.at > 30_000) {
      const t0 = Date.now();
      try {
        await store.ping();
        health = { at: Date.now(), ok: true, dbMs: Date.now() - t0 };
      } catch (e) {
        health = { at: Date.now(), ok: false, dbMs: Date.now() - t0 };
        recordError('server', `health check: database not answering (${e.message})`, { path });
      }
    }
    return send(res, health.ok ? 200 : 503, { ok: health.ok, storage: store.kind.split(' ')[0], db: health.ok ? 'up' : 'down', dbMs: health.dbMs, checkedAt: new Date(health.at).toISOString() });
  }
  if (path === '/api/settings' && method === 'GET') return send(res, 200, await publicSettings());

  // ----- auth
  if (path === '/api/auth/register' && method === 'POST') {
    if (limited(req)) return fail(res, 429, 'Too many tries. Wait a minute and try again.');
    const b = await readBody(req);
    const r = b.role === 'admin' ? 'admin' : 'student';
    const f = accountFields(b);
    if (b.consent !== true) return fail(res, 400, 'Please accept the Terms of Use and Privacy Policy to create an account.');
    if (r === 'admin' && clean(b.inviteCode) !== ADMIN_INVITE) {
      audit(req, 'admin.register_denied', { role: 'visitor', email: f.email, details: { reason: 'wrong invite code' } });
      return fail(res, 403, 'The admin invite code is not correct. Ask the platform owner for it.');
    }
    const user = await store.register({ role: r, ...f });
    audit(req, 'register', { user, details: { consent: LEGAL_VERSION, college: f.college } });
    startSession(res, req, user);
    return send(res, 201, { user: publicUser(user) });
  }

  if (path === '/api/auth/login' && method === 'POST') {
    if (limited(req)) return fail(res, 429, 'Too many tries. Wait a minute and try again.');
    const b = await readBody(req);
    const r = b.role === 'admin' ? 'admin' : 'student';
    const email = clean(b.email, 120).toLowerCase();
    const key = lockKey(r, email);
    const ipWait = lockedFor(ipKey(req));
    if (ipWait) {
      audit(req, 'login.ip_locked', { role: r, email });
      return fail(res, 429, `Too many wrong logins from this network (Wi-Fi). Try again in ${ipWait} minute${ipWait === 1 ? '' : 's'}.`);
    }
    const wait = lockedFor(key);
    if (wait) {
      audit(req, 'login.locked', { role: r, email });
      return fail(res, 429, `Too many wrong passwords for this account. Try again in ${wait} minute${wait === 1 ? '' : 's'}, or reset your password.`);
    }
    const user = await store.login({ role: r, email, password: String(b.password ?? '') });
    const demoOff = user?.demo && !(await demoAllowed(r));
    if (!user || demoOff) {
      noteFail(key);
      noteFail(ipKey(req));
      audit(req, 'login.fail', { role: r, email });
      const left = LOCK_TRIES - (fails.get(key)?.length ?? 0);
      const base = r === 'admin' ? 'Wrong admin email or password.' : 'Wrong email or password.';
      if (left <= 0) return fail(res, 429, `${base} This account is now locked for 15 minutes. Try again later, or reset your password.`);
      return fail(res, 401, left <= 2 ? `${base} ${left} ${left === 1 ? 'try' : 'tries'} left before this account is locked for 15 minutes.` : base);
    }
    fails.delete(key);
    audit(req, 'login.ok', { user });
    await store.touch(user.id);
    startSession(res, req, user);
    return send(res, 200, { user: publicUser(user) });
  }

  if (path === '/api/auth/demo' && method === 'POST') {
    const b = await readBody(req);
    const r = b.role === 'admin' ? 'admin' : 'student';
    if (!(await demoAllowed(r))) return fail(res, 403, `The demo ${r} account is switched off on this site.`);
    if (r === 'admin' && DEMO_ADMIN_PASSWORD) {
      if (limited(req)) return fail(res, 429, 'Too many tries. Wait a minute and try again.');
      if (!samePassword(b.password ?? '', DEMO_ADMIN_PASSWORD)) {
        audit(req, 'login.demo_denied', { role: 'visitor', email: 'demo admin', details: { reason: 'wrong demo admin password' } });
        return fail(res, 401, 'Wrong password for the demo admin.');
      }
    }
    const user = await store.demoUser(r);
    if (!user) return fail(res, 404, 'The demo account was removed.');
    audit(req, 'login.demo', { user });
    await store.touch(user.id);
    startSession(res, req, user);
    return send(res, 200, { user: publicUser(user) });
  }

  // ----- forgot password: no email is sent. The request goes to the admin, who sets a new password
  // (Admin → Students → Password help) and emails it to the student personally.
  if (path === '/api/auth/forgot' && method === 'POST') {
    if (limited(req)) return fail(res, 429, 'Too many tries. Wait a minute and try again.');
    const b = await readBody(req);
    const email = clean(b.email, 120).toLowerCase();
    if (!emailOk(email)) return fail(res, 400, 'Please enter a valid email address, like name@gmail.com.');
    const student = await store.findStudentByEmail(email);
    if (student && !student.demo) {
      await store.addPasswordRequest(student.id, email);
      audit(req, 'password.help_request', { role: 'visitor', email, target: email });
    } else {
      audit(req, 'password.help_request_unknown', { role: 'visitor', email, details: { reason: student ? 'demo account' : 'no student with this email' } });
    }
    // the same answer whether or not the email exists, so nobody can test which emails have accounts
    return send(res, 200, { ok: true });
  }
  if (path === '/api/auth/reset' && method === 'POST') {
    if (limited(req)) return fail(res, 429, 'Too many tries. Wait a minute and try again.');
    const b = await readBody(req);
    const password = String(b.password ?? '');
    const pwErr = passwordProblem(password);
    if (pwErr) return fail(res, 400, pwErr);
    const user = await store.resetWithToken(String(b.accessToken ?? ''), password);
    if (user?.email) fails.delete(lockKey(user.role, String(user.email).toLowerCase()));
    if (user?.id) await endSessions(await store.getUser(user.id));
    audit(req, 'password.reset', { user });
    return send(res, 200, { ok: true, role: user?.role ?? 'student' });
  }

  // ----- public: is this certificate real? (the QR code on every certificate opens /verify/<id>)
  {
    const m = /^\/api\/verify\/(S2C-[A-Z0-9]{3}-[A-Z0-9]{6})$/.exec(path);
    if (m && method === 'GET') {
      if (limited(req)) return fail(res, 429, 'Too many tries. Wait a minute and try again.');
      const r = await store.getRecord('certificate', m[1]);
      if (!r || r.status !== 'valid') return send(res, 200, { valid: false });
      return send(res, 200, { valid: true, certificate: certOut(r) });
    }
    if (path.startsWith('/api/verify/')) return send(res, 200, { valid: false });
  }

  // ----- errors that happen in a student's browser (for the admin's System page)
  if (path === '/api/log/client' && method === 'POST') {
    if (limited(req)) return send(res, 200, { ok: false });
    const b = await readBody(req, 16 * 1024);
    const u = (await sessionUser(req, 'student')) ?? (await sessionUser(req, 'admin'));
    if (!u && !visitorReportOk(clientIp(req), clean(b.message, 500))) return send(res, 200, { ok: false });
    recordError('client', clean(b.message, 500), { url: clean(b.url, 300), stack: clean(b.stack, 1500), email: u?.email, role: u?.role ?? 'visitor', ip: clientIp(req) });
    return send(res, 200, { ok: true });
  }

  if (path === '/api/auth/logout' && method === 'POST') {
    await endSessions(await sessionUser(req, role));
    setCookie(res, req, COOKIE[role], '', 0);
    return send(res, 200, { ok: true });
  }

  if (path === '/api/auth/me' && method === 'GET') {
    const u = await sessionUser(req, role);
    // someone who keeps using the site stays signed in: once a day the 7-day cookie is renewed
    if (u) {
      const t = readToken(cookies(req)[COOKIE[role]]);
      if (!t?.iat || Date.now() - t.iat > 86400e3) startSession(res, req, u);
    }
    // not signed in is a normal answer, not an error (a 401 here would put a red line in every visitor's console)
    if (!u) return send(res, 200, { user: null });
    const resetAt = u.role === 'student' ? resetAtOf((await store.getProgress(u.id))?.blob) : 0;
    return send(res, 200, { user: { ...publicUser(u), stepUnlock: stepUnlockFor(u, await store.getSettings()), resetAt }, settings: await publicSettings() });
  }

  // ----- student only
  if (path.startsWith('/api/me/') || path.startsWith('/api/pay/')) {
    const u = await sessionUser(req, 'student');
    if (!u) return fail(res, 401, 'Please log in as a student.');

    // The demo student is ONE account shared by many visitors: its progress stays in each visitor's own browser,
    // so two people trying the demo at once never overwrite or mix each other's work.
    if (path === '/api/me/progress' && method === 'GET') return send(res, 200, u.demo ? { blob: null, summary: {} } : await store.getProgress(u.id));
    if (path === '/api/me/progress' && method === 'PUT') {
      // room for 40 saved programs of up to 20,000 characters each, plus progress
      const b = await readBody(req, 2 * 1024 * 1024);
      if (typeof b.blob !== 'object' || b.blob === null || Array.isArray(b.blob)) return fail(res, 400, 'Missing progress.');
      if (u.demo) return send(res, 200, { ok: true, demo: true });
      const serverReset = resetAtOf((await store.getProgress(u.id))?.blob);
      if (serverReset > resetAtOf(b.blob)) return send(res, 409, { error: 'Your progress was reset by your teacher.', resetAt: serverReset });
      await store.putProgress(u.id, b.blob, cleanSummary(b.summary));
      await store.touch(u.id);
      return send(res, 200, { ok: true });
    }

    // ----- certificates: the ones this student has, and which more they have earned
    if (path === '/api/me/certificates' && method === 'GET') {
      const [mine, prog] = await Promise.all([store.listRecords('certificate', { userId: u.id }), u.demo ? null : store.getProgress(u.id)]);
      const earned = u.demo ? { modules: [], course: false } : earnedFrom(prog?.blob);
      return send(res, 200, { certificates: mine.map(certOut), earned, modules: COURSE_MAP.map((x) => ({ number: x.number, title: x.title, lessons: x.lessons.length })), ready: COURSE_MAP.length > 0, missing: !!mine.missing, demo: !!u.demo });
    }
    if (path === '/api/me/certificates/claim' && method === 'POST') {
      if (u.demo) return fail(res, 400, 'The demo account cannot get certificates. Create your own free account to earn yours.');
      if (!COURSE_MAP.length) return fail(res, 503, 'Certificates are not ready on this server yet. Please try again later.');
      const b = await readBody(req);
      const kind = b.kind === 'course' ? 'course' : 'module';
      const mod = kind === 'module' ? COURSE_MAP.find((x) => x.number === Number(b.moduleNo)) : null;
      if (kind === 'module' && !mod) return fail(res, 400, 'Unknown module.');
      // the server checks the saved progress itself: the browser cannot just ask for a certificate
      const prog = await store.getProgress(u.id);
      const earned = earnedFrom(prog?.blob);
      if (kind === 'module' ? !earned.modules.includes(mod.number) : !earned.course) return fail(res, 400, kind === 'module' ? `Finish every lesson in Module ${mod.number} first. If you just finished, wait 15 seconds for your progress to save, then try again.` : 'Finish every module first.');
      const mine = await store.listRecords('certificate', { userId: u.id });
      const have = mine.find((r) => r.data.kind === kind && (kind === 'course' || r.data.moduleNo === mod.number));
      if (have) return send(res, 200, { certificate: certOut(have) });
      const lessons = COURSE_MAP.reduce((n, x) => n + x.lessons.length, 0);
      const data =
        kind === 'module'
          ? { kind, moduleNo: mod.number, name: u.name, subject: `Module ${mod.number} · ${mod.title}`, detail: `${mod.lessons.length} interactive lessons, practice problems and the module quiz, completed on Step2Code` }
          : { kind, moduleNo: null, name: u.name, subject: COURSE_TITLE, detail: `All ${COURSE_MAP.length} modules · ${lessons} lessons · practice problems, quizzes and Bug Hunt` };
      const r = await store.addRecord('certificate', { id: certId(kind, mod?.number ?? 0), userId: u.id, status: 'valid', data });
      audit(req, 'certificate.issued', { user: u, target: r.id, details: { subject: data.subject } });
      return send(res, 201, { certificate: certOut(r) });
    }

    // ----- the teacher's assignments for this student (the browser works out what is done from its own progress)
    if (path === '/api/me/assignments' && method === 'GET') {
      const list = await store.listRecords('assignment', { status: 'active' });
      return send(res, 200, { assignments: list.filter((r) => assignFor(r, u)).map(assignOut), missing: !!list.missing });
    }

    // ----- "Report a problem" on a lesson, quiz question, program, Bug Hunt or puzzle (10 an hour per student)
    if (path === '/api/me/report' && method === 'POST') {
      const b = await readBody(req, 8 * 1024);
      const kind = REPORT_KINDS.includes(b.kind) ? b.kind : null;
      const reason = REPORT_REASONS.includes(b.reason) ? b.reason : null;
      const page = clean(b.page, 200);
      if (!kind || !reason || !/^\/(app|learn)(\/|$)/.test(page)) return fail(res, 400, 'Choose what is wrong, then send again.');
      const now = Date.now();
      const mine = (reportHits.get(u.id) ?? []).filter((t) => now - t < 3600e3);
      if (mine.length >= 10) return fail(res, 429, 'Thanks! You have sent many reports this hour. Please try again a little later.');
      reportHits.set(u.id, [...mine, now]);
      const data = { kind, reason, note: clean(b.note, 300), target: clean(b.target, 120), title: clean(b.title, 160), page, name: u.name, email: u.email, demo: !!u.demo };
      await store.addRecord('report', { userId: u.id, status: 'open', data });
      audit(req, 'report.sent', { user: u, target: data.title || page, details: { kind, reason } });
      return send(res, 201, { ok: true });
    }

    // ----- the student's own profile: name, college, department and year (email and plan are not theirs to change here)
    if (path === '/api/me/profile' && method === 'PUT') {
      if (limited(req)) return fail(res, 429, 'Too many tries. Wait a minute and try again.');
      if (u.demo) return fail(res, 400, 'The demo account cannot be changed. Create your own free account to save your details.');
      const b = await readBody(req);
      const f = { name: clean(b.name).replace(/\s+/g, ' '), college: clean(b.college, 120), department: clean(b.department, 40), year: clean(b.year, 4) };
      const nameErr = nameProblem(f.name);
      if (nameErr) return fail(res, 400, nameErr);
      if (f.year && !/^[1-5]$/.test(f.year)) return fail(res, 400, 'Choose your year of study.');
      const user = await store.updateProfile(u.id, f);
      audit(req, 'profile.update', { user: u, details: { college: f.college, department: f.department, year: f.year } });
      return send(res, 200, { user: publicUser({ ...u, ...user }) });
    }
    if (path === '/api/me/password' && method === 'POST') {
      if (limited(req)) return fail(res, 429, 'Too many tries. Wait a minute and try again.');
      if (u.demo) return fail(res, 400, 'The demo account password cannot be changed.');
      const b = await readBody(req);
      const current = String(b.current ?? '');
      const next = String(b.password ?? '');
      const key = lockKey('student', String(u.email).toLowerCase());
      const wait = lockedFor(key);
      if (wait) return fail(res, 429, `Too many wrong passwords. Try again in ${wait} minute${wait === 1 ? '' : 's'}.`);
      const ok = await store.login({ role: 'student', email: u.email, password: current }).catch(() => null);
      if (!ok || ok.id !== u.id) {
        noteFail(key);
        return fail(res, 400, 'Your current password is not correct.');
      }
      const pwErr = passwordProblem(next, 'The new password');
      if (pwErr) return fail(res, 400, pwErr);
      if (next === current) return fail(res, 400, 'The new password must be different from the current one.');
      await store.setPassword(u.id, next);
      fails.delete(key);
      await endSessions(u);
      startSession(res, req, u); // this device stays signed in; every other device is logged out
      audit(req, 'password.change', { user: u });
      return send(res, 200, { ok: true });
    }

    // what a plan costs this student now (new, renew or upgrade) and until when it would last
    if (path === '/api/pay/quote' && method === 'GET') {
      const plan = url.searchParams.get('plan') === 'premium' ? 'premium' : 'basic';
      const q = quote((await store.getSettings()).prices, u, plan);
      if (!q) return fail(res, 400, 'Your Premium plan already includes Basic.');
      const st = await store.getSettings();
      const pending = (await store.listPayments({ userId: u.id, status: 'pending', limit: 1 }))[0] ?? null;
      return send(res, 200, { plan, ...q, months: PLAN_MONTHS, payments: FEATURES.demoPayments, upi: st.upi?.id ? { id: st.upi.id, name: st.upi.name || 'Step2Code' } : null, pending });
    }

    // ----- pay by UPI: the student pays from their UPI app, types the UTR, and the admin approves
    if (path === '/api/pay/request' && method === 'POST') {
      if (limited(req)) return fail(res, 429, 'Too many tries. Wait a minute and try again.');
      const b = await readBody(req);
      const plan = b.plan === 'premium' ? 'premium' : 'basic';
      const utr = String(b.utr ?? '').replace(/\s+/g, '');
      if (!/^\d{12}$/.test(utr)) return fail(res, 400, 'The UTR is the 12-digit number in your UPI app (open the payment, look for "UTR" or "UPI Ref No").');
      const st = await store.getSettings();
      if (!st.upi?.id) return fail(res, 403, 'UPI payment is not set up yet. Ask your admin to activate your plan.');
      const q = quote(st.prices, u, plan);
      if (!q) return fail(res, 400, 'Your Premium plan already includes Basic.');
      if ((await store.listPayments({ userId: u.id, status: 'pending', limit: 1 })).length) return fail(res, 409, 'You already have a payment waiting for approval. Wait for it, or cancel it first.');
      if (await store.utrTaken(utr)) return fail(res, 409, 'This UTR number was already used. Check the 12-digit number in your UPI app.');
      const r = await store.createPaymentRequest({ userId: u.id, plan, amount: q.amount, from: effectivePlan(u), utr });
      audit(req, 'payment.request', { user: u, details: { plan, amount: q.amount, utr, kind: q.kind } });
      return send(res, 201, { request: r });
    }
    if (path === '/api/pay/requests' && method === 'GET') return send(res, 200, { requests: await store.listPayments({ userId: u.id, limit: 10 }) });
    if (path === '/api/pay/request/cancel' && method === 'POST') {
      const b = await readBody(req);
      const r = await store.getPayment(String(b.id ?? ''));
      if (!r || r.userId !== u.id) return fail(res, 404, 'Request not found.');
      if (r.status !== 'pending') return fail(res, 400, 'Only a request that is still waiting can be cancelled.');
      await store.decidePayment(r.id, { status: 'failed', note: 'Cancelled by the student', by: u.email });
      audit(req, 'payment.cancel', { user: u, details: { utr: r.utr, plan: r.plan, amount: r.amount } });
      return send(res, 200, { ok: true });
    }
    // demo payments: an order, then a confirmation. Replace confirm with a Razorpay signature check for real money.
    if (path === '/api/pay/order' && method === 'POST') {
      if (!FEATURES.demoPayments) return fail(res, 403, 'Online payment is not switched on yet. Ask your admin to activate your plan.');
      const b = await readBody(req);
      const plan = b.plan === 'premium' ? 'premium' : 'basic';
      const q = quote((await store.getSettings()).prices, u, plan);
      if (!q) return fail(res, 400, 'Your Premium plan already includes Basic.');
      const order = await store.createOrder({ userId: u.id, plan, amount: q.amount, from: effectivePlan(u) });
      return send(res, 201, { order: { ...order, validUntil: q.validUntil, kind: q.kind } });
    }
    if (path === '/api/pay/confirm' && method === 'POST') {
      if (!FEATURES.demoPayments) return fail(res, 403, 'Online payment is not switched on yet. Ask your admin to activate your plan.');
      const b = await readBody(req);
      const order = await store.getOrder(String(b.orderId ?? ''), u.id);
      if (!order) return fail(res, 404, 'Order not found.');
      if (order.status === 'paid') return send(res, 200, { order, user: publicUser(u) });
      const q = quote((await store.getSettings()).prices, u, order.plan);
      if (!q) return fail(res, 400, 'Your Premium plan already includes Basic.');
      const paid = await store.markPaid(order.id, q.validUntil);
      const user = await store.setPlan(u.id, order.plan, q.validUntil);
      audit(req, 'payment.paid', { user: u, details: { plan: order.plan, amount: order.amount, kind: q.kind, validUntil: q.validUntil, orderId: order.id } });
      return send(res, 200, { order: paid, user: publicUser(user) });
    }
    if (path === '/api/pay/history' && method === 'GET') return send(res, 200, { payments: await store.paidPayments(u.id) });
  }

  // ----- automatic backup to Google Drive: a Google Apps Script in the owner's Google account calls this
  // every day with the secret BACKUP_TOKEN (set in Render). No token set = this address does not exist.
  if (path === '/api/backup/auto' && method === 'GET') {
    const want = process.env.BACKUP_TOKEN ?? '';
    const got = String(req.headers['x-backup-token'] ?? '');
    if (want.length < 24) return fail(res, 404, 'Not found.');
    if (limited(req)) return fail(res, 429, 'Too many tries. Wait a minute and try again.');
    if (!samePassword(got, want)) {
      audit(req, 'backup.auto_denied', { role: 'visitor', details: { reason: 'wrong backup token' } });
      return fail(res, 401, 'Wrong backup token.');
    }
    return sendBackup(req, res, { role: 'system', email: 'auto backup (Google Drive)' });
  }

  // ----- admin only
  if (path.startsWith('/api/admin/')) {
    const a = await sessionUser(req, 'admin');
    if (!a) return fail(res, 401, 'Please log in as an admin.');

    // which help tours this admin has already seen (kept on the server, so a new or private window does not show them again)
    if (path === '/api/admin/me/tours') {
      const cur = (await store.getProgress(a.id))?.blob ?? {};
      if (method === 'GET') return send(res, 200, { seen: JSON.parse(cur['s2c-tours:admin'] ?? '[]') });
      if (method === 'PUT') {
        const b = await readBody(req);
        const seen = Array.isArray(b.seen) ? b.seen.filter((x) => typeof x === 'string').slice(0, 50).map((x) => x.slice(0, 60)) : [];
        await store.putProgress(a.id, { ...cur, 's2c-tours:admin': JSON.stringify(seen) }, {});
        return send(res, 200, { seen });
      }
    }

    // The demo admin (anyone with the demo admin password) can only look: no changes, no backup download,
    // and real students' names, emails, phone numbers, UTRs and IPs are hidden in every answer.
    if (a.demo) {
      if (method !== 'GET' || path === '/api/admin/backup') {
        audit(req, 'demo_admin.blocked', { user: a, target: path, details: { method } });
        return fail(res, 403, 'This is the demo admin: you can look around, but changes and downloads are switched off. Log in with a real admin account to do this.');
      }
      const people = new Set((await store.listStudents()).filter((x) => !x.demo && x.name).map((x) => x.name));
      const end = res.end.bind(res);
      res.end = (body, ...rest) => {
        if (typeof body === 'string' && body.startsWith('{')) {
          try {
            body = JSON.stringify(demoMask(JSON.parse(body), people));
          } catch {
            /* not JSON: send as it is */
          }
        }
        return end(body, ...rest);
      };
    }

    if (path === '/api/admin/overview' && method === 'GET') {
      const [students, paid, settings] = await Promise.all([store.listStudents(), store.paidPayments(), publicSettings()]);
      const day = 86400e3;
      const names = Object.fromEntries(students.map((s) => [s.id, s.name]));
      const eff = students.map((s) => ({ ...s, plan: effectivePlan(s) }));
      return send(res, 200, {
        settings,
        counts: {
          students: students.length,
          free: eff.filter((s) => s.plan === 'free').length,
          basic: eff.filter((s) => s.plan === 'basic').length,
          premium: eff.filter((s) => s.plan === 'premium').length,
          expiringSoon: eff.filter((s) => s.plan !== 'free' && s.planExpiresAt && s.planExpiresAt - Date.now() < 7 * day).length,
          expired: students.filter((s) => s.plan !== 'free' && effectivePlan(s) === 'free').length,
          activeToday: students.filter((s) => Date.now() - (s.lastActive ?? 0) < day).length,
          activeWeek: students.filter((s) => Date.now() - (s.lastActive ?? 0) < 7 * day).length,
        },
        revenue: paid.reduce((s, p) => s + p.amount, 0),
        pendingPayments: (await store.listPayments({ status: 'pending', limit: 500 })).length,
        trend: (() => {
          // last 30 days, oldest first (India time, so a day matches the admin's calendar)
          const IST = 5.5 * 3600e3;
          const dayKey = (t) => new Date(t + IST).toISOString().slice(0, 10);
          const days = Array.from({ length: 30 }, (_, i) => dayKey(Date.now() - (29 - i) * day));
          const signups = Object.fromEntries(days.map((d) => [d, 0]));
          const money = Object.fromEntries(days.map((d) => [d, 0]));
          for (const st of students) if (dayKey(st.createdAt) in signups) signups[dayKey(st.createdAt)]++;
          for (const p of paid) if (p.paidAt && dayKey(p.paidAt) in money) money[dayKey(p.paidAt)] += p.amount;
          const since = (st) => Date.now() - (st.lastActive ?? 0);
          return {
            days,
            signups: days.map((d) => signups[d]),
            revenue: days.map((d) => money[d]),
            activity: {
              today: students.filter((st) => since(st) < day).length,
              week: students.filter((st) => since(st) >= day && since(st) < 7 * day).length,
              month: students.filter((st) => since(st) >= 7 * day && since(st) < 30 * day).length,
              idle: students.filter((st) => since(st) >= 30 * day).length,
            },
          };
        })(),
        payments: paid
          .slice(-8)
          .reverse()
          .map((p) => ({ ...p, name: names[p.userId] ?? '?' })),
      });
    }
    if (path === '/api/admin/students' && method === 'GET') {
      const st = await store.getSettings();
      return send(res, 200, { students: (await store.listStudents()).map((s) => ({ ...publicUser(s), lastActive: s.lastActive ?? 0, summary: s.summary ?? {}, unlockMode: unlockModeOf(s, st), stepUnlock: stepUnlockFor(s, st) })), unlock: { on: unlockOf(st).on, ready: st.unlockReady !== false } });
    }
    // ---- reset progress: one student, or every student (accounts, plans and saved programs stay)
    if (path === '/api/admin/reset-progress' && method === 'POST') {
      const b = await readBody(req);
      if (b.confirm !== 'RESET') return fail(res, 400, 'Type RESET to confirm.');
      const at = Date.now();
      const list = await store.listStudents();
      for (const s of list) await resetProgress(s.id, at);
      audit(req, 'progress.reset_all', { user: a, target: 'all students', details: { students: list.length } });
      return send(res, 200, { ok: true, students: list.length });
    }
    {
      const m = /^\/api\/admin\/students\/([\w-]+)\/reset-progress$/.exec(path);
      if (m && method === 'POST') {
        const stu = await store.getUser(m[1]);
        if (!stu || stu.role !== 'student') return fail(res, 404, 'Student not found.');
        await resetProgress(stu.id, Date.now());
        audit(req, 'progress.reset', { user: a, target: stu.email });
        return send(res, 200, { ok: true });
      }
    }
    // ---- step-by-step unlocking: main switch, and one student's exception
    if (path === '/api/admin/unlock' && method === 'PUT') {
      const b = await readBody(req);
      if (typeof b.on !== 'boolean') return fail(res, 400, 'Say on: true or on: false.');
      const st = await store.getSettings();
      await store.setSettings({ unlock: { ...unlockOf(st), on: b.on } });
      audit(req, 'settings.change', { user: a, target: 'unlock', details: { before: unlockOf(st).on, after: b.on } });
      return send(res, 200, { unlock: { on: b.on } });
    }
    {
      const m = /^\/api\/admin\/students\/([\w-]+)\/unlock$/.exec(path);
      if (m && method === 'PUT') {
        const b = await readBody(req);
        const mode = ['default', 'open', 'steps'].includes(b.mode) ? b.mode : null;
        if (!mode) return fail(res, 400, 'Choose default, open or steps.');
        const stu = await store.getUser(m[1]);
        if (!stu || stu.role !== 'student') return fail(res, 404, 'Student not found.');
        const st = await store.getSettings();
        const users = { ...unlockOf(st).users };
        if (mode === 'default') delete users[stu.id];
        else users[stu.id] = mode;
        await store.setSettings({ unlock: { ...unlockOf(st), users } });
        audit(req, 'student.unlock', { user: a, target: stu.email, details: { mode } });
        return send(res, 200, { unlockMode: mode, stepUnlock: stepUnlockFor(stu, { unlock: { ...unlockOf(st), users } }) });
      }
    }
    // ---- UPI payment requests
    if (path === '/api/admin/payments/count' && method === 'GET') {
      return send(res, 200, { pending: (await store.listPayments({ status: 'pending', limit: 500 })).length });
    }
    if (path === '/api/admin/payments' && method === 'GET') {
      const status = ['pending', 'paid', 'rejected', 'failed'].includes(url.searchParams.get('status')) ? url.searchParams.get('status') : undefined;
      const [list, students, st] = await Promise.all([store.listPayments({ status, limit: 300 }), store.listStudents(), store.getSettings()]);
      const by = Object.fromEntries(students.map((x) => [x.id, x]));
      return send(res, 200, {
        upiReady: st.upiReady !== false,
        upi: st.upi ?? { id: '', name: '' },
        prices: st.prices,
        payments: list.map((p) => {
          const stu = by[p.userId];
          // what this student would pay now (to warn when the plan or price changed after the request)
          const now = stu ? quote(st.prices, stu, p.plan) : null;
          return { ...p, student: stu ? { name: stu.name, email: stu.email, college: stu.college, plan: effectivePlan(stu), planExpiresAt: stu.planExpiresAt ?? null } : null, expectedNow: now?.amount ?? null };
        }),
      });
    }
    {
      const m = /^\/api\/admin\/payments\/([\w-]+)\/(approve|reject)$/.exec(path);
      if (m && method === 'POST') {
        const b = await readBody(req);
        const p = await store.getPayment(m[1]);
        if (!p) return fail(res, 404, 'Payment request not found.');
        if (p.status !== 'pending') return fail(res, 409, `This request was already ${p.status === 'paid' ? 'approved' : p.status === 'rejected' ? 'rejected' : 'cancelled'}.`);
        const stu = await store.getUser(p.userId);
        if (m[2] === 'reject') {
          const reason = clean(b.reason, 200) || 'Payment not found in our account.';
          const r = await store.decidePayment(p.id, { status: 'rejected', note: reason, by: a.email });
          if (!r) return fail(res, 409, 'Someone already decided this request. Refresh the page.');
          audit(req, 'payment.rejected', { user: a, target: stu?.email ?? p.userId, details: { plan: p.plan, amount: p.amount, utr: p.utr, reason } });
          return send(res, 200, { payment: r });
        }
        if (!stu) return fail(res, 404, 'This student account no longer exists. Reject the request instead.');
        const q = quote((await store.getSettings()).prices, stu, p.plan);
        if (!q) return fail(res, 400, 'This student already has Premium, which includes Basic. Reject the request and refund them.');
        const r = await store.decidePayment(p.id, { status: 'paid', validUntil: q.validUntil, by: a.email });
        if (!r) return fail(res, 409, 'Someone already decided this request. Refresh the page.');
        const user = await store.setPlan(stu.id, p.plan, q.validUntil);
        audit(req, 'payment.approved', { user: a, target: stu.email, details: { plan: p.plan, amount: p.amount, utr: p.utr, validUntil: q.validUntil } });
        return send(res, 200, { payment: r, student: publicUser(user) });
      }
    }

    // ---- audit log
    if (path === '/api/admin/audit' && method === 'GET') {
      const sp = url.searchParams;
      const r = await store.listAudit({ kind: sp.get('kind') || undefined, action: sp.get('action') || undefined, q: clean(sp.get('q'), 80) || undefined, limit: Number(sp.get('limit') ?? 200) });
      return send(res, 200, r);
    }
    // ---- monitoring
    if (path === '/api/admin/system' && method === 'GET') {
      const minute = Math.floor(Date.now() / 60000);
      const perMin = Array.from({ length: 60 }, (_, i) => metrics.perMinute.get(minute - 59 + i) ?? 0);
      let db;
      try {
        db = await store.stats();
      } catch (e) {
        db = { ok: false, error: e.message };
      }
      const mem = process.memoryUsage();
      return send(res, 200, {
        server: {
          startedAt: STARTED,
          uptimeSec: Math.round((Date.now() - STARTED) / 1000),
          node: process.version,
          memoryMB: Math.round(mem.rss / 1048576),
          heapMB: Math.round(mem.heapUsed / 1048576),
          requestsLastHour: perMin.reduce((x, y) => x + y, 0),
          perMinute: perMin,
          status: metrics.status,
          avgApiMs: metrics.apiCount ? Math.round(metrics.apiMs / metrics.apiCount) : 0,
          protectedFiles: Object.keys(GATES).length,
          production: PROD,
        },
        storage: store.kind.split(' ')[0],
        db,
        features: FEATURES,
        errors: recentErrors,
      });
    }
    // ---- backup: download everything as one JSON file
    if (path === '/api/admin/backup' && method === 'GET') {
      return sendBackup(req, res, { user: a });
    }

    // ---- problem reports from students
    if (path === '/api/admin/reports/count' && method === 'GET') {
      const list = await store.listRecords('report', { status: 'open', limit: 500 });
      return send(res, 200, { open: list.length, missing: !!list.missing });
    }
    if (path === '/api/admin/reports' && method === 'GET') {
      const status = ['open', 'fixed', 'ignored'].includes(url.searchParams.get('status')) ? url.searchParams.get('status') : 'open';
      const list = await store.listRecords('report', { status, limit: 500 });
      return send(res, 200, { reports: list.map((r) => ({ id: r.id, at: r.createdAt, status: r.status, ...r.data })), missing: !!list.missing });
    }
    {
      const m = /^\/api\/admin\/reports\/([\w-]+)$/.exec(path);
      if (m && method === 'PUT') {
        const b = await readBody(req);
        if (!['open', 'fixed', 'ignored'].includes(b.status)) return fail(res, 400, 'Choose open, fixed or ignored.');
        const r = await store.getRecord('report', m[1]);
        if (!r) return fail(res, 404, 'Report not found.');
        await store.updateRecord('report', r.id, { status: b.status, data: { ...r.data, closedBy: a.email, closedAt: Date.now() } });
        audit(req, 'report.' + b.status, { user: a, target: r.data.title || r.data.page });
        return send(res, 200, { ok: true });
      }
    }
    // ---- teacher assignments
    if (path === '/api/admin/assignments' && method === 'GET') {
      const [list, students, all] = await Promise.all([store.listRecords('assignment', { status: 'active' }), store.listStudents(), store.allProgress()]);
      const blobs = new Map(all.map((p) => [p.userId, p.blob]));
      const real = students.filter((s) => !s.demo);
      const out = list.map((r) => {
        const who = real.filter((s) => assignFor(r, s));
        let done = 0;
        let started = 0;
        for (const s of who) {
          const n = r.data.items.filter((it) => itemDone(blobs.get(s.id), it)).length;
          if (n === r.data.items.length) done++;
          else if (n > 0) started++;
        }
        return { ...assignOut(r), students: who.length, done, started };
      });
      // one entry per department, whatever the letter case students typed ("CSE" and "cse" are the same class)
      const depts = new Map();
      for (const s of real) {
        const d = String(s.department ?? '').trim();
        const k = d.toLowerCase();
        if (d && (!depts.has(k) || d === d.toUpperCase())) depts.set(k, d); // prefer the capital spelling (CSE over cse)
      }
      const departments = [...depts.values()].sort();
      return send(res, 200, { assignments: out, departments, missing: !!list.missing });
    }
    if (path === '/api/admin/assignments' && method === 'POST') {
      const b = await readBody(req, 16 * 1024);
      const title = clean(b.title, 100).replace(/\s+/g, ' ');
      if (title.length < 3) return fail(res, 400, 'Give the assignment a name (at least 3 letters).');
      const due = /^\d{4}-\d{2}-\d{2}$/.test(String(b.due ?? '')) ? b.due : '';
      const year = /^[1-5]$/.test(String(b.year ?? '')) ? String(b.year) : '';
      const department = clean(b.department, 40);
      const seen = new Set();
      const items = (Array.isArray(b.items) ? b.items : [])
        .map((x) => ({ t: x?.t === 'problem' ? 'problem' : x?.t === 'lesson' ? 'lesson' : null, id: String(x?.id ?? '') }))
        .filter((x) => x.t && /^[a-z0-9-]{1,80}$/.test(x.id) && (x.t !== 'lesson' || !LESSON_SET.size || LESSON_SET.has(x.id)) && !seen.has(x.t + x.id) && seen.add(x.t + x.id));
      if (!items.length) return fail(res, 400, 'Choose at least one lesson or problem.');
      if (items.length > 60) return fail(res, 400, 'Up to 60 items in one assignment. Split it into two.');
      const r = await store.addRecord('assignment', { userId: a.id, status: 'active', data: { title, note: clean(b.note, 400), items, due, year, department, by: a.name } });
      audit(req, 'assignment.create', { user: a, target: title, details: { items: items.length, year, department, due } });
      return send(res, 201, { assignment: assignOut(r) });
    }
    {
      const m = /^\/api\/admin\/assignments\/([\w-]+)$/.exec(path);
      if (m && method === 'GET') {
        const r = await store.getRecord('assignment', m[1]);
        if (!r || r.status !== 'active') return fail(res, 404, 'Assignment not found.');
        const [students, all] = await Promise.all([store.listStudents(), store.allProgress()]);
        const blobs = new Map(all.map((p) => [p.userId, p.blob]));
        const rows = students
          .filter((s) => !s.demo && assignFor(r, s))
          .map((s) => {
            const finished = r.data.items.filter((it) => itemDone(blobs.get(s.id), it)).map((it) => it.t + ':' + it.id);
            return { id: s.id, name: s.name, email: s.email, college: s.college ?? '', year: s.year ?? '', department: s.department ?? '', lastActive: s.lastActive ?? 0, finished };
          });
        return send(res, 200, { assignment: assignOut(r), rows });
      }
      if (m && method === 'DELETE') {
        const r = await store.getRecord('assignment', m[1]);
        if (!r) return fail(res, 404, 'Assignment not found.');
        await store.deleteRecord('assignment', r.id);
        audit(req, 'assignment.delete', { user: a, target: r.data.title });
        return send(res, 200, { ok: true });
      }
    }

    // ---- the hardest questions, programs and puzzles (worked out from every student's saved progress)
    if (path === '/api/admin/insights/hard' && method === 'GET') {
      const [all, students, reports] = await Promise.all([store.allProgress(), store.listStudents(), store.listRecords('report', { limit: 2000 })]);
      const real = new Set(students.filter((x) => !x.demo).map((x) => x.id));
      return send(res, 200, hardInsights(all.filter((p) => real.has(p.userId)), reports));
    }

    // ---- "forgot password" requests from students
    if (path === '/api/admin/password-requests' && method === 'GET') {
      const r = await store.listPasswordRequests();
      const rows = Array.isArray(r) ? r : r.rows;
      return send(res, 200, { requests: rows.map((x) => ({ id: x.id, at: x.at, student: publicUser(x.student) })), missing: !Array.isArray(r) && !!r.missing });
    }
    if (path === '/api/admin/password-requests/dismiss' && method === 'POST') {
      const b = await readBody(req);
      const s2 = await store.getUser(String(b.userId ?? ''));
      if (!s2 || s2.role !== 'student') return fail(res, 404, 'Student not found.');
      const n = await store.closePasswordRequests(s2.id, { status: 'dismissed', by: a.email });
      audit(req, 'password.help_dismiss', { user: a, target: s2.email });
      return send(res, 200, { ok: true, closed: n });
    }

    // ---- student CRUD
    if (path === '/api/admin/students' && method === 'POST') {
      const b = await readBody(req);
      const f = accountFields(b);
      const plan = ['basic', 'premium'].includes(b.plan) ? b.plan : 'free';
      const expires = expiryFrom(b, plan, null);
      let s = await store.register({ role: 'student', ...f });
      if (plan !== 'free') s = await store.setPlan(s.id, plan, expires);
      audit(req, 'student.create', { user: a, target: s.email, details: { plan, planExpiresAt: expires } });
      return send(res, 201, { student: { ...publicUser(s), lastActive: 0, summary: {} } });
    }
    const m = /^\/api\/admin\/students\/([\w-]+)(\/password)?$/.exec(path);
    if (m) {
      const s = await store.getUser(m[1]);
      if (!s || s.role !== 'student') return fail(res, 404, 'Student not found.');
      if (m[2] && method === 'POST') {
        const b = await readBody(req);
        const pw = String(b.password ?? '');
        const pwErr = passwordProblem(pw, 'The new password');
        if (pwErr) return fail(res, 400, pwErr);
        if (s.demo) return fail(res, 400, 'The demo account password cannot be changed.');
        await store.setPassword(s.id, pw);
        await endSessions(s);
        const closed = await store.closePasswordRequests(s.id, { status: 'done', by: a.email }).catch(() => 0);
        fails.delete(lockKey('student', String(s.email).toLowerCase())); // a locked-out student can log in with the new password at once
        audit(req, 'student.password_reset', { user: a, target: s.email, details: closed ? { helpRequest: 'done' } : {} });
        return send(res, 200, { ok: true });
      }
      if (m[2]) return fail(res, 404, 'Not found.');
      if (method === 'GET') {
        const [payments, progress] = await Promise.all([store.paidPayments(s.id), store.getProgress(s.id)]);
        return send(res, 200, { student: { ...publicUser(s), lastActive: s.lastActive ?? 0 }, payments: payments.slice().reverse(), summary: progress.summary ?? {} });
      }
      if (method === 'PUT') {
        const b = await readBody(req);
        if (b.plan !== undefined && !(await adminPasswordOk(a, b.adminPassword))) {
          audit(req, 'plan.change_denied', { user: a, target: s.email, details: { reason: b.adminPassword ? 'wrong admin password' : 'no admin password' } });
          return fail(res, 403, b.adminPassword ? 'That is not your admin password. Nothing was changed.' : 'Type your admin password to change a plan.');
        }
        let cur = s;
        const fields = {};
        for (const k of ['name', 'email', 'college', 'year', 'department']) if (b[k] !== undefined) fields[k] = b[k];
        if (Object.keys(fields).length) {
          const f = accountFields({ ...s, ...fields }, { needPassword: false });
          if (s.demo && f.email !== s.email) return fail(res, 400, 'The demo account email cannot be changed.');
          cur = await store.updateProfile(s.id, f);
        }
        if (b.plan !== undefined) {
          if (!['free', 'basic', 'premium'].includes(b.plan)) return fail(res, 400, 'Unknown plan.');
          cur = await store.setPlan(s.id, b.plan, expiryFrom(b, b.plan, cur));
        }
        const changed = Object.keys(fields).filter((k) => fields[k] !== s[k]);
        if (changed.length) audit(req, 'student.update', { user: a, target: s.email, details: { changed, ...(fields.email && fields.email !== s.email ? { newEmail: cur.email } : {}) } });
        if (b.plan !== undefined) audit(req, 'plan.change', { user: a, target: cur.email, details: { from: effectivePlan(s), to: b.plan, planExpiresAt: cur.planExpiresAt ?? null } });
        return send(res, 200, { student: { ...publicUser(cur), lastActive: cur.lastActive ?? 0 } });
      }
      if (method === 'DELETE') {
        if (s.demo) return fail(res, 400, 'The demo account cannot be deleted (the Demo student button uses it).');
        await store.deleteUser(s.id);
        audit(req, 'student.delete', { user: a, target: s.email, details: { name: s.name, plan: s.plan } });
        return send(res, 200, { ok: true });
      }
    }
    if (path === '/api/admin/settings' && method === 'PUT') {
      const b = await readBody(req);
      const patch = {};
      if (typeof b.paywall === 'boolean') patch.paywall = b.paywall;
      if (b.prices) {
        const basic = Math.round(Number(b.prices.basic));
        const premium = Math.round(Number(b.prices.premium));
        if (!(basic >= 1 && premium > basic && premium <= 100000)) return fail(res, 400, 'Prices must be whole rupees, and Premium must cost more than Basic.');
        patch.prices = { basic, premium };
      }
      if (b.upi) {
        const id = clean(b.upi.id, 100);
        const name = clean(b.upi.name, 50);
        if (id && !/^[A-Za-z0-9._-]{2,256}@[A-Za-z][A-Za-z0-9]{1,63}$/.test(id)) return fail(res, 400, 'That does not look like a UPI ID. It looks like name@okaxis or 9876543210@ybl.');
        patch.upi = { id, name };
      }
      if (typeof b.demoStudent === 'boolean') patch.demoStudent = b.demoStudent;
      if (typeof b.demoAdmin === 'boolean') {
        if (a.demo && !b.demoAdmin) return fail(res, 400, 'You are signed in as the demo admin. Log in with your own admin account to switch the demo admin off.');
        patch.demoAdmin = b.demoAdmin;
      }
      const before = await store.getSettings();
      await store.setSettings(patch);
      audit(req, 'settings.change', { user: a, target: 'settings', details: { before: { paywall: before.paywall, prices: before.prices, upi: before.upi?.id || null, demoStudent: before.demoStudent !== false, demoAdmin: before.demoAdmin !== false }, after: patch } });
      return send(res, 200, { settings: await publicSettings() });
    }
  }

  return fail(res, 404, 'Not found.');
}

// ---------------------------------------------------------------------------
// static files (the built React app) with SPA fallback
// ---------------------------------------------------------------------------

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.json': 'application/json', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8', '.webmanifest': 'application/manifest+json', '.mp3': 'audio/mpeg' };

// Content protection, step 2: paid content files (listed by the build in dist/content-gates.json)
// are sent only to a signed-in student whose plan includes them, or to everyone while "Paid content" is off.
// Certificates: the module → lessons list written by the build (scripts/prerender.mjs)
const COURSE_FILE = join(DIST, 'course-map.json');
const COURSE_MAP = existsSync(COURSE_FILE) ? JSON.parse(readFileSync(COURSE_FILE, 'utf8')) : [];
const CERT_ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O or 1/I: easy to read aloud and type
const certId = (kind, n) => `S2C-${kind === 'course' ? 'C00' : `M${String(n).padStart(2, '0')}`}-${Array.from(crypto.randomBytes(6), (x) => CERT_ABC[x % CERT_ABC.length]).join('')}`;
const COURSE_TITLE = 'C Programming: Basics to Trees';
/** Which certificates this student has earned, from their saved progress: module numbers, and whether the whole course is done. */
function earnedFrom(blob) {
  let done = [];
  try {
    done = JSON.parse(blob?.['s2c-progress-v1'] ?? '{}').done ?? [];
  } catch {
    done = [];
  }
  const set = new Set(done);
  const modules = COURSE_MAP.filter((m) => m.lessons.every((slug) => set.has(`lesson-${slug}`))).map((m) => m.number);
  return { modules, course: COURSE_MAP.length > 0 && modules.length === COURSE_MAP.length };
}
// Teacher assignments: a list of lessons and practice problems, for every student or one class (year and/or department)
const LESSON_SET = new Set(COURSE_MAP.flatMap((m) => m.lessons));
const parseJ = (v) => {
  try {
    return typeof v === 'string' ? JSON.parse(v) : v && typeof v === 'object' ? v : null;
  } catch {
    return null;
  }
};
/** Is one assignment item finished in this saved progress? lesson: marked done; problem: all 6 steps passed. */
function itemDone(blob, it) {
  if (it.t === 'lesson') return (parseJ(blob?.['s2c-progress-v1'])?.done ?? []).includes(`lesson-${it.id}`);
  return (parseJ(blob?.['s2c-problems-v1'])?.[it.id]?.done?.length ?? 0) >= 6;
}
const assignFor = (r, s) => (!r.data.year || String(s.year ?? '') === r.data.year) && (!r.data.department || String(s.department ?? '').trim().toLowerCase() === r.data.department.toLowerCase());
const assignOut = (r) => ({ id: r.id, at: r.createdAt, title: r.data.title, note: r.data.note ?? '', items: r.data.items ?? [], due: r.data.due ?? '', year: r.data.year ?? '', department: r.data.department ?? '', by: r.data.by ?? '' });

const certOut = (r) => ({ id: r.id, kind: r.data.kind, moduleNo: r.data.moduleNo ?? null, name: r.data.name, subject: r.data.subject, detail: r.data.detail, issuedAt: r.createdAt });

const GATES_FILE = join(DIST, 'content-gates.json');
const GATES = existsSync(GATES_FILE) ? JSON.parse(readFileSync(GATES_FILE, 'utf8')) : {};
async function mayDownload(req, need) {
  if (!(await store.getSettings()).paywall) return true;
  const u = await sessionUser(req, 'student');
  return !!u && PLAN_RANK[effectivePlan(u)] >= PLAN_RANK[need];
}

// The page addresses the app knows (the same shapes as the routes in src/App.tsx; ":" = any one part).
// Anything else still gets the app (so it can show its "Page not found" screen) but with status 404,
// so search engines and link checkers see a real 404. Keep this list in step with App.tsx.
const ROUTES = [
  '/', '/login', '/register', '/register/student', '/register/admin', '/forgot-password', '/reset-password',
  '/privacy', '/terms', '/refund', '/shipping', '/contact', '/learn', '/learn/:', '/shorts', '/shorts/:',
  '/app', '/app/learn', '/app/learn/skip/:', '/app/learn/review/:', '/app/learn/:', '/app/shorts', '/app/shorts/:',
  '/app/logic', '/app/logic/daily', '/app/logic/:',
  '/app/problems', '/app/problems/learn/:', '/app/problems/practice/:', '/app/problems/:',
  '/app/debug', '/app/debug/learn/:', '/app/debug/zoo', '/app/debug/zoo/:', '/app/debug/:',
  '/app/progress', '/app/profile', '/app/pricing', '/app/checkout/:', '/app/playground', '/app/playground/python', '/app/programs', '/app/cheatsheet', '/app/certificates', '/app/teacher',
  '/admin', '/admin/students', '/admin/insights', '/admin/pricing', '/admin/payments', '/admin/audit', '/admin/system', '/admin/reports', '/admin/assignments', '/verify/:',
];
const ROUTE_RE = new RegExp(`^(?:${ROUTES.map((r) => r.replace(/:/g, '[^/]+')).join('|')})/?$`);
const knownPage = (pathname) => ROUTE_RE.test(pathname);

async function serveStatic(req, res, url) {
  if (!existsSync(DIST)) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    return res.end('Frontend not built. Run: npm run build');
  }
  let file = normalize(join(DIST, decodeURIComponent(url.pathname)));
  if (!file.startsWith(DIST)) {
    res.writeHead(403);
    return res.end();
  }
  // a folder with a saved page (the free lessons, prerendered at build time for search engines) gets that page
  if (existsSync(file) && statSync(file).isDirectory() && existsSync(join(file, 'index.html'))) file = join(file, 'index.html');
  let status = 200;
  if (!existsSync(file) || statSync(file).isDirectory()) {
    // a missing file (an old /assets/… script, /favicon.png …) is a plain 404, never the HTML page
    if (extname(url.pathname)) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Not found');
    }
    if (!knownPage(url.pathname)) status = 404;
    file = join(DIST, 'index.html');
  }
  const rel = file.slice(DIST.length + 1).split('\\').join('/');
  if (rel === 'content-gates.json') {
    res.writeHead(404);
    return res.end();
  }
  const need = GATES[rel];
  if (need) {
    if (!(await mayDownload(req, need))) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'private, no-store' });
      return res.end(`This lesson is part of the ${need === 'premium' ? 'Premium' : 'Basic'} plan.`);
    }
  }
  // A page with no saved HTML of its own (/shorts/…, /contact, /login …) gets the app's index.html, whose canonical link
  // names the home page. Point it (and og:url) at the page's own address, or Google treats the page as a copy of the home page.
  const path = url.pathname.replace(/\/+$/, '');
  if (status === 200 && path && file === join(DIST, 'index.html')) {
    const html = readFileSync(file, 'utf8').replace(/(<link rel="canonical" href=")([^"]*)(")|(<meta property="og:url" content=")([^"]*)(")/g, (m, a1, h1, z1, a2, h2, z2) => {
      const href = h1 ?? h2;
      let own;
      try {
        own = (new URL(href).origin + path).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      } catch {
        return m;
      }
      return a1 ? a1 + own + z1 : a2 + own + z2;
    });
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
    return res.end(req.method === 'HEAD' ? undefined : html);
  }
  res.writeHead(status, {
    'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream',
    // paid files are never stored by shared caches (CDNs); free files are cached for a year
    'Cache-Control': need ? 'private, no-store' : file.startsWith(join(DIST, 'assets')) ? 'public, max-age=31536000, immutable' : 'no-cache',
  });
  createReadStream(file).pipe(res);
}

// Content Security Policy: only this site's own scripts run (no inline scripts), plus the Python runner
// (Pyodide) from jsdelivr, which needs WebAssembly. Inline style="" is allowed: the prerendered lesson
// pages and the animations use it. Nothing may frame the site, and forms post only to this site.
const CSP = [
  "default-src 'self'",
  "script-src 'self' https://cdn.jsdelivr.net 'wasm-unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https://cdn.jsdelivr.net",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(PROD ? ['upgrade-insecure-requests'] : []),
].join('; ');

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://local');
  const t0 = Date.now();
  res.on('finish', () => track(res.statusCode, Date.now() - t0, url.pathname.startsWith('/api/')));
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'same-origin');
  res.setHeader('X-Frame-Options', 'DENY'); // no one can put the site inside their page (clickjacking)
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
  if (PROD) res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  res.setHeader('Content-Security-Policy', CSP);
  try {
    // The old *.onrender.com address sends pages to the real domain (PUBLIC_URL) with a permanent redirect,
    // so Google keeps one copy of each page, on the new domain. API calls (health checks, uptime monitors) are left alone.
    const host = String(req.headers.host ?? '').toLowerCase().replace(/:\d+$/, '');
    if (PUBLIC_HOST && !PUBLIC_HOST.endsWith('.onrender.com') && host.endsWith('.onrender.com') && host !== PUBLIC_HOST
      && (req.method === 'GET' || req.method === 'HEAD') && !url.pathname.startsWith('/api/')) {
      res.writeHead(301, { Location: PUBLIC_URL + url.pathname + url.search, 'Cache-Control': 'public, max-age=86400' });
      return res.end();
    }
    if (url.pathname.startsWith('/api/')) {
      // only same-origin JSON writes (blocks simple cross-site form posts)
      if (req.method !== 'GET' && !(req.headers['content-type'] ?? '').includes('application/json')) return fail(res, 415, 'Send JSON.');
      return await api(req, res, url);
    }
    return await serveStatic(req, res, url);
  } catch (e) {
    // only messages written for users are shown; anything else is logged and shown as a general error
    const status = e.public && e.status ? e.status : 500;
    if (!res.headersSent) fail(res, status, status < 500 ? e.message : 'Server error. Please try again.');
    if (status >= 500) {
      console.error(e);
      recordError('server', e.message, { path: url.pathname, stack: e.stack });
    }
  }
});

server.listen(PORT, () =>
  console.log(
    `🔒 ${Object.keys(GATES).length} paid content files are protected`,
  ) ||
  console.log(
    `Step2Code API on http://localhost:${PORT} · storage: ${store.kind} · demo student ${FEATURES.demoStudent ? 'on (admin can hide it)' : 'off'} · demo admin ${DEMO_ADMIN_PASSWORD ? 'password' : FEATURES.demoAdmin ? 'on' : 'off'} · demo payments ${FEATURES.demoPayments ? 'on' : 'off'} · plans last ${PLAN_MONTHS} months`,
  ),
);
