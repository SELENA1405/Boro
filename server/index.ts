import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import express, { type NextFunction, type Request, type Response } from 'express';
import {
  clearFailures,
  endSession,
  hashPassword,
  recordFailure,
  requireUser,
  startSession,
  tooManyFailures,
  userFromRequest,
  verifyAgainstDummy,
  verifyPassword,
} from './auth.ts';
import { db, publicUser, type UserRow } from './db.ts';

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '10kb' }));

// Requests that change data must be JSON from this site, which blocks cross-site form posts.
app.use('/api', (req, res, next) => {
  if (req.method === 'GET' || req.method === 'HEAD') return next();
  const origin = req.headers.origin;
  const host = (req.headers['x-forwarded-host'] as string | undefined) ?? req.headers.host;
  if (origin && new URL(origin).host !== host) {
    res.status(403).json({ error: 'Cross-site request refused.' });
    return;
  }
  if (!req.is('application/json')) {
    res.status(415).json({ error: 'Send JSON.' });
    return;
  }
  next();
});

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const str = (v: unknown) => (typeof v === 'string' ? v : '');

// ---------- Auth ----------

app.post('/api/auth/signup', async (req, res) => {
  const name = str(req.body?.name).trim();
  const email = str(req.body?.email).trim().toLowerCase();
  const password = str(req.body?.password);

  if (!name || name.length > 60) return void res.status(400).json({ error: 'Enter your name (up to 60 characters).' });
  if (!EMAIL_RE.test(email) || email.length > 254) return void res.status(400).json({ error: 'Enter a valid email address.' });
  if (password.length < 8) return void res.status(400).json({ error: 'Use at least 8 characters for your password.' });
  if (password.length > 200) return void res.status(400).json({ error: 'That password is too long.' });

  if (db.prepare('SELECT 1 FROM users WHERE email = ?').get(email)) {
    return void res.status(409).json({ error: 'An account with this email already exists. Try logging in.' });
  }

  const hash = await hashPassword(password);
  const { lastInsertRowid } = db.prepare('INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)').run(name, email, hash);
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(lastInsertRowid) as unknown as UserRow;
  startSession(res, user.id);
  res.status(201).json({ user: publicUser(user) });
});

app.post('/api/auth/login', async (req, res) => {
  const email = str(req.body?.email).trim().toLowerCase();
  const password = str(req.body?.password);
  const key = `${req.ip}|${email}`;

  if (tooManyFailures(key)) {
    return void res.status(429).json({ error: 'Too many attempts. Wait 15 minutes and try again.' });
  }

  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email) as UserRow | undefined;
  const ok = user ? await verifyPassword(password, user.password_hash) : await verifyAgainstDummy(password);
  if (!user || !ok) {
    recordFailure(key);
    return void res.status(401).json({ error: 'Email or password is incorrect.' });
  }

  clearFailures(key);
  startSession(res, user.id);
  res.json({ user: publicUser(user) });
});

app.post('/api/auth/logout', (req, res) => {
  endSession(req, res);
  res.json({ ok: true });
});

app.get('/api/auth/me', (req, res) => {
  const user = userFromRequest(req);
  res.json({ user: user ? publicUser(user) : null });
});

// ---------- Item alerts (per user) ----------

app.get('/api/alerts', requireUser, (req, res) => {
  const alerts = db.prepare('SELECT id, name FROM alerts WHERE user_id = ? ORDER BY id').all(req.user!.id);
  res.json({ alerts });
});

app.post('/api/alerts', requireUser, (req, res) => {
  const name = str(req.body?.name).trim();
  if (!name || name.length > 60) return void res.status(400).json({ error: 'Enter an item name (up to 60 characters).' });
  db.prepare('INSERT OR IGNORE INTO alerts (user_id, name) VALUES (?, ?)').run(req.user!.id, name);
  const alerts = db.prepare('SELECT id, name FROM alerts WHERE user_id = ? ORDER BY id').all(req.user!.id);
  res.status(201).json({ alerts });
});

app.delete('/api/alerts/:id', requireUser, (req, res) => {
  db.prepare('DELETE FROM alerts WHERE id = ? AND user_id = ?').run(Number(req.params.id), req.user!.id);
  res.json({ ok: true });
});

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Not found.' });
});

// ---------- Built site (after `npm run build`) ----------

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
if (existsSync(dist)) {
  app.use(express.static(dist, { index: false, maxAge: '1h' }));
  app.use((req, res, next) => (req.method === 'GET' ? res.sendFile(`${dist}index.html`) : next()));
}

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'Something went wrong. Please try again.' });
});

const port = Number(process.env.PORT ?? 3001);
app.listen(port, () => console.log(`BoRo server on http://localhost:${port}`));
