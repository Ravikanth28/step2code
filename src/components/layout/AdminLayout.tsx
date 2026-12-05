import { useCallback, useEffect, useState } from 'react';
import { HelpButton, TourHost } from '@/components/tour/Tour';
import { adminTours } from '@/components/tour/tours';
import { ThemeToggle } from '@/lib/theme';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Activity, BellRing, ChartNoAxesColumn, ClipboardList, Flag, IndianRupee, LayoutDashboard, Menu, ScrollText, ShieldCheck, Users, Wallet } from 'lucide-react';
import { LogoutButton } from './LogoutButton';
import { Logo } from '@/components/ui/Logo';
import { useAdmin } from '@/lib/session';
import { api, initials } from '@/lib/api';

const NAV = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/students', label: 'Students', icon: Users },
  { to: '/admin/payments', label: 'Payment requests', icon: Wallet },
  { to: '/admin/insights', label: 'Class insights', icon: ChartNoAxesColumn },
  { to: '/admin/assignments', label: 'Assignments', icon: ClipboardList },
  { to: '/admin/reports', label: 'Reports', icon: Flag },
  { to: '/admin/pricing', label: 'Plans & pricing', icon: IndianRupee },
  { to: '/admin/audit', label: 'Audit log', icon: ScrollText },
  { to: '/admin/system', label: 'System health', icon: Activity },
];

/** The admin area. Only admins get here (see AdminGate); it shares nothing with the student area. */
export function AdminLayout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { user, logout } = useAdmin();
  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  // tours seen: kept on the server for admins, so a new or private browser window does not show them again
  const tourKey = `s2c-tours:admin:${user.id}`;
  const [toursReady, setToursReady] = useState(false);
  useEffect(() => {
    api<{ seen: string[] }>('/admin/me/tours')
      .then((r) => {
        try {
          const local = JSON.parse(localStorage.getItem(tourKey) ?? '[]') as string[];
          localStorage.setItem(tourKey, JSON.stringify(Array.from(new Set([...local, ...r.seen]))));
        } catch {
          /* storage blocked */
        }
      })
      .catch(() => {})
      .finally(() => setToursReady(true));
  }, [tourKey]);
  const saveTours = useCallback((seen: string[]) => void api('/admin/me/tours', { method: 'PUT', body: { seen } }).catch(() => {}), []);

  // red badge: how many UPI payments wait for approval (checked every minute and after each approve / reject)
  const [pending, setPending] = useState(0);
  useEffect(() => {
    const check = () =>
      api<{ pending: number }>('/admin/payments/count')
        .then((r) => setPending(r.pending))
        .catch(() => {});
    void check();
    const t = setInterval(check, 60000);
    window.addEventListener('s2c-payments', check);
    window.addEventListener('focus', check);
    return () => {
      clearInterval(t);
      window.removeEventListener('s2c-payments', check);
      window.removeEventListener('focus', check);
    };
  }, []);

  // red badge: open problem reports from students
  const [openReports, setOpenReports] = useState(0);
  useEffect(() => {
    const check = () =>
      api<{ open: number }>('/admin/reports/count')
        .then((r) => setOpenReports(r.open))
        .catch(() => {});
    void check();
    const t = setInterval(check, 120000);
    window.addEventListener('s2c-reports', check);
    return () => {
      clearInterval(t);
      window.removeEventListener('s2c-reports', check);
    };
  }, []);

  return (
    <TourHost storeKey={tourKey} pick={adminTours} ready={toursReady} onSeen={saveTours}>
    <div className="app admin-app">
      <aside className={`sidebar ${open ? 'open' : ''}`} aria-label="Admin navigation">
        <Link to="/admin" className="admin-brand">
          <Logo />
          <span className="admin-badge">
            <ShieldCheck /> Admin
          </span>
        </Link>
        <nav className="nav-group">
          <div className="nav-heading">Manage</div>
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon aria-hidden />
              {label}
              {to === '/admin/payments' && pending > 0 && (
                <span className="nav-badge" aria-label={`${pending} waiting`}>
                  {pending}
                </span>
              )}
              {to === '/admin/reports' && openReports > 0 && (
                <span className="nav-badge" aria-label={`${openReports} open`}>
                  {openReports}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-user" style={{ marginTop: 'auto' }}>
          <span className="avatar admin">{initials(user.name)}</span>
          <div className="meta">
            <b>{user.name}</b>
            <span>{user.college || user.email}</span>
          </div>
          <LogoutButton who="admin" onLogout={logout} />
        </div>
      </aside>
      <div className={`scrim ${open ? 'open' : ''}`} onClick={() => setOpen(false)} />
      <div className="main">
        <header className="topbar">
          <button className="icon-btn menu-btn" aria-label="Open menu" onClick={() => setOpen(true)}>
            <Menu />
          </button>
          <span className="top-badge admin" title="You are in the admin area">
            <ShieldCheck aria-hidden /> Step2Code <i>Admin</i>
          </span>
          <div className="topbar-right">
            <span className="stat-pill" title="Signed in as admin">
              <ShieldCheck aria-hidden /> {user.email}
            </span>
            <Link to="/admin/payments" className={`icon-btn top-bell ${pending ? 'on' : ''}`} aria-label={pending ? `${pending} payment requests waiting` : 'Payment requests'} title={pending ? `${pending} payment request${pending > 1 ? 's' : ''} waiting` : 'No payment waiting'}>
              <BellRing />
              {pending > 0 && <span className="nav-badge">{pending}</span>}
            </Link>
            <HelpButton />
            <ThemeToggle />
          </div>
        </header>
        <main className="content">
          {user.demo && (
            <div className="ops-note" role="note" style={{ marginBottom: 16 }}>
              <b>Demo admin: view only.</b> You can look around, but changes and downloads are switched off, and students' names, emails and phone numbers are hidden.
            </div>
          )}
          <Outlet />
        </main>
      </div>
    </div>
    </TourHost>
  );
}
