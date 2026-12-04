import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/** One step of a breadcrumb trail: a label (linked automatically when it names a known page) or a label with its own link. */
export type Crumb = string | { label: string; to?: string };

// labels that name a page, so every trail is clickable without each page spelling out links
const STUDENT_PAGES: Record<string, string> = {
  Home: '/app',
  'C course': '/app/learn',
  Problems: '/app/problems',
  'Logic gym': '/app/logic',
  'Debug lab': '/app/debug',
  'Bug Zoo': '/app/debug/zoo',
  Interview: '/app/debug',
  'My progress': '/app/progress',
  'My programs': '/app/programs',
  Plans: '/app/pricing',
  'C playground': '/app/playground',
};
const ADMIN_PAGES: Record<string, string> = {
  Admin: '/admin',
  Students: '/admin/students',
  'Payment requests': '/admin/payments',
  'Class insights': '/admin/insights',
  'Plans & pricing': '/admin/pricing',
  'Audit log': '/admin/audit',
  System: '/admin/system',
};

function linkFor(label: string, trail: string[], admin: boolean): string | undefined {
  if (admin) return ADMIN_PAGES[label];
  const mod = /^Module (\d+)/.exec(label);
  if (mod) return `/app/learn?module=${mod[1]}`;
  if (label === 'Learn the method') return trail.includes('Problems') ? '/app/problems' : '/app/debug';
  return STUDENT_PAGES[label];
}

/**
 * Breadcrumb trail. In the student area it starts at Home (the dashboard), in the admin area at Admin.
 * Every step but the last (the page you are on) is a link.
 */
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  const admin = useLocation().pathname.startsWith('/admin');
  const items = crumbs.map((c) => (typeof c === 'string' ? { label: c, to: undefined as string | undefined } : c));
  const root = admin ? 'Admin' : 'Home';
  if (items[0]?.label !== root) items.unshift({ label: root, to: undefined });
  const labels = items.map((c) => c.label);
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <ol>
        {items.map((c, i) => {
          const last = i === items.length - 1;
          const to = c.to ?? linkFor(c.label, labels, admin);
          return (
            <li key={`${i}-${c.label}`}>
              {i > 0 && <ChevronRight aria-hidden className="breadcrumb-sep" />}
              {last || !to ? <span aria-current={last ? 'page' : undefined}>{c.label}</span> : <Link to={to}>{c.label}</Link>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

interface CardProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  action?: ReactNode;
  children?: ReactNode;
  className?: string;
  flush?: boolean;
}

export function Card({ title, subtitle, action, children, className = '', flush = false }: CardProps) {
  return (
    <section className={`card ${className}`}>
      {(title || action) && (
        <header className="card-head">
          <div>
            {title && <h2 className="card-title">{title}</h2>}
            {subtitle && <p className="card-sub">{subtitle}</p>}
          </div>
          {action}
        </header>
      )}
      {flush ? children : <div className="card-body">{children}</div>}
    </section>
  );
}

export function ProgressBar({ value, tone }: { value: number; tone?: 'danger' | 'success' }) {
  return (
    <div className={`progress ${tone ? `is-${tone}` : ''}`} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <span style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

export function PageHeader({ crumbs, title, description, actions }: { crumbs?: Crumb[]; title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="page-header">
      <div>
        {crumbs && crumbs.length > 0 && <Breadcrumbs crumbs={crumbs} />}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {actions && <div className="row">{actions}</div>}
    </div>
  );
}
