import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Crown, Flame, KeyRound, Mail, Trophy, UserRound, Zap } from 'lucide-react';
import { Card, PageHeader, ProgressBar } from '@/components/ui/Card';
import { api, daysLeft, fmtDate, initials, PLAN_NAME, type User } from '@/lib/api';
import { useStudent } from '@/lib/session';
import { useProgress, XP_PER_LEVEL } from '@/lib/progress';
import { nameProblem, PASSWORD_HINT, PASSWORD_MAX, passwordProblem } from '@/lib/validate';
import { Password } from '@/pages/Login';

const DEPARTMENTS = ['CSE', 'IT', 'AI & DS', 'ECE', 'EEE', 'MECH', 'CIVIL', 'Other'];

function Note({ ok, text }: { ok: boolean; text: string }) {
  if (!text) return null;
  return ok ? (
    <p className="profile-ok" role="status">
      <CheckCircle2 aria-hidden /> {text}
    </p>
  ) : (
    <p className="auth-error" role="alert" style={{ margin: 0 }}>
      {text}
    </p>
  );
}

/** The student's own details: see them, edit name / college / department / year, and change the password. */
export function ProfilePage() {
  const { user, setUser } = useStudent();
  const { xp, streak, level } = useProgress();

  const [f, setF] = useState({ name: user.name, college: user.college, department: user.department || 'CSE', year: user.year || '1' });
  const [saved, setSaved] = useState({ ok: false, text: '' });
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f) => (v: string) => {
    setF((x) => ({ ...x, [k]: v }));
    setSaved({ ok: false, text: '' });
  };
  const changed = f.name.trim() !== user.name || f.college.trim() !== user.college || f.department !== (user.department || 'CSE') || f.year !== (user.year || '1');

  const save = async (e: FormEvent) => {
    e.preventDefault();
    const problem = nameProblem(f.name);
    if (problem) return setSaved({ ok: false, text: problem });
    setBusy(true);
    try {
      const r = await api<{ user: User }>('/me/profile', { method: 'PUT', body: { ...f, name: f.name.trim().replace(/\s+/g, ' ') } });
      setUser(r.user);
      setF({ name: r.user.name, college: r.user.college, department: r.user.department || 'CSE', year: r.user.year || '1' });
      setSaved({ ok: true, text: 'Your details are saved.' });
    } catch (e2) {
      setSaved({ ok: false, text: (e2 as Error).message });
    } finally {
      setBusy(false);
    }
  };

  const [pw, setPw] = useState({ current: '', password: '', confirm: '' });
  const [pwNote, setPwNote] = useState({ ok: false, text: '' });
  const [pwBusy, setPwBusy] = useState(false);
  const setP = (k: keyof typeof pw) => (v: string) => {
    setPw((x) => ({ ...x, [k]: v }));
    setPwNote({ ok: false, text: '' });
  };
  const changePassword = async (e: FormEvent) => {
    e.preventDefault();
    if (!pw.current) return setPwNote({ ok: false, text: 'Type your current password.' });
    const problem = passwordProblem(pw.password, 'The new password');
    if (problem) return setPwNote({ ok: false, text: problem });
    if (pw.password !== pw.confirm) return setPwNote({ ok: false, text: 'The two new passwords do not match.' });
    if (pw.password === pw.current) return setPwNote({ ok: false, text: 'The new password must be different from the current one.' });
    setPwBusy(true);
    try {
      await api('/me/password', { body: { current: pw.current, password: pw.password } });
      setPw({ current: '', password: '', confirm: '' });
      setPwNote({ ok: true, text: 'Password changed. Use the new one next time you log in.' });
    } catch (e2) {
      setPwNote({ ok: false, text: (e2 as Error).message });
    } finally {
      setPwBusy(false);
    }
  };

  const left = daysLeft(user.planExpiresAt);
  const levelXp = xp % XP_PER_LEVEL;

  return (
    <div className="stack profile">
      <PageHeader crumbs={['My profile']} title="My profile" description="Your details, your plan and your password." />

      <div className="profile-top card">
        <span className="avatar avatar-lg" aria-hidden>
          {initials(user.name)}
        </span>
        <div className="profile-id">
          <b>{user.name}</b>
          <span className="muted">
            <Mail aria-hidden /> {user.email}
          </span>
          <span className="muted text-sm">
            {[user.department, user.year && `Year ${user.year}`, user.college].filter(Boolean).join(' · ')}
            {user.createdAt ? ` · Joined ${fmtDate(user.createdAt)}` : ''}
          </span>
        </div>
        <div className="profile-stats">
          <span title="Experience points">
            <Zap aria-hidden />
            <b>{xp}</b>
            <small>XP</small>
          </span>
          <span title="Level">
            <Trophy aria-hidden />
            <b>{level}</b>
            <small>level</small>
          </span>
          <span title="Days in a row with some practice">
            <Flame aria-hidden />
            <b>{streak}</b>
            <small>day streak</small>
          </span>
        </div>
      </div>

      {user.demo && (
        <p className="profile-demo" role="note">
          This is the shared demo account, so its details and password cannot be changed. <Link to="/register/student">Create your own free account</Link> to keep your own profile and progress.
        </p>
      )}

      <div className="dash-grid profile-grid">
        <Card title="Your details" subtitle="Shown in your account and to your admin.">
          <form className="stack-sm" style={{ gap: 14 }} onSubmit={save}>
            <label className="field">
              Full name
              <input className="input" id="profile-name" name="name" maxLength={60} value={f.name} onChange={(e) => set('name')(e.target.value)} autoComplete="name" disabled={user.demo} required />
              <small className="muted">Letters, spaces, dots, hyphens and apostrophes only.</small>
            </label>
            <label className="field">
              Email
              <input className="input" id="profile-email" name="email" value={user.email} readOnly disabled />
              <small className="muted">Your email is your login, so it cannot be changed here. Ask your admin if it is wrong.</small>
            </label>
            <label className="field">
              College
              <input className="input" id="profile-college" name="college" maxLength={120} value={f.college} onChange={(e) => set('college')(e.target.value)} autoComplete="organization" placeholder="Your college name" disabled={user.demo} />
            </label>
            <div className="auth-two">
              <label className="field">
                Department
                <select className="input" id="profile-department" name="department" value={f.department} onChange={(e) => set('department')(e.target.value)} disabled={user.demo}>
                  {(DEPARTMENTS.includes(f.department) ? DEPARTMENTS : [f.department, ...DEPARTMENTS]).map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </label>
              <label className="field">
                Year
                <select className="input" id="profile-year" name="year" value={f.year} onChange={(e) => set('year')(e.target.value)} disabled={user.demo}>
                  {['1', '2', '3', '4'].map((y) => (
                    <option key={y} value={y}>
                      Year {y}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <Note {...saved} />
            <button className="btn btn-primary" type="submit" disabled={busy || user.demo || !changed} style={{ alignSelf: 'flex-start' }}>
              <UserRound aria-hidden /> {busy ? 'Saving…' : 'Save details'}
            </button>
          </form>
        </Card>

        <div className="stack" style={{ gap: 16 }}>
          <Card title="Your plan">
            <div className="profile-plan">
              <span className={`plan-chip ${user.plan}`}>
                <Crown aria-hidden /> {PLAN_NAME[user.plan]}
              </span>
              <p className="text-sm" style={{ margin: 0 }}>
                {user.planExpired
                  ? `Your ${PLAN_NAME[user.paidPlan ?? 'basic']} plan ended on ${fmtDate(user.planExpiresAt!)}.`
                  : user.plan === 'free'
                    ? 'You are on the free plan: the first lessons of every module are open.'
                    : user.planExpiresAt
                      ? `Active until ${fmtDate(user.planExpiresAt)} (${left} day${left === 1 ? '' : 's'} left).`
                      : 'Active, with no end date.'}
              </p>
              <Link to="/app/pricing" className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }}>
                {user.plan === 'premium' && !user.planExpired ? 'See plans' : user.planExpired ? 'Renew' : 'Upgrade'}
              </Link>
            </div>
          </Card>

          <Card title="Your learning" subtitle={`Level ${level}`}>
            <div className="stack-sm">
              <ProgressBar value={(levelXp / XP_PER_LEVEL) * 100} />
              <span className="muted text-sm">
                {XP_PER_LEVEL - levelXp} XP to level {level + 1}.
              </span>
              <Link to="/app/progress" className="text-sm" style={{ fontWeight: 600 }}>
                See all my progress →
              </Link>
            </div>
          </Card>

          <Card title="Change password">
            <form className="stack-sm" style={{ gap: 12 }} onSubmit={changePassword}>
              <label className="field">
                Current password
                <Password id="profile-current" name="current" value={pw.current} onChange={setP('current')} autoComplete="current-password" />
              </label>
              <label className="field">
                New password
                <Password id="profile-new" name="password" value={pw.password} onChange={setP('password')} autoComplete="new-password" />
                <small className={pw.password.length > PASSWORD_MAX ? 'field-err' : 'muted'}>{pw.password.length > PASSWORD_MAX ? `Too long: ${pw.password.length} of ${PASSWORD_MAX} characters.` : PASSWORD_HINT}</small>
              </label>
              <label className="field">
                Confirm new password
                <Password id="profile-confirm" name="confirm" value={pw.confirm} onChange={setP('confirm')} autoComplete="new-password" />
              </label>
              <Note {...pwNote} />
              <button className="btn btn-primary" type="submit" disabled={pwBusy || user.demo} style={{ alignSelf: 'flex-start' }}>
                <KeyRound aria-hidden /> {pwBusy ? 'Changing…' : 'Change password'}
              </button>
              <small className="muted">
                Forgot it? <Link to="/forgot-password">Reset it by email</Link>.
              </small>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}
