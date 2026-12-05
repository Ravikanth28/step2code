import { useEffect, useState } from 'react';
import { CheckCircle2, Copy, KeyRound, LifeBuoy, Mail, RefreshCw, X } from 'lucide-react';
import { api, type User } from '@/lib/api';
import { useAdmin } from '@/lib/session';
import { passwordProblem } from '@/lib/validate';

type Request = { id: string; at: number; student: User };

/** A random password the rules accept: 10 characters, always with letters and at least one number. */
export function makePassword(): string {
  const letters = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ';
  const digits = '23456789';
  const all = letters + digits;
  const a = new Uint32Array(10);
  crypto.getRandomValues(a);
  const chars = Array.from(a, (n) => all[n % all.length]);
  chars[a[0] % 5] = letters[a[1] % letters.length];
  chars[5 + (a[2] % 5)] = digits[a[3] % digits.length];
  return chars.join('');
}

const ago = (t: number) => {
  const s = (Date.now() - t) / 1000;
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  return `${Math.floor(s / 86400)} d ago`;
};

function mailText(student: User, password: string, adminName: string) {
  const first = student.name.split(' ')[0];
  const subject = 'Your new Step2Code password';
  const body = [
    `Hi ${first},`,
    '',
    'You asked for help with your Step2Code password, so I have set a new one for you:',
    '',
    `Email: ${student.email}`,
    `New password: ${password}`,
    '',
    `Log in at ${window.location.origin}/login, then open My profile and change it to a password of your own.`,
    '',
    'If you did not ask for this, reply to this email.',
    '',
    adminName,
  ].join('\n');
  return { subject, body, href: `mailto:${encodeURIComponent(student.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` };
}

function RequestRow({ r, onClosed }: { r: Request; onClosed: (text: string) => void }) {
  const { user: admin } = useAdmin();
  const [open, setOpen] = useState(false);
  const [pw, setPw] = useState(makePassword);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [done, setDone] = useState<string | null>(null); // the password that was set
  const [copied, setCopied] = useState(false);
  const s = r.student;

  const setPassword = async () => {
    const problem = passwordProblem(pw, 'The new password');
    if (problem) return setErr(problem);
    setBusy(true);
    setErr('');
    try {
      await api(`/admin/students/${s.id}/password`, { body: { password: pw } });
      setDone(pw);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  const dismiss = async () => {
    setBusy(true);
    try {
      await api('/admin/password-requests/dismiss', { body: { userId: s.id } });
      onClosed(`Request from ${s.name} dismissed.`);
    } catch (e) {
      setErr((e as Error).message);
      setBusy(false);
    }
  };

  const mail = done ? mailText(s, done, admin.name) : null;
  return (
    <li className="pwh-row">
      <div className="pwh-who">
        <b>{s.name}</b>
        <span className="muted text-sm">
          {s.email}
          {s.college ? ` · ${s.college}` : ''}
          {s.department ? ` · ${s.department}` : ''}
          {s.year ? ` · Year ${s.year}` : ''}
        </span>
        <small className="muted">Asked {ago(r.at)}</small>
      </div>

      {!open && !done && (
        <div className="pwh-actions">
          <button className="btn btn-primary btn-sm" onClick={() => setOpen(true)}>
            <KeyRound aria-hidden /> Set new password
          </button>
          <button className="btn btn-ghost btn-sm" onClick={() => void dismiss()} disabled={busy} title="Not a real request (for example, the student remembered it)">
            <X aria-hidden /> Dismiss
          </button>
        </div>
      )}

      {open && !done && (
        <div className="pwh-set">
          <label className="field">
            New password for {s.name.split(' ')[0]}
            <span className="row" style={{ gap: 6 }}>
              <input className="input" id={`pwh-${s.id}`} name="newPassword" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="off" spellCheck={false} />
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setPw(makePassword())} title="Make a new random password">
                <RefreshCw aria-hidden />
              </button>
            </span>
            <small className="muted">8 to 12 characters with a letter and a number. A random one is filled in for you.</small>
          </label>
          {err && <p className="auth-error" style={{ margin: 0 }}>{err}</p>}
          <div className="pwh-actions">
            <button className="btn btn-primary btn-sm" onClick={() => void setPassword()} disabled={busy}>
              {busy ? 'Saving…' : 'Save new password'}
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => setOpen(false)} disabled={busy}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {done && mail && (
        <div className="pwh-done">
          <p className="pwh-ok">
            <CheckCircle2 aria-hidden /> Password changed. Now email it to {s.name.split(' ')[0]} ({s.email}).
          </p>
          <div className="pwh-actions">
            <a className="btn btn-primary btn-sm" href={mail.href}>
              <Mail aria-hidden /> Open email to {s.name.split(' ')[0]}
            </a>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => {
                void navigator.clipboard?.writeText(`Subject: ${mail.subject}\n\n${mail.body}`).then(() => setCopied(true));
              }}
            >
              <Copy aria-hidden /> {copied ? 'Copied' : 'Copy the message'}
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => onClosed(`${s.name} has a new password.`)}>
              Done
            </button>
          </div>
          <small className="muted">"Open email" starts your own email app with the message ready; check it and press Send.</small>
        </div>
      )}
    </li>
  );
}

/** Students who used "Forgot password". Shown at the top of Admin → Students when there are any. */
export function PasswordHelp({ onChanged }: { onChanged?: () => void }) {
  const [reqs, setReqs] = useState<Request[] | null>(null);
  const [missing, setMissing] = useState(false);
  const [note, setNote] = useState('');
  const load = () =>
    api<{ requests: Request[]; missing: boolean }>('/admin/password-requests')
      .then((d) => {
        setReqs(d.requests);
        setMissing(d.missing);
      })
      .catch(() => setReqs([]));
  useEffect(() => {
    void load();
  }, []);

  if (missing)
    return (
      <p className="pwh-missing" role="note">
        <LifeBuoy aria-hidden /> "Forgot password" requests need database update 008. Run <code>server/supabase/008_password_requests.sql</code> in Supabase.
      </p>
    );
  if (!reqs || (reqs.length === 0 && !note)) return null;
  return (
    <section className="card pwh" aria-labelledby="pwh-title">
      <header className="pwh-head">
        <LifeBuoy aria-hidden />
        <div>
          <h2 id="pwh-title" className="card-title">
            Password help {reqs.length > 0 && <span className="pwh-count">{reqs.length}</span>}
          </h2>
          <p className="card-sub">These students used "Forgot password". Set a new password, then email it to them.</p>
        </div>
      </header>
      {note && (
        <p className="pwh-ok" role="status" style={{ padding: '0 16px' }}>
          <CheckCircle2 aria-hidden /> {note}
        </p>
      )}
      {reqs.length > 0 ? (
        <ul className="pwh-list">
          {reqs.map((r) => (
            <RequestRow
              key={r.id}
              r={r}
              onClosed={(text) => {
                setNote(text);
                setReqs((l) => (l ?? []).filter((x) => x.id !== r.id));
                onChanged?.();
              }}
            />
          ))}
        </ul>
      ) : (
        <p className="muted text-sm" style={{ padding: '0 16px 16px', margin: 0 }}>
          No more requests.
        </p>
      )}
    </section>
  );
}
