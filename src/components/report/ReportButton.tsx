import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { Check, Flag, Send } from 'lucide-react';
import { api, ApiError } from '@/lib/api';
import { useMaybeStudent } from '@/lib/session';
import { Robot } from '@/components/learn/Robot';

export type ReportKind = 'lesson' | 'quiz' | 'selfcheck' | 'program' | 'debug' | 'puzzle' | 'page';

const REASONS = [
  { id: 'wrong', label: 'The answer is wrong', hint: 'A quiz answer, test or output looks incorrect' },
  { id: 'confusing', label: "I didn't understand", hint: 'The explanation is confusing or too fast' },
  { id: 'broken', label: 'Something is not working', hint: 'A button, animation or runner misbehaves' },
  { id: 'other', label: 'Something else', hint: 'Spelling, an idea, anything' },
] as const;

/**
 * A small "Report a problem" flag. Shown only to a signed-in student (not on the public lesson pages).
 * `target` identifies the exact thing (lesson slug, "slug#2" for quiz question 3, a program id…),
 * so the admin sees reports next to that question in "Hardest questions".
 */
export function ReportButton({ kind, target, title, label = false }: { kind: ReportKind; target: string; title: string; label?: boolean }) {
  const session = useMaybeStudent();
  const loc = useLocation();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<string>('');
  const [note, setNote] = useState('');
  const [state, setState] = useState<'idle' | 'busy' | 'sent'>('idle');
  const [err, setErr] = useState('');
  const [pageTitle, setPageTitle] = useState('');
  const about = title || pageTitle || 'This page';
  const opener = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    first.current?.focus();
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('keydown', key);
      opener.current?.focus();
    };
  }, [open]);

  if (!session) return null;

  const close = () => {
    setOpen(false);
    if (state === 'sent') {
      setState('idle');
      setReason('');
      setNote('');
    }
  };
  const send = async () => {
    if (!reason) return setErr('Choose what is wrong first.');
    setState('busy');
    setErr('');
    try {
      await api('/me/report', { method: 'POST', body: { kind, target: target || loc.pathname, title: about, reason, note, page: loc.pathname + loc.hash } });
      setState('sent');
    } catch (e) {
      setState('idle');
      setErr(e instanceof ApiError ? e.message : 'Could not send. Check your internet and try again.');
    }
  };

  return (
    <>
      <button ref={opener} type="button" className={`rp-btn ${label ? 'with-label' : ''}`} title="Report a problem" aria-label={title ? `Report a problem with ${title}` : 'Report a problem with this page'} onClick={() => {
          setPageTitle(document.title.replace(/\s*[·|-]\s*Step2Code.*$/, '').trim());
          setOpen(true);
        }}>
        <Flag aria-hidden />
        {label && <span>Report a problem</span>}
      </button>
      {open &&
        createPortal(
          <div className="lo-wrap" role="dialog" aria-modal="true" aria-labelledby="rp-title">
            <div className="lo-scrim" onClick={() => state !== 'busy' && close()} />
            <div className="lo-box rp-box">
              {state === 'sent' ? (
                <>
                  <Robot mood="celebrate" size={72} />
                  <h2 id="rp-title">Thanks! We'll check it 🙏</h2>
                  <p className="muted">Your report reached the Step2Code team. Reports like yours make the lessons better for everyone.</p>
                  <button className="btn btn-primary" style={{ marginTop: 12, width: '100%', justifyContent: 'center' }} onClick={close}>
                    <Check aria-hidden /> Done
                  </button>
                </>
              ) : (
                <>
                  <Robot mood="think" size={60} />
                  <h2 id="rp-title">Report a problem</h2>
                  <p className="muted rp-about">
                    About: <b>{about}</b>
                  </p>
                  <div className="rp-reasons" role="radiogroup" aria-label="What is wrong?">
                    {REASONS.map((r, i) => (
                      <label key={r.id} className={`rp-reason ${reason === r.id ? 'on' : ''}`}>
                        <input ref={i === 0 ? first : undefined} type="radio" name="rp-reason" value={r.id} checked={reason === r.id} onChange={() => setReason(r.id)} />
                        <span>
                          <b>{r.label}</b>
                          <small>{r.hint}</small>
                        </span>
                      </label>
                    ))}
                  </div>
                  <label className="rp-note">
                    <span>Tell us more (optional)</span>
                    <textarea className="input" rows={3} maxLength={300} value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Option B is also correct because…" />
                    <small className="muted">{note.length} / 300</small>
                  </label>
                  {err && <p className="rp-err">{err}</p>}
                  <div className="lo-actions">
                    <button className="btn btn-secondary" onClick={close} disabled={state === 'busy'}>
                      Cancel
                    </button>
                    <button className="btn btn-primary" onClick={() => void send()} disabled={state === 'busy'}>
                      <Send aria-hidden /> {state === 'busy' ? 'Sending…' : 'Send report'}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
