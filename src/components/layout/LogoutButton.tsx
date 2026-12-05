import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { LogOut } from 'lucide-react';
import { Robot } from '@/components/learn/Robot';

/**
 * The sidebar "Log out" button. It asks first, so a slip of the finger does not log anyone out.
 * Enter or "Yes, log out" logs out; Esc, "Stay" or a click outside closes the box.
 */
export function LogoutButton({ onLogout, who }: { onLogout: () => Promise<void> | void; who: 'student' | 'admin' }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const stayRef = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    stayRef.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('keydown', key);
      opener.current?.focus();
    };
  }, [open]);

  const yes = async () => {
    setBusy(true);
    try {
      await onLogout();
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <button ref={opener} className="icon-btn" aria-label="Log out" title="Log out" style={{ marginLeft: 'auto' }} onClick={() => setOpen(true)}>
        <LogOut />
      </button>
      {open &&
        createPortal(
          <div className="lo-wrap" role="alertdialog" aria-modal="true" aria-labelledby="lo-title" aria-describedby="lo-text">
            <div className="lo-scrim" onClick={() => !busy && setOpen(false)} />
            <div className="lo-box">
              <Robot mood="wave" size={72} />
              <h2 id="lo-title">Log out of Step2Code?</h2>
              <p id="lo-text" className="muted">
                {who === 'student' ? 'Your progress is saved. You can log in again any time and carry on from here.' : 'You will need your admin email and password to come back.'}
              </p>
              <div className="lo-actions">
                <button ref={stayRef} className="btn btn-secondary" onClick={() => setOpen(false)} disabled={busy}>
                  Stay
                </button>
                <button className="btn btn-danger" onClick={() => void yes()} disabled={busy}>
                  <LogOut aria-hidden /> {busy ? 'Logging out…' : 'Yes, log out'}
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
