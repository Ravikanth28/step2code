import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { Award, Check, Copy, Download, FileText, Linkedin, Lock, MessageCircle, Sparkles, X } from 'lucide-react';
import { PageHeader } from '@/components/ui/Card';
import { Robot } from '@/components/learn/Robot';
import { api, ApiError } from '@/lib/api';
import { useProgress } from '@/lib/progress';
import { useStudent } from '@/lib/session';
import { course } from '@/data/course';
import { certificateSvg, type CertData, type CertFont } from '@/lib/certificate';
import { certFonts, downloadPng, printPdf } from '@/lib/certExport';

type Cert = { id: string; kind: 'module' | 'course'; moduleNo: number | null; name: string; subject: string; detail: string; issuedAt: number };
type Mine = { certificates: Cert[]; earned: { modules: number[]; course: boolean }; ready: boolean; missing: boolean; demo: boolean };

const verifyUrl = (id: string) => `${window.location.origin}/verify/${id}`;
const toData = (c: Cert, demo = false): CertData => ({ id: c.id, name: c.name, kind: c.kind, subject: c.subject, detail: c.detail, issuedAt: c.issuedAt, verifyUrl: verifyUrl(c.id), demo });

function useFonts() {
  const [fonts, setFonts] = useState<CertFont[] | null>(null);
  useEffect(() => {
    void certFonts().then(setFonts);
  }, []);
  return fonts;
}

/** The certificate picture, drawn from the same SVG the downloads use. */
export function CertificateArt({ c, fonts, className = '' }: { c: CertData; fonts: CertFont[] | null; className?: string }) {
  const svg = useMemo(() => (fonts ? certificateSvg(c, fonts) : ''), [c, fonts]);
  if (!fonts) return <div className={`cert-art cert-art-loading ${className}`} aria-label="Loading the certificate" />;
  return <div className={`cert-art ${className}`} role="img" aria-label={`Certificate for ${c.name}: ${c.subject}`} dangerouslySetInnerHTML={{ __html: svg }} />;
}

function CertModal({ c, fonts, onClose, demo }: { c: CertData; fonts: CertFont[] | null; onClose: () => void; demo?: boolean }) {
  const [busy, setBusy] = useState<'' | 'png' | 'pdf'>('');
  const [copied, setCopied] = useState(false);
  const [err, setErr] = useState('');
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', key);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', key);
      document.body.style.overflow = '';
    };
  }, [onClose]);
  const run = async (what: 'png' | 'pdf') => {
    setBusy(what);
    setErr('');
    try {
      await (what === 'png' ? downloadPng(c) : printPdf(c));
    } catch (e) {
      setErr((e as Error).message || 'Could not download. Try again.');
    } finally {
      setBusy('');
    }
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(c.verifyUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setErr('Could not copy. Long-press the link to copy it.');
    }
  };
  const shareText = `I earned my Step2Code certificate: ${c.subject} 🎓`;
  return createPortal(
    <div className="cert-modal" role="dialog" aria-modal="true" aria-label={`Certificate: ${c.subject}`}>
      <div className="cert-modal-scrim" onClick={onClose} />
      <div className="cert-modal-box">
        <button ref={closeRef} className="icon-btn cert-modal-close" aria-label="Close" onClick={onClose}>
          <X />
        </button>
        <CertificateArt c={c} fonts={fonts} className="big" />
        {demo ? (
          <p className="cert-modal-note">This is a sample. Create your own free account to earn real certificates with your name.</p>
        ) : (
          <>
            <div className="cert-actions">
              <button className="btn btn-primary" onClick={() => void run('png')} disabled={!!busy}>
                <Download aria-hidden /> {busy === 'png' ? 'Making the picture…' : 'Download picture (PNG)'}
              </button>
              <button className="btn btn-secondary" onClick={() => void run('pdf')} disabled={!!busy}>
                <FileText aria-hidden /> {busy === 'pdf' ? 'Opening…' : 'Save as PDF'}
              </button>
              <a className="btn btn-secondary" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(c.verifyUrl)}`} target="_blank" rel="noopener noreferrer">
                <Linkedin aria-hidden /> LinkedIn
              </a>
              <a className="btn btn-secondary" href={`https://wa.me/?text=${encodeURIComponent(`${shareText} ${c.verifyUrl}`)}`} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden /> WhatsApp
              </a>
            </div>
            <div className="cert-verify">
              <span>Anyone can check it is real:</span>
              <code>{c.verifyUrl.replace(/^https?:\/\//, '')}</code>
              <button className="btn btn-ghost btn-sm" onClick={() => void copy()}>
                {copied ? <Check aria-hidden /> : <Copy aria-hidden />} {copied ? 'Copied' : 'Copy link'}
              </button>
            </div>
            <p className="muted text-xs cert-pdf-tip">For a PDF: in the print box, choose “Save as PDF” as the printer.</p>
          </>
        )}
        {err && <p className="rp-err">{err}</p>}
      </div>
    </div>,
    document.body,
  );
}

/** Student → Certificates: one per finished module, and one for the whole course. */
export function CertificatesPage() {
  const { user } = useStudent();
  const { isDone } = useProgress();
  const fonts = useFonts();
  const [mine, setMine] = useState<Mine | null>(null);
  const [err, setErr] = useState('');
  const [open, setOpen] = useState<{ c: CertData; demo?: boolean } | null>(null);
  const [claiming, setClaiming] = useState<string>('');
  const [fresh, setFresh] = useState<string>('');

  const load = useCallback(() => {
    api<Mine>('/me/certificates')
      .then(setMine)
      .catch((e) => setErr(e instanceof ApiError ? e.message : 'Could not load your certificates.'));
  }, []);
  useEffect(load, [load]);

  const modules = course.filter((m) => m.status === 'available' && m.lessons.length);
  const doneIn = (m: (typeof modules)[number]) => m.lessons.filter((l) => isDone(`lesson-${l.slug}`)).length;
  const allDone = modules.every((m) => doneIn(m) === m.lessons.length);
  const certFor = (kind: 'module' | 'course', n?: number) => mine?.certificates.find((c) => c.kind === kind && (kind === 'course' || c.moduleNo === n));

  const claim = async (kind: 'module' | 'course', moduleNo?: number, retry = true) => {
    const key = `${kind}-${moduleNo ?? 0}`;
    setClaiming(key);
    setErr('');
    try {
      const r = await api<{ certificate: Cert }>('/me/certificates/claim', { method: 'POST', body: { kind, moduleNo } });
      setMine((m) => (m ? { ...m, certificates: [...m.certificates.filter((c) => c.id !== r.certificate.id), r.certificate] } : m));
      setFresh(r.certificate.id);
      setOpen({ c: toData(r.certificate) });
      setClaiming('');
    } catch (e) {
      // just finished: the progress reaches the server within 15 seconds, so try once more
      if (retry && e instanceof ApiError && e.status === 400 && /wait 15 seconds/.test(e.message)) {
        setTimeout(() => void claim(kind, moduleNo, false), 16000);
        return;
      }
      setClaiming('');
      setErr(e instanceof ApiError ? e.message : 'Could not get the certificate. Try again.');
    }
  };

  const sample: CertData = { id: 'S2C-M01-SAMPLE', name: user.name || 'Your Name', kind: 'module', subject: `Module 1 · ${modules[0]?.title ?? 'C basics'}`, detail: `${modules[0]?.lessons.length ?? 8} interactive lessons, practice problems and the module quiz, completed on Step2Code`, issuedAt: Date.now(), verifyUrl: verifyUrl('S2C-M01-SAMPLE'), demo: true };
  const courseCert = certFor('course');
  const earnedCount = (mine?.certificates.length ?? 0);

  return (
    <>
      <PageHeader crumbs={['You', 'Certificates']} title="Certificates" description="Finish every lesson in a module to earn its certificate. Finish all modules for the full course certificate. Download them, print them, or share them on LinkedIn." />
      {mine?.missing && <div className="ops-note">Certificates need a database update on the server. Please tell your teacher; your progress is safe.</div>}
      {mine?.demo && (
        <div className="ops-note">
          <b>Demo account:</b> certificates are only for real accounts. <button className="link-btn" onClick={() => setOpen({ c: sample, demo: true })}>See a sample certificate</button>, then create your free account to earn yours.
        </div>
      )}
      {err && <div className="auth-error">{err}</div>}

      <section className={`cert-hero ${courseCert ? 'earned' : ''}`}>
        <div className="cert-hero-art">
          {courseCert ? (
            <button className="cert-thumb" onClick={() => setOpen({ c: toData(courseCert) })} aria-label="Open your course certificate">
              <CertificateArt c={toData(courseCert)} fonts={fonts} />
            </button>
          ) : (
            <div className="cert-thumb locked">
              <CertificateArt c={{ ...sample, kind: 'course', subject: 'C Programming: Basics to Trees', id: 'S2C-C00-LOCKED', demo: false }} fonts={fonts} />
              <span className="cert-lock">
                <Lock aria-hidden />
              </span>
            </div>
          )}
        </div>
        <div className="cert-hero-text">
          <span className="badge badge-brand">
            <Award aria-hidden /> Full course certificate
          </span>
          <h2>C Programming: Basics to Trees</h2>
          {courseCert ? (
            <>
              <p>You finished the whole course. 🎉 This is the one to show recruiters.</p>
              <button className="btn btn-primary" onClick={() => setOpen({ c: toData(courseCert) })}>
                <Award aria-hidden /> View & download
              </button>
            </>
          ) : allDone && !mine?.demo ? (
            <>
              <p>You finished every module. Your course certificate is ready!</p>
              <button className="btn btn-primary" onClick={() => void claim('course')} disabled={!!claiming}>
                <Sparkles aria-hidden /> {claiming === 'course-0' ? 'Getting it ready…' : 'Get my course certificate'}
              </button>
            </>
          ) : (
            <>
              <p>
                Finish all {modules.length} modules to earn it. You have <b>{modules.filter((m) => doneIn(m) === m.lessons.length).length}</b> of {modules.length} done.
              </p>
              <div className="cert-meter" aria-hidden>
                <span style={{ width: `${(modules.filter((m) => doneIn(m) === m.lessons.length).length / modules.length) * 100}%` }} />
              </div>
            </>
          )}
        </div>
      </section>

      <h2 className="cert-h2">
        Module certificates <span className="muted">· {earnedCount - (courseCert ? 1 : 0)} of {modules.length} earned</span>
      </h2>
      <div className="cert-grid">
        {modules.map((m) => {
          const c = certFor('module', m.number);
          const done = doneIn(m);
          const ready = done === m.lessons.length;
          const key = `module-${m.number}`;
          return (
            <article key={m.id} className={`cert-card ${c ? 'earned' : ready ? 'ready' : 'locked'} ${c && fresh === c.id ? 'fresh' : ''}`}>
              {c ? (
                <button className="cert-thumb" onClick={() => setOpen({ c: toData(c) })} aria-label={`Open your Module ${m.number} certificate`}>
                  <CertificateArt c={toData(c)} fonts={fonts} />
                </button>
              ) : (
                <div className="cert-thumb locked">
                  <span className="cert-num">{m.number}</span>
                  {ready ? <Sparkles aria-hidden className="cert-spark" /> : <Lock aria-hidden />}
                </div>
              )}
              <div className="cert-card-body">
                <span className="muted text-xs">Module {m.number}</span>
                <b>{m.title}</b>
                {c ? (
                  <button className="btn btn-secondary btn-sm" onClick={() => setOpen({ c: toData(c) })}>
                    <Award aria-hidden /> View & download
                  </button>
                ) : ready && !mine?.demo ? (
                  <button className="btn btn-primary btn-sm" onClick={() => void claim('module', m.number)} disabled={!!claiming}>
                    <Sparkles aria-hidden /> {claiming === key ? 'Getting it ready…' : 'Get certificate'}
                  </button>
                ) : (
                  <>
                    <div className="cert-meter small" aria-label={`${done} of ${m.lessons.length} lessons done`}>
                      <span style={{ width: `${(done / m.lessons.length) * 100}%` }} />
                    </div>
                    <span className="muted text-xs">
                      {done} of {m.lessons.length} lessons ·{' '}
                      <Link to={`/app/learn/${(m.lessons.find((l) => !isDone(`lesson-${l.slug}`)) ?? m.lessons[0]).slug}`}>{done ? 'Continue' : 'Start'}</Link>
                    </span>
                  </>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {earnedCount === 0 && !mine?.demo && (
        <div className="cert-empty">
          <Robot mood="wave" size={64} />
          <p>
            Your first certificate is waiting at the end of <b>Module 1</b>. <button className="link-btn" onClick={() => setOpen({ c: sample, demo: true })}>See what it looks like</button>
          </p>
        </div>
      )}

      {open && <CertModal c={open.c} fonts={fonts} demo={open.demo} onClose={() => setOpen(null)} />}
    </>
  );
}
