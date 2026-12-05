import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BadgeCheck, ShieldX } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { api } from '@/lib/api';
import type { CertData, CertFont } from '@/lib/certificate';
import { fmtCertDate } from '@/lib/certificate';
import { certFonts } from '@/lib/certExport';
import { CertificateArt } from '@/pages/app/Certificates';

type Cert = { id: string; kind: 'module' | 'course'; name: string; subject: string; detail: string; issuedAt: number };

/** Public page opened by the QR code on a certificate: says whether it is a real Step2Code certificate. */
export function VerifyPage() {
  const { id = '' } = useParams();
  const [state, setState] = useState<{ valid: boolean; certificate?: Cert } | null>(null);
  const [fonts, setFonts] = useState<CertFont[] | null>(null);
  useEffect(() => {
    document.title = 'Verify a certificate · Step2Code';
    api<{ valid: boolean; certificate?: Cert }>(`/verify/${encodeURIComponent(id.toUpperCase())}`)
      .then(setState)
      .catch(() => setState({ valid: false }));
    void certFonts().then(setFonts);
  }, [id]);

  const c = state?.certificate;
  const data: CertData | null = c ? { ...c, verifyUrl: `${window.location.origin}/verify/${c.id}` } : null;

  return (
    <div className="verify-page">
      <header className="verify-top">
        <Link to="/" aria-label="Step2Code home">
          <Logo />
        </Link>
      </header>
      <main className="verify-main">
        {!state ? (
          <p className="muted">Checking the certificate…</p>
        ) : state.valid && c && data ? (
          <>
            <div className="verify-badge ok">
              <BadgeCheck aria-hidden />
              <div>
                <b>This is a real Step2Code certificate.</b>
                <span>
                  Issued to <b>{c.name}</b> for <b>{c.subject}</b> on {fmtCertDate(c.issuedAt)}. Certificate ID <code>{c.id}</code>.
                </span>
              </div>
            </div>
            <CertificateArt c={data} fonts={fonts} className="big" />
            <p className="muted text-sm verify-foot">
              Step2Code is an interactive platform for learning C programming and data structures. Certificates are issued only after every lesson of the module is completed.
            </p>
          </>
        ) : (
          <div className="verify-badge bad">
            <ShieldX aria-hidden />
            <div>
              <b>We could not find this certificate.</b>
              <span>
                Check the ID <code>{id}</code> for typing mistakes. A real Step2Code certificate ID looks like <code>S2C-M03-7K4P92</code>.
              </span>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
