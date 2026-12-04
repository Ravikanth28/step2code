import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle2, MailCheck } from 'lucide-react';
import { api, type Role } from '@/lib/api';
import { emailProblem, PASSWORD_HINT, passwordProblem, tidyEmail } from '@/lib/validate';
import { AuthShell, Password } from '@/pages/Login';

// ---------------------------------------------------------------------------
// forgot password: the request goes to the admin, who sets a new password and emails it to the student
// ---------------------------------------------------------------------------

export function ForgotPasswordPage() {
  const [sp] = useSearchParams();
  const role: Role = sp.get('role') === 'admin' ? 'admin' : 'student';
  const [email, setEmail] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setErr('');
    const problem = emailProblem(email);
    if (problem) return setErr(problem);
    setBusy(true);
    try {
      await api('/auth/forgot', { body: { email, role } });
      setSent(true);
    } catch (e2) {
      setErr((e2 as Error).message);
    } finally {
      setBusy(false);
    }
  };
  if (role === 'admin')
    return (
      <AuthShell role={role}>
        <div className="stack-sm">
          <h1>Forgot your admin password?</h1>
          <p className="muted">Admin passwords are reset by the platform owner. Contact them, and they will set a new password for you.</p>
        </div>
        <p className="text-sm muted" style={{ textAlign: 'center' }}>
          <Link to="/login?role=admin">Back to log in</Link>
        </p>
      </AuthShell>
    );
  return (
    <AuthShell role={role}>
      <div className="stack-sm">
        <h1>Forgot your password?</h1>
        <p className="muted">Type the email you signed up with. Your admin will set a new password and email it to you.</p>
      </div>
      {sent ? (
        <div className="auth-ok" role="status">
          <MailCheck />
          <div>
            <strong>Request sent to your admin</strong>
            <p className="text-sm">
              If a student account exists for <b>{email}</b>, your admin will set a new password and email it to that address, usually within a day. Look in the Spam folder too.
              After you log in, change it to your own password in <b>My profile</b>.
            </p>
          </div>
        </div>
      ) : (
        <form className="stack-sm" style={{ gap: 18 }} onSubmit={submit}>
          <label className="field">
            Email
            <input className="input" id="forgot-email" name="email" type="email" value={email} onChange={(e) => setEmail(tidyEmail(e.target.value))} placeholder="you@college.edu" autoComplete="email" autoCapitalize="none" spellCheck={false} required autoFocus />
          </label>
          {err && (
            <div className="auth-error" role="alert">
              {err}
            </div>
          )}
          <button className="btn btn-primary btn-lg" type="submit" disabled={busy}>
            {busy ? 'Sending…' : 'Ask admin to reset my password'}
          </button>
        </form>
      )}
      <p className="text-sm muted" style={{ textAlign: 'center' }}>
        Remembered it? <Link to="/login">Back to log in</Link>
      </p>
    </AuthShell>
  );
}

// ---------------------------------------------------------------------------
// reset password: the email link lands here with #access_token=…&type=recovery
// ---------------------------------------------------------------------------

function readRecoveryHash(): { token: string; error: string } {
  const h = new URLSearchParams(window.location.hash.replace(/^#/, ''));
  const token = h.get('type') === 'recovery' ? (h.get('access_token') ?? '') : '';
  const error = h.get('error_description') ?? (h.get('error') ? 'This reset link is not valid.' : '');
  return { token, error: error.replace(/\+/g, ' ') };
}

export function ResetPasswordPage() {
  const nav = useNavigate();
  const [{ token, error }] = useState(readRecoveryHash);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [doneRole, setDoneRole] = useState<Role | null>(null);
  // take the token out of the address bar so it is not left in the browser history
  useEffect(() => {
    if (window.location.hash) window.history.replaceState(null, '', window.location.pathname);
  }, []);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setErr('');
    const problem = passwordProblem(password);
    if (problem) return setErr(problem);
    if (password !== confirm) return setErr('The two passwords do not match.');
    setBusy(true);
    try {
      const r = await api<{ role: Role }>('/auth/reset', { body: { accessToken: token, password } });
      setDoneRole(r.role);
    } catch (e2) {
      setErr((e2 as Error).message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <AuthShell role={doneRole ?? 'student'}>
      <div className="stack-sm">
        <h1>Set a new password</h1>
        <p className="muted">Choose a password of {PASSWORD_HINT}</p>
      </div>
      {doneRole ? (
        <>
          <div className="auth-ok" role="status">
            <CheckCircle2 />
            <div>
              <strong>Password changed</strong>
              <p className="text-sm">You can now log in with your new password.</p>
            </div>
          </div>
          <button className="btn btn-primary btn-lg" type="button" onClick={() => nav(doneRole === 'admin' ? '/login?role=admin' : '/login', { replace: true })}>
            Go to log in
          </button>
        </>
      ) : !token ? (
        <>
          <div className="auth-error" role="alert">
            {error || 'This page needs the link from the reset email. Open the newest email we sent, or ask for a new link.'}
          </div>
          <Link className="btn btn-primary btn-lg" to="/forgot-password">
            Get a new reset link
          </Link>
        </>
      ) : (
        <form className="stack-sm" style={{ gap: 18 }} onSubmit={submit}>
          <label className="field">
            New password
            <Password id="new-password" name="password" value={password} onChange={setPassword} autoComplete="new-password" />
          </label>
          <label className="field">
            Confirm new password
            <Password id="new-confirm" name="confirm" value={confirm} onChange={setConfirm} autoComplete="new-password" />
          </label>
          {err && (
            <div className="auth-error" role="alert">
              {err}
            </div>
          )}
          <button className="btn btn-primary btn-lg" type="submit" disabled={busy}>
            {busy ? 'Saving…' : 'Save new password'}
          </button>
        </form>
      )}
    </AuthShell>
  );
}
