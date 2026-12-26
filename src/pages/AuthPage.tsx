import { useState, type FormEvent } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router';
import { Link } from '../components/Link';
import { safeNext, useAuth } from '../auth';
import { PageLoading } from '../components/RequireAuth';
import { asset } from '../config';

type Mode = 'login' | 'signup';

const COPY: Record<Mode, { title: string; sub: string; submit: string; busy: string; switchText: string; switchLink: string; switchTo: string }> = {
  login: {
    title: 'Welcome back',
    sub: 'Log in to borrow, lend and track your items.',
    submit: 'Log in',
    busy: 'Logging in…',
    switchText: 'New to BoRo?',
    switchLink: 'Create an account',
    switchTo: '/signup',
  },
  signup: {
    title: 'Join BoRo',
    sub: 'Borrow from other students and earn coins by lending.',
    submit: 'Create account',
    busy: 'Creating account…',
    switchText: 'Already have an account?',
    switchLink: 'Log in',
    switchTo: '/login',
  },
};

export default function AuthPage({ mode }: { mode: Mode }) {
  const { user, loading, login, signup } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = safeNext(params.get('next'));
  const c = COPY[mode];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (loading) return <PageLoading />;
  if (user && !busy) return <Navigate to={next} replace />;

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      if (mode === 'login') await login(email, password);
      else await signup(name, email, password);
      navigate(next, { replace: true, viewTransition: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
      setBusy(false);
    }
  };

  const switchHref = params.get('next') ? `${c.switchTo}?next=${encodeURIComponent(next)}` : c.switchTo;

  return (
    <main className="container auth-page">
      <section className="card auth-card">
        <div className="stack-xs">
          <h1 className="h1">{c.title}</h1>
          <p className="lead">{c.sub}</p>
        </div>
        <form className="auth-form" onSubmit={onSubmit} noValidate>
          {mode === 'signup' && (
            <label className="field">
              Your name
              <input className="input input-sm" autoComplete="name" required maxLength={60} value={name} onChange={(e) => setName(e.target.value)} />
            </label>
          )}
          <label className="field">
            Email
            <input className="input input-sm" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label className="field">
            Password
            <span className="password-wrap">
              <input
                className="input input-sm"
                type={showPassword ? 'text' : 'password'}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                required
                minLength={mode === 'signup' ? 8 : undefined}
                aria-describedby={mode === 'signup' ? 'pw-hint' : undefined}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button type="button" className="show-pw" aria-pressed={showPassword} onClick={() => setShowPassword((s) => !s)}>
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </span>
            {mode === 'signup' && (
              <span id="pw-hint" className="hint">
                At least 8 characters
              </span>
            )}
          </label>
          {error && (
            <p role="alert" className="error appear">
              {error}
            </p>
          )}
          <button type="submit" className="btn btn-primary" disabled={busy}>
            {busy ? c.busy : c.submit}
          </button>
        </form>
        <p className="auth-switch">
          {c.switchText}{' '}
          <Link to={switchHref} className="text-link inline">
            {c.switchLink}
          </Link>
        </p>
      </section>
      <div className="auth-art" aria-hidden="true">
        <img src={asset('images/hero.webp')} alt="" width={1110} height={1110} />
      </div>
    </main>
  );
}
