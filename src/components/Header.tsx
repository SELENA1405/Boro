import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { initialOf, useAuth } from '../auth';
import { BellIcon, ChatIcon } from './Icons';
import { Link, NavLink } from './Link';
import { asset, DEMO } from '../config';

type Panel = 'alerts' | 'chat' | 'account' | null;

const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/browse', label: 'Browse items', also: '/items/' },
  { to: '/lend', label: 'Lend' },
  { to: '/track', label: 'Track' },
  { to: '/profile', label: 'Profile' },
];

export default function Header() {
  const { user, loading, logout } = useAuth();
  const [panel, setPanel] = useState<Panel>(null);
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const ref = useRef<HTMLDivElement>(null);

  // Close any open panel when the page changes.
  useEffect(() => setPanel(null), [pathname]);

  // Close the open panel on an outside click or Escape.
  useEffect(() => {
    if (!panel) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setPanel(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPanel(null);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [panel]);

  const toggle = (p: Exclude<Panel, null>) => setPanel((cur) => (cur === p ? null : p));

  const onLogout = async () => {
    setPanel(null);
    await logout();
    navigate('/', { viewTransition: true });
  };

  // Send people back here after they log in, unless they're already on an auth page.
  const onAuthPage = pathname === '/login' || pathname === '/signup';
  const nextParam = onAuthPage || pathname === '/' ? '' : `?next=${encodeURIComponent(pathname + search)}`;

  return (
    <header className="site-header">
      <div className="container header-inner" ref={ref}>
        <Link to="/" aria-label="BoRo home" className="logo">
          <img src={asset('images/logo.png')} alt="BoRo" width={56} height={57} />
        </Link>

        <nav aria-label="Main" className="main-nav">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              className={({ isActive }) => (isActive || (n.also && pathname.startsWith(n.also)) ? 'nav-link active' : 'nav-link')}
            >
              {n.label}
            </NavLink>
          ))}
        </nav>

        {loading ? (
          <div className="header-actions" aria-hidden="true" />
        ) : user ? (
          <div className="header-actions">
            <Link to="/profile" className="coin-pill">
              {user.coins.toLocaleString()} coins
            </Link>
            <button className="icon-btn" aria-label="Notifications, 2 new" aria-expanded={panel === 'alerts'} onClick={() => toggle('alerts')}>
              <BellIcon />
              <span className="badge-dot" />
            </button>
            <button className="icon-btn" aria-label="Messages" aria-expanded={panel === 'chat'} onClick={() => toggle('chat')}>
              <ChatIcon />
            </button>
            <button className="avatar-btn" aria-label={`Account menu for ${user.name}`} aria-expanded={panel === 'account'} onClick={() => toggle('account')}>
              {initialOf(user.name)}
            </button>
          </div>
        ) : (
          <div className="header-actions">
            <Link to={`/login${nextParam}`} className="btn btn-ghost btn-sm">
              Log in
            </Link>
            <Link to={`/signup${nextParam}`} className="btn btn-dark btn-sm">
              Sign up
            </Link>
          </div>
        )}

        {user && panel === 'alerts' && (
          <div className="dropdown">
            <Link to="/track">
              <strong>Calculator is due back today</strong>
              <span>Library entrance, 17:00</span>
            </Link>
            <Link to="/lend">
              <strong>Beam wants to borrow your book</strong>
              <span>Accept or decline the request</span>
            </Link>
          </div>
        )}
        {user && panel === 'chat' && (
          <div className="dropdown">
            <Link to="/track">
              <strong>Nan</strong>
              <span>See you at the library entrance at 17:00</span>
            </Link>
            <Link to="/lend">
              <strong>Beam</strong>
              <span>Can I borrow your book for 3 days?</span>
            </Link>
          </div>
        )}
        {user && panel === 'account' && (
          <div className="dropdown">
            <div className="account-head">
              <strong>{user.name}</strong>
              <span>{user.email}</span>
            </div>
            <Link to="/profile">
              <strong>Profile</strong>
            </Link>
            {DEMO ? (
              <p className="dropdown-note">This is a demo. Accounts are coming soon.</p>
            ) : (
              <button className="dropdown-btn" onClick={onLogout}>
                Log out
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
