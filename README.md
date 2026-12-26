# Boro

BoRo is a campus lending site for students: borrow what you need from other students, and earn coins by lending what you already own.

## Run it

Needs Node 23.6 or newer (the server is TypeScript run directly by Node, with Node's built-in SQLite).

```sh
npm install
npm run dev      # site on http://localhost:5173, API on :3001
npm run build    # type-check and build to dist/
npm start        # serve the built site and API together on http://localhost:3001
```

Accounts are stored in `data/boro.db` (SQLite, git-ignored). Set `DATABASE_PATH` to put it elsewhere and `PORT` to change the port.

## Live demo

https://selena1405.github.io/Boro/ is a static demo on GitHub Pages. Pages can't run the login server, so the demo has no login: you browse as a demo student, and alerts you add last until the page reloads.

Publish the current code to it with:

```sh
npm run deploy
```

This builds with `VITE_DEMO=true` and `BASE_PATH=/Boro/` and pushes the result to the `gh-pages` branch, which Pages serves.

## Accounts

- Sign up with name, email and a password of at least 8 characters. Passwords are hashed with scrypt.
- Sessions are 30-day HttpOnly cookies. Sign-in is locked for 15 minutes after 10 failed attempts.
- Browse, Home and item pages are public. Lend, Track, Return check and Profile need you to log in.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: hero, search, items near you, how it works |
| `/browse` | Browse items, with search and category filters |
| `/items/:id` | Item details, rules and borrow request |
| `/track` | Track a borrow and start the return |
| `/lend` | Your items, incoming requests, add an item |
| `/lend/return` | Return check: compare photos and rate the borrower |
| `/profile` | Balance, stats, rewards, item alerts, history |
| `/login`, `/signup` | Log in and create an account |

Accounts, coin balances and item alerts are saved in the database. Items, requests, ratings and the profile stats are still demo data in `src/data.ts` and the pages.

Built with React, TypeScript, React Router, Vite and Express. Page changes use the browser's View Transitions API.
