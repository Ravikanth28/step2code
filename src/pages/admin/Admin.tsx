import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BadgeIndianRupee, Brain, Bug, Check, CloudDownload, Crown, GraduationCap, IndianRupee, Lock, LockOpen, Puzzle, ShieldCheck, Sparkles, UserCheck, Users, Wand2 } from 'lucide-react';
import { PageHeader } from '@/components/ui/Card';
import { AreaChart, BarChart, Donut } from '@/components/charts/Charts';
import { api, initials, PLAN_NAME, type Plan, type Settings } from '@/lib/api';
import { useAdmin } from '@/lib/session';
import { InsightsPage } from './Insights';
import { BASIC_MODULES_TEXT, PLAN_COUNTS, PREMIUM_MODULES_TEXT } from '@/lib/access';
import { HardQuestions } from './HardQuestions';

interface Overview {
  settings: Settings;
  counts: { students: number; free: number; basic: number; premium: number; expiringSoon: number; expired: number; activeToday: number; activeWeek: number };
  revenue: number;
  payments: { id: string; name: string; plan: Plan; amount: number; from: Plan; paidAt: number }[];
  pendingPayments?: number;
  trend?: { days: string[]; signups: number[]; revenue: number[]; activity: { today: number; week: number; month: number; idle: number } };
}

const short = (d: string) => new Date(`${d}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
const long = (d: string) => new Date(`${d}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });

function AdminCharts({ data }: { data: Overview }) {
  const t = data.trend;
  if (!t) return null;
  const c = data.counts;
  const signups = t.days.map((d, i) => ({ label: short(d), title: long(d), value: t.signups[i] }));
  const revenue = t.days.map((d, i) => ({ label: short(d), title: long(d), value: t.revenue[i] }));
  const newIn30 = t.signups.reduce((a, b) => a + b, 0);
  const money30 = t.revenue.reduce((a, b) => a + b, 0);
  return (
    <>
      <div className="chart-row">
        <section className="chart-card">
          <div className="chart-card-head">
            <div>
              <h3>New students</h3>
              <p>Sign-ups per day, last 30 days</p>
            </div>
            <span className="chart-card-big">+{newIn30}</span>
          </div>
          <AreaChart data={signups} name="New students" />
        </section>
        <section className="chart-card">
          <div className="chart-card-head">
            <div>
              <h3>Plan mix</h3>
              <p>Students on each plan right now</p>
            </div>
          </div>
          <Donut
            center={c.students}
            centerLabel="students"
            slices={[
              { label: 'Free', value: c.free, color: 'var(--chart-muted)' },
              { label: 'Basic', value: c.basic, color: 'var(--chart-1)' },
              { label: 'Premium', value: c.premium, color: 'var(--chart-4)' },
            ]}
          />
        </section>
      </div>
      <div className="chart-row">
        <section className="chart-card">
          <div className="chart-card-head">
            <div>
              <h3>Revenue</h3>
              <p>Money received per day, last 30 days</p>
            </div>
            <span className="chart-card-big">₹{money30.toLocaleString('en-IN')}</span>
          </div>
          <BarChart data={revenue} unit="₹" name="Revenue" />
        </section>
        <section className="chart-card">
          <div className="chart-card-head">
            <div>
              <h3>Student activity</h3>
              <p>When each student last practised</p>
            </div>
          </div>
          <Donut
            center={c.students ? `${Math.round(((t.activity.today + t.activity.week) / c.students) * 100)}%` : '0%'}
            centerLabel="active this week"
            slices={[
              { label: 'Today', value: t.activity.today, color: 'var(--chart-2)' },
              { label: '2 to 7 days ago', value: t.activity.week, color: 'var(--chart-1)' },
              { label: '8 to 30 days ago', value: t.activity.month, color: 'var(--chart-3)' },
              { label: 'Over 30 days / never', value: t.activity.idle, color: 'var(--chart-muted)' },
            ]}
          />
        </section>
      </div>
    </>
  );
}

const ago = (t: number) => {
  if (!t) return 'never';
  const s = (Date.now() - t) / 1000;
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  return `${Math.floor(s / 86400)} d ago`;
};
const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
};

function useLoad<T>(path: string) {
  const [data, setData] = useState<T | null>(null);
  const [err, setErr] = useState('');
  const reload = () =>
    api<T>(path)
      .then((d) => {
        setData(d);
        setErr('');
      })
      .catch((e: Error) => setErr(e.message));
  useEffect(() => {
    void reload();
  }, [path]); // eslint-disable-line react-hooks/exhaustive-deps
  return { data, err, reload, setData };
}

/** What the paid-content switch does, section by section. */
const SECTIONS = [
  { icon: GraduationCap, name: 'C course', free: `First lesson of every module (${PLAN_COUNTS.modules} lessons). ${BASIC_MODULES_TEXT.replace(/^C modules/, 'Modules')}: Basic, ${PREMIUM_MODULES_TEXT}: Premium`, plan: 'basic' as Plan },
  { icon: Puzzle, name: 'Problems', free: 'First worked example + first practice problem', plan: 'basic' as Plan },
  { icon: Brain, name: 'Logic gym', free: 'First track + the daily workout', plan: 'premium' as Plan },
  { icon: Bug, name: 'Bug Hunt', free: 'First item of each part (example, zoo bug, every track, interview)', plan: 'premium' as Plan },
  { icon: Bug, name: 'Fix the bug + trace table (end of lessons)', free: `In the first lesson of every module. Modules 1–${PLAN_COUNTS.basicModules}: Basic, ${PREMIUM_MODULES_TEXT}: Premium`, plan: 'basic' as Plan },
  { icon: Wand2, name: 'C playground: "Show me the fix"', free: 'Error arrow + plain explanation for everyone', plan: 'basic' as Plan },
  { icon: CloudDownload, name: 'Download modules for offline', free: `Not in Free. Modules 1–${PLAN_COUNTS.basicModules}: Basic, ${PREMIUM_MODULES_TEXT}: Premium`, plan: 'basic' as Plan },
];

// ---------------------------------------------------------------------------
// dashboard
// ---------------------------------------------------------------------------

export function AdminDashboard() {
  const { user } = useAdmin();
  const { data, err, setData } = useLoad<Overview>('/admin/overview');
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const toggle = async () => {
    if (!data) return;
    setSaving(true);
    setMsg('');
    try {
      const r = await api<{ settings: Settings }>('/admin/settings', { method: 'PUT', body: { paywall: !data.settings.paywall } });
      setData({ ...data, settings: r.settings });
      setMsg(r.settings.paywall ? 'Paid content is ON. Students now see only the first item of each section for free.' : 'Paid content is OFF. Everything is free for every student.');
    } catch (e) {
      setMsg((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  if (err) return <div className="auth-error">{err}</div>;
  if (!data) return <div className="gate-loading">Loading dashboard…</div>;
  const c = data.counts;
  const paid = c.basic + c.premium;
  const on = data.settings.paywall;

  return (
    <div className="stack">
      <PageHeader crumbs={['Admin', 'Dashboard']} title={`${greeting()}, ${user.name.split(' ').slice(0, 2).join(' ')}`} description="Your students, your plans and what is free, in one place." />

      <div className="adm-stats">
        <div className="adm-stat">
          <span className="adm-stat-icon blue">
            <Users />
          </span>
          <small>Students</small>
          <b>{c.students}</b>
          <span className="muted text-xs">{c.activeWeek} active this week</span>
        </div>
        <div className="adm-stat">
          <span className="adm-stat-icon green">
            <UserCheck />
          </span>
          <small>Active today</small>
          <b>{c.activeToday}</b>
          <span className="muted text-xs">{c.students ? Math.round((c.activeToday / c.students) * 100) : 0}% of students</span>
        </div>
        <div className="adm-stat">
          <span className="adm-stat-icon purple">
            <Crown />
          </span>
          <small>Paid students</small>
          <b>{paid}</b>
          <span className="muted text-xs">
            {c.basic} Basic · {c.premium} Premium
            {c.expiringSoon > 0 && (
              <>
                {' · '}
                <Link to="/admin/students" className="adm-soon">
                  {c.expiringSoon} ending in 7 days
                </Link>
              </>
            )}
          </span>
        </div>
        <div className="adm-stat">
          <span className="adm-stat-icon amber">
            <BadgeIndianRupee />
          </span>
          <small>Revenue</small>
          <b>₹{data.revenue.toLocaleString('en-IN')}</b>
          <span className="muted text-xs">demo payments</span>
        </div>
      </div>

      {(data.pendingPayments ?? 0) > 0 && (
        <Link to="/admin/payments" className="pay-banner anim-fade-up">
          <span className="pay-banner-dot" />
          <b>
            {data.pendingPayments} payment request{data.pendingPayments === 1 ? '' : 's'} waiting for you
          </b>
          <span>Check the UTR in your bank app, then approve →</span>
        </Link>
      )}

      <AdminCharts data={data} />

      <section className={`adm-paywall ${on ? 'on' : ''}`}>
        <div className="adm-paywall-head">
          <span className="adm-paywall-icon">{on ? <Lock /> : <LockOpen />}</span>
          <div>
            <h2>Paid content</h2>
            <p className="muted">{on ? 'ON: only the first item of every section is free. The rest needs Basic or Premium.' : 'OFF: every lesson, problem and track is free for every student.'}</p>
          </div>
          <button className={`switch ${on ? 'on' : ''}`} role="switch" aria-checked={on} aria-label="Paid content" disabled={saving} onClick={() => void toggle()}>
            <span />
          </button>
        </div>
        {msg && (
          <div className="adm-msg anim-fade-up" role="status">
            <Check /> {msg}
          </div>
        )}
        <div className="adm-sections">
          {SECTIONS.map((s) => (
            <div key={s.name} className="adm-section">
              <s.icon />
              <b>{s.name}</b>
              <span className="adm-free">
                <LockOpen /> {on ? s.free : 'Everything free'}
              </span>
              <span className={`plan-chip ${on ? s.plan : 'free'}`}>{on ? `Rest: ${PLAN_NAME[s.plan]} (₹${data.settings.prices[s.plan as 'basic' | 'premium']})` : 'Free'}</span>
            </div>
          ))}
        </div>
      </section>

      <DemoStudentSwitch settings={data.settings} onChange={(settings) => setData({ ...data, settings })} />

      <div className="adm-grid">
        <section className="card">
          <div className="card-head">
            <h3>Plans</h3>
            <Link to="/admin/pricing" className="text-sm">
              Edit prices
            </Link>
          </div>
          <div className="adm-planbar" aria-label="Students by plan">
            {(['free', 'basic', 'premium'] as Plan[]).map((p) => (c[p] ? <span key={p} className={p} style={{ flex: c[p] }} title={`${PLAN_NAME[p]}: ${c[p]}`} /> : null))}
          </div>
          <div className="adm-legend">
            {(['free', 'basic', 'premium'] as Plan[]).map((p) => (
              <span key={p}>
                <i className={p} /> {PLAN_NAME[p]} <b>{c[p]}</b>
              </span>
            ))}
          </div>
          <div className="adm-prices">
            <div>
              <Sparkles /> Basic <b>₹{data.settings.prices.basic}</b>
              <small>C course + Problems</small>
            </div>
            <div>
              <Crown /> Premium <b>₹{data.settings.prices.premium}</b>
              <small>Everything, incl. Logic gym + Bug Hunt</small>
            </div>
          </div>
        </section>
        <section className="card">
          <div className="card-head">
            <h3>Recent payments</h3>
            <Link to="/admin/students" className="text-sm">
              All students
            </Link>
          </div>
          {data.payments.length === 0 ? (
            <p className="muted text-sm">No payments yet. When a student upgrades, it shows here.</p>
          ) : (
            <div className="adm-pays">
              {data.payments.map((p) => (
                <div key={p.id} className="adm-pay">
                  <span className="avatar sm">{initials(p.name)}</span>
                  <span>
                    <b>{p.name}</b>
                    <small>
                      {PLAN_NAME[p.from]} → {PLAN_NAME[p.plan]} · {ago(p.paidAt)}
                    </small>
                  </span>
                  <b className="adm-amt">₹{p.amount}</b>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

/** The admin decides which demo buttons visitors see on the login page: Demo student and Demo admin. */
function DemoStudentSwitch({ settings, onChange }: { settings: Settings; onChange: (s: Settings) => void }) {
  const [busy, setBusy] = useState<'' | 'student' | 'admin'>('');
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const student = settings.demoStudent !== false;
  const admin = settings.demoAdmin !== false;
  const adminPossible = settings.features?.demoAdminServer ?? settings.features?.demoAdmin ?? false;
  const toggle = async (who: 'student' | 'admin') => {
    const now = who === 'student' ? student : admin;
    setBusy(who);
    setMsg(null);
    try {
      const r = await api<{ settings: Settings }>('/admin/settings', { method: 'PUT', body: who === 'student' ? { demoStudent: !now } : { demoAdmin: !now } });
      onChange(r.settings);
      const name = who === 'student' ? 'Demo student' : 'Demo admin';
      setMsg({ ok: true, text: !now ? `The ${name} button is back on the login page.` : `${name} is hidden and switched off. Anyone using it now is logged out.` });
    } catch (e) {
      setMsg({ ok: false, text: (e as Error).message });
    } finally {
      setBusy('');
    }
  };
  const rows: { who: 'student' | 'admin'; on: boolean; title: string; onText: string; offText: string; ready: boolean; need: string; icon: typeof UserCheck }[] = [
    { who: 'student', on: student, title: 'Demo student', onText: 'Visitors can press "Demo student" and try the app without signing up. Everyone shares this one account.', offText: 'The Demo student button is hidden and the account cannot be used.', ready: settings.demoSwitchReady !== false, need: '005', icon: UserCheck },
  ];
  if (adminPossible)
    rows.push({
      who: 'admin',
      on: admin,
      title: 'Demo admin',
      onText: settings.features?.demoAdminPassword ? 'Visitors see "Demo admin". It still asks for the demo admin password, so only people you give it to can enter.' : 'Visitors can press "Demo admin" and look around the admin area.',
      offText: 'The Demo admin button is hidden and the account cannot be used.',
      ready: settings.demoAdminSwitchReady !== false,
      need: '007',
      icon: ShieldCheck,
    });
  return (
    <section className="card demo-switch">
      <div className="demo-switch-head">
        <span className={`adm-stat-icon ${student || (adminPossible && admin) ? 'green' : 'red'}`}>
          <UserCheck />
        </span>
        <div>
          <h3>Demo accounts</h3>
          <p className="muted text-sm">Choose which "try it" buttons show on the login page.</p>
        </div>
      </div>
      <div className="demo-rows">
        {rows.map((r) => (
          <div key={r.who} className={`demo-row-item ${r.on ? 'on' : ''}`}>
            <r.icon aria-hidden />
            <div>
              <b>
                {r.title} <span className={`demo-state ${r.on ? 'on' : ''}`}>{r.on ? 'ON' : 'OFF'}</span>
              </b>
              <p className="muted text-sm">{r.on ? r.onText : r.offText}</p>
            </div>
            {r.ready ? (
              <button className={`switch ${r.on ? 'on' : ''}`} role="switch" aria-checked={r.on} aria-label={`${r.title} account`} disabled={!!busy} onClick={() => void toggle(r.who)}>
                <span />
              </button>
            ) : (
              <span className="ops-pill amber" title={`Run the database update ${r.need} in Supabase`}>
                needs update {r.need}
              </span>
            )}
          </div>
        ))}
        {!adminPossible && <p className="muted text-sm demo-note">Demo admin is off on the server. Set DEMO_ADMIN_PASSWORD on Render to offer it.</p>}
      </div>
      {msg && <div className={msg.ok ? 'adm-ok' : 'auth-error'}>{msg.text}</div>}
    </section>
  );
}

// the students page (add, edit, delete) lives in ./Students
export { AdminStudents } from './Students';

// ---------------------------------------------------------------------------
// plans & pricing
// ---------------------------------------------------------------------------

export function AdminPricing() {
  const { data, setData } = useLoad<Overview>('/admin/overview');
  const [basic, setBasic] = useState('');
  const [premium, setPremium] = useState('');
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  useEffect(() => {
    if (data) {
      setBasic(String(data.settings.prices.basic));
      setPremium(String(data.settings.prices.premium));
    }
  }, [data]);
  const saveIt = async () => {
    setMsg(null);
    try {
      const r = await api<{ settings: Settings }>('/admin/settings', { method: 'PUT', body: { prices: { basic: Number(basic), premium: Number(premium) } } });
      setData({ ...data!, settings: r.settings });
      setMsg({ ok: true, text: 'Prices saved. New checkouts use them right away.' });
    } catch (e) {
      setMsg({ ok: false, text: (e as Error).message });
    }
  };
  return (
    <div className="stack">
      <PageHeader crumbs={['Admin', 'Plans & pricing']} title="Plans & pricing" description="Price in rupees for one plan period (3 months by default). A Basic student who upgrades pays only the difference." />
      <div className="adm-plan-edit">
        {(
          [
            { key: 'basic', icon: Sparkles, name: 'Basic', val: basic, set: setBasic, items: [BASIC_MODULES_TEXT, `Problems: ${PLAN_COUNTS.worked} worked examples + ${PLAN_COUNTS.practice} practice`] },
            { key: 'premium', icon: Crown, name: 'Premium', val: premium, set: setPremium, items: ['Everything in Basic', `${PREMIUM_MODULES_TEXT}: advanced DSA`, 'Logic gym: all tracks', 'Bug Hunt: zoo, practice tracks', 'Interview mode + mock tests'] },
          ] as const
        ).map((p) => (
          <div key={p.key} className={`paywall-plan ${p.key}`}>
            <div className="row" style={{ gap: 8, alignItems: 'center' }}>
              <p.icon /> <b>{p.name}</b>
            </div>
            <label className="field">
              Price (₹)
              <span className="adm-rupee">
                <IndianRupee />
                <input className="input" id={`price-${p.name.toLowerCase()}`} name={`price-${p.name.toLowerCase()}`} type="number" min={1} step={1} value={p.val} onChange={(e) => p.set(e.target.value)} />
              </span>
            </label>
            <ul>
              {p.items.map((x) => (
                <li key={x}>
                  <Check /> {x}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="row" style={{ gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        <button className="btn btn-primary" onClick={() => void saveIt()} disabled={!data}>
          Save prices
        </button>
        {msg && <span className={msg.ok ? 'adm-ok' : 'auth-error'}>{msg.text}</span>}
      </div>
      <div className="dbg-remember">
        <b>About payments</b>
        <ul>
          <li>Students pay by UPI straight to your account: they scan your QR, send the 12-digit UTR, and you approve it on the Payment requests page. Set your UPI ID there.</li>
          <li>The "Pay" demo button only appears in development (demo payments are switched off in production).</li>
          <li>For automatic payments later, connect Razorpay: the server already creates an order and confirms it (/api/pay/order and /api/pay/confirm), so only those two steps change.</li>
        </ul>
      </div>
    </div>
  );
}

export function AdminInsights() {
  const [tab, setTab] = useState<'students' | 'hard'>(() => (window.location.hash === '#hardest' ? 'hard' : 'students'));
  const pick = (t: 'students' | 'hard') => {
    setTab(t);
    window.history.replaceState(null, '', t === 'hard' ? '#hardest' : window.location.pathname);
  };
  return (
    <>
      <div className="rpa-tabs" role="tablist" aria-label="Insights">
        <button role="tab" aria-selected={tab === 'students'} className={`rpa-tab ${tab === 'students' ? 'on' : ''}`} onClick={() => pick('students')}>
          Students
        </button>
        <button role="tab" aria-selected={tab === 'hard'} className={`rpa-tab ${tab === 'hard' ? 'on' : ''}`} onClick={() => pick('hard')}>
          Hardest questions
        </button>
      </div>
      {tab === 'students' ? <InsightsPage /> : <HardQuestions />}
    </>
  );
}
