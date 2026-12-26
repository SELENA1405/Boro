import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { api } from './api';
import { DEMO } from './config';

export interface User {
  id: number;
  name: string;
  email: string;
  coins: number;
}

interface AuthValue {
  user: User | null;
  /** True until the first session check finishes. */
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthValue | null>(null);

/** The account everyone browses as on the GitHub Pages demo, which has no server. */
const DEMO_USER: User = { id: 0, name: 'Demo Student', email: 'demo@boro.example', coins: 1000 };
const demoUnavailable = async () => {
  throw new Error('Accounts aren’t available on this demo yet.');
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(DEMO ? DEMO_USER : null);
  const [loading, setLoading] = useState(!DEMO);

  useEffect(() => {
    if (DEMO) return;
    api<{ user: User | null }>('/auth/me')
      .then((d) => setUser(d.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const d = await api<{ user: User }>('/auth/login', 'POST', { email, password });
    setUser(d.user);
  }, []);

  const signup = useCallback(async (name: string, email: string, password: string) => {
    const d = await api<{ user: User }>('/auth/signup', 'POST', { name, email, password });
    setUser(d.user);
  }, []);

  const logout = useCallback(async () => {
    await api('/auth/logout', 'POST');
    setUser(null);
  }, []);

  const value = useMemo(
    () => (DEMO ? { user, loading, login: demoUnavailable, signup: demoUnavailable, logout: demoUnavailable } : { user, loading, login, signup, logout }),
    [user, loading, login, signup, logout],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}

export const initialOf = (name: string) => name.trim().charAt(0).toUpperCase() || '?';

/** Only allow redirects to paths on this site. */
export function safeNext(next: string | null): string {
  return next && next.startsWith('/') && !next.startsWith('//') ? next : '/';
}
