import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ExternalLink, EyeOff, Flag, RotateCcw } from 'lucide-react';
import { PageHeader } from '@/components/ui/Card';
import { api, ApiError } from '@/lib/api';

type Report = {
  id: string;
  at: number;
  status: 'open' | 'fixed' | 'ignored';
  kind: string;
  reason: 'wrong' | 'confusing' | 'broken' | 'other';
  note: string;
  target: string;
  title: string;
  page: string;
  name: string;
  email: string;
  demo?: boolean;
  closedBy?: string;
};

const REASON: Record<Report['reason'], { label: string; tone: string }> = {
  wrong: { label: 'Wrong answer', tone: 'badge-error' },
  confusing: { label: 'Confusing', tone: 'badge-warning' },
  broken: { label: 'Not working', tone: 'badge-brand' },
  other: { label: 'Other', tone: '' },
};
const KIND: Record<string, string> = { lesson: 'Lesson', quiz: 'Quiz question', selfcheck: 'Self-check', program: 'Practice program', debug: 'Bug Hunt', puzzle: 'Logic puzzle', page: 'Page' };
const TABS = [
  { id: 'open', label: 'Open' },
  { id: 'fixed', label: 'Fixed' },
  { id: 'ignored', label: 'Ignored' },
] as const;

const ago = (t: number) => {
  const m = Math.round((Date.now() - t) / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  return new Date(t).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
};

/** Admin → Reports: what students flagged with "Report a problem". */
export function AdminReports() {
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('open');
  const [list, setList] = useState<Report[] | null>(null);
  const [missing, setMissing] = useState(false);
  const [msg, setMsg] = useState('');

  const load = useCallback(() => {
    setList(null);
    api<{ reports: Report[]; missing: boolean }>(`/admin/reports?status=${tab}`)
      .then((r) => {
        setList(r.reports);
        setMissing(r.missing);
      })
      .catch((e) => {
        setList([]);
        setMsg(e instanceof ApiError ? e.message : 'Could not load the reports.');
      });
  }, [tab]);
  useEffect(load, [load]);

  const mark = async (r: Report, status: Report['status']) => {
    setMsg('');
    try {
      await api(`/admin/reports/${r.id}`, { method: 'PUT', body: { status } });
      setList((l) => l?.filter((x) => x.id !== r.id) ?? null);
      window.dispatchEvent(new Event('s2c-reports'));
    } catch (e) {
      setMsg(e instanceof ApiError ? e.message : 'Could not save. Try again.');
    }
  };

  return (
    <>
      <PageHeader title="Reports" description="Problems students flagged with the 🚩 button on lessons, quiz questions, programs and puzzles. Open the page, fix it, then mark it Fixed." />
      {missing && (
        <div className="ops-note" style={{ marginBottom: 16 }}>
          <b>Needs database update 010.</b> Run <code>server/supabase/010_records.sql</code> in Supabase → SQL Editor, then reload this page.
        </div>
      )}
      <div className="rpa-tabs" role="tablist" aria-label="Report status">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} className={`rpa-tab ${tab === t.id ? 'on' : ''}`} onClick={() => setTab(t.id)}>
            {t.label}
            {tab === t.id && list && <span className="rpa-count">{list.length}</span>}
          </button>
        ))}
      </div>
      {msg && <div className="ops-note">{msg}</div>}
      {!list ? (
        <p className="muted">Loading…</p>
      ) : list.length === 0 ? (
        <div className="rpa-empty">
          <Flag aria-hidden />
          <b>{tab === 'open' ? 'No open reports. 🎉' : `No ${tab} reports yet.`}</b>
          <p className="muted">{tab === 'open' ? 'When a student presses "Report a problem", it appears here.' : 'Reports you mark move here.'}</p>
        </div>
      ) : (
        <ul className="rpa-list">
          {list.map((r) => (
            <li key={r.id} className="rpa-item">
              <div className="rpa-top">
                <span className={`badge ${REASON[r.reason]?.tone ?? ''}`}>{REASON[r.reason]?.label ?? r.reason}</span>
                <span className="badge">{KIND[r.kind] ?? r.kind}</span>
                {r.demo && <span className="badge">demo account</span>}
                <span className="muted text-xs" style={{ marginLeft: 'auto' }}>
                  {ago(r.at)}
                </span>
              </div>
              <b className="rpa-title">{r.title || r.page}</b>
              {r.note ? <p className="rpa-note">“{r.note}”</p> : <p className="muted text-sm">No note.</p>}
              <div className="rpa-foot">
                <span className="muted text-xs">
                  From <b>{r.name}</b> · {r.email}
                  {r.closedBy && ` · marked by ${r.closedBy}`}
                </span>
                <span className="rpa-actions">
                  <Link className="btn btn-secondary btn-sm" to={r.page} target="_blank" rel="noopener">
                    <ExternalLink aria-hidden /> Open page
                  </Link>
                  {r.status === 'open' ? (
                    <>
                      <button className="btn btn-primary btn-sm" onClick={() => void mark(r, 'fixed')}>
                        <Check aria-hidden /> Fixed
                      </button>
                      <button className="btn btn-ghost btn-sm" onClick={() => void mark(r, 'ignored')}>
                        <EyeOff aria-hidden /> Ignore
                      </button>
                    </>
                  ) : (
                    <button className="btn btn-ghost btn-sm" onClick={() => void mark(r, 'open')}>
                      <RotateCcw aria-hidden /> Reopen
                    </button>
                  )}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
