import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, CloudDownload, Lock, RefreshCw, Trash2 } from 'lucide-react';
import type { ModuleMeta } from '@/data/course';
import { useCanOpen } from '@/components/paywall/Paywall';
import { NEED_LABEL, type Need } from '@/lib/access';
import { useOnline } from '@/lib/offline';
import { checkSaved, formatBytes, removeModule, saveModule, savedRecord, type SavedState } from '@/lib/offlineModule';

/** "Download for offline" for one module (feature 15). Basic for modules 1–9, Premium for 10–12. */
export function ModuleOffline({ m, tabbable = true }: { m: ModuleMeta; tabbable?: boolean }) {
  const need: Need = m.plan === 'premium' ? 'premium' : 'basic';
  const can = useCanOpen()(need);
  const online = useOnline();
  const [state, setState] = useState<SavedState | 'checking'>('checking');
  const [busy, setBusy] = useState<{ done: number; total: number; phase: 'prepare' | 'save' } | null>(null);
  const [err, setErr] = useState('');
  const tab = tabbable ? 0 : -1;

  useEffect(() => {
    let live = true;
    void checkSaved(m.id).then((s) => live && setState(s));
    return () => {
      live = false;
    };
  }, [m.id]);

  if (!can)
    return (
      <div className="mod-offline locked">
        <Lock aria-hidden />
        <span>
          <b>Download for offline</b> is part of {NEED_LABEL[need]}: study this module with no internet.
        </span>
        <Link to="/app/pricing" tabIndex={tab}>
          See plans
        </Link>
      </div>
    );

  const start = async () => {
    setErr('');
    setBusy({ done: 0, total: 1, phase: 'prepare' });
    try {
      await saveModule(m, (done, total, phase) => setBusy({ done, total, phase }));
      setState(await checkSaved(m.id));
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Saving failed. Try again.');
    } finally {
      setBusy(null);
    }
  };
  const remove = async () => {
    await removeModule(m.id);
    setState('none');
  };

  if (busy) {
    const pct = Math.round((busy.done / Math.max(1, busy.total)) * 100);
    return (
      <div className="mod-offline busy" role="status" aria-live="polite">
        <CloudDownload aria-hidden />
        <span>
          <b>{busy.phase === 'prepare' ? 'Getting the lessons ready…' : `Saving for offline… ${busy.done} of ${busy.total} files`}</b>
          <i className="mod-offline-bar" aria-hidden>
            <i style={{ width: `${busy.phase === 'prepare' ? Math.min(30, pct * 0.3) : 30 + pct * 0.7}%` }} />
          </i>
        </span>
      </div>
    );
  }

  const rec = savedRecord(m.id);
  if (state === 'saved' && rec)
    return (
      <div className="mod-offline saved">
        <CheckCircle2 aria-hidden />
        <span>
          <b>Saved for offline</b> · {formatBytes(rec.bytes)} · {new Date(rec.at).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}
          <small>Lessons, practice, shorts and voice open even with no internet, in this browser.</small>
        </span>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => void start()} disabled={!online} tabIndex={tab} title="Save the newest version">
          <RefreshCw /> Update
        </button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => void remove()} tabIndex={tab}>
          <Trash2 /> Remove
        </button>
      </div>
    );

  return (
    <div className={`mod-offline ${state === 'partly' ? 'partly' : ''}`}>
      <CloudDownload aria-hidden />
      <span>
        <b>{state === 'partly' ? 'Part of this module is no longer saved' : `Study Module ${m.number} with no internet`}</b>
        <small>
          {err ||
            (!online
              ? 'Connect to the internet to download it.'
              : state === 'partly'
                ? 'Logging out removes paid lessons from this browser, and the browser may clear space. Download it again.'
                : 'Saves the lessons, practice, concept shorts and voice in this browser.')}
        </small>
      </span>
      <button type="button" className="btn btn-secondary btn-sm" onClick={() => void start()} disabled={!online || state === 'checking'} tabIndex={tab}>
        <CloudDownload /> {state === 'partly' ? 'Download again' : 'Download for offline'}
      </button>
    </div>
  );
}
