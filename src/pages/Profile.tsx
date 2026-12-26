import { useEffect, useState, type FormEvent } from 'react';
import { api } from '../api';
import { initialOf, useAuth } from '../auth';
import { CloseIcon, CoinIcon, GiftIcon, StarIcon, ThumbIcon } from '../components/Icons';
import { asset, DEMO } from '../config';

interface Alert {
  id: number;
  name: string;
}

const MONTHS: [string, number][] = [
  ['Aug', 20],
  ['Sep', 35],
  ['Oct', 30],
  ['Nov', 60],
  ['Dec', 85],
];

const REWARDS = [
  { Icon: GiftIcon, title: 'Daily Login', text: '15 days streak' },
  { Icon: ThumbIcon, title: 'Community Helper', text: 'Liked 35 community posts' },
  { Icon: CoinIcon, title: 'Transaction Expert', text: 'Deposited 100 coins' },
];

const HISTORY = [
  { img: asset('images/calculator.jpg'), name: 'Scientific Calculator', status: 'Due back today' },
  { img: asset('images/badminton-racket.jpg'), name: 'Badminton racket', status: 'Returned on time' },
  { img: asset('images/glue-gun.jpg'), name: 'Glue gun', status: 'Returned on time' },
];

export default function Profile() {
  const user = useAuth().user!; // This page sits behind <RequireAuth>.
  const [draft, setDraft] = useState('');
  const [alerts, setAlerts] = useState<Alert[] | null>(null);
  const [alertError, setAlertError] = useState('');

  useEffect(() => {
    if (DEMO) {
      setAlerts([
        { id: 1, name: 'Tripod' },
        { id: 2, name: 'Camping tent' },
      ]);
      return;
    }
    api<{ alerts: Alert[] }>('/alerts')
      .then((d) => setAlerts(d.alerts))
      .catch((e) => {
        setAlerts([]);
        setAlertError(e.message);
      });
  }, []);

  const addAlert = async (e: FormEvent) => {
    e.preventDefault();
    const name = draft.trim();
    if (!name) return;
    setAlertError('');
    if (DEMO) {
      // The demo has no server, so alerts live only until the page reloads.
      setAlerts((cur) => (cur?.some((a) => a.name.toLowerCase() === name.toLowerCase()) ? cur : [...(cur ?? []), { id: Date.now(), name }]));
      setDraft('');
      return;
    }
    try {
      const d = await api<{ alerts: Alert[] }>('/alerts', 'POST', { name });
      setAlerts(d.alerts);
      setDraft('');
    } catch (err) {
      setAlertError(err instanceof Error ? err.message : 'Couldn’t save that alert.');
    }
  };

  const removeAlert = async (a: Alert) => {
    const before = alerts;
    setAlerts((cur) => cur?.filter((x) => x.id !== a.id) ?? null);
    if (DEMO) return;
    try {
      await api(`/alerts/${a.id}`, 'DELETE');
    } catch (err) {
      setAlerts(before);
      setAlertError(err instanceof Error ? err.message : 'Couldn’t remove that alert.');
    }
  };

  const latest = MONTHS[MONTHS.length - 1][0];

  return (
    <main className="container page">
      <div className="profile-top">
        <section className="profile-card">
          <div className="profile-id">
            <span className="avatar avatar-xxl">{initialOf(user.name)}</span>
            <div>
              <h1 className="h1 tight">{user.name}</h1>
              <span>Student ID checked</span>
            </div>
          </div>
          <div className="profile-ratings">
            <div className="p-rating">
              <span className="accent-text">
                <StarIcon size={26} />
              </span>
              <div>
                <div className="p-rating-num">3.5</div>
                <div className="small">as borrower</div>
              </div>
            </div>
            <div className="p-rating">
              <span className="accent-text">
                <StarIcon size={26} />
              </span>
              <div>
                <div className="p-rating-num">4.5</div>
                <div className="small">as lender</div>
              </div>
            </div>
          </div>
        </section>
        <section className="card balance-card">
          <h2>Your Balance</h2>
          <div className="balance-row">
            <span className="balance">{user.coins.toLocaleString()} coins</span>
            <button className="btn btn-primary">Top up</button>
          </div>
          <p>Worth ฿{user.coins.toLocaleString()}</p>
          <p>+30 coins from recent challenge</p>
        </section>
      </div>

      <div className="stats-row">
        <section aria-label="Your numbers" className="numbers">
          {[
            [12, 'borrows'],
            [3, 'lends'],
            [11, 'on time'],
          ].map(([n, label]) => (
            <div key={label} className="card number-card">
              <span className="number">{n}</span>
              <span>{label}</span>
            </div>
          ))}
        </section>
        <section className="card chart-card">
          <h2>Coins earned per month</h2>
          <div className="bars">
            {MONTHS.map(([name, coins]) => (
              <div key={name} className="bar-col">
                <span className="strong">{coins}</span>
                <span className={name === latest ? 'bar bar-now' : 'bar'} style={{ height: coins * 1.5 }} />
                <span>{name}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section id="rewards" className="stack-sm">
        <h2 className="h3">Rewards and Recent Activity</h2>
        <div className="grid-rewards">
          {REWARDS.map(({ Icon, title, text }) => (
            <div key={title} className="card reward">
              <span className="reward-icon">
                <Icon />
              </span>
              <div>
                <div className="strong">{title}</div>
                <div className="small">{text}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="card alerts-card">
        <div className="stack-xs">
          <h2 className="h3">Item alerts</h2>
          <p>Get a message when someone lists an item you want.</p>
        </div>
        <form className="search-row" onSubmit={addAlert}>
          <input className="input input-sm" aria-label="Item to watch for" placeholder="Item to watch for" value={draft} onChange={(e) => setDraft(e.target.value)} />
          <button type="submit" className="btn btn-dark btn-sm">
            Add alert
          </button>
        </form>
        {alertError && (
          <p role="alert" className="error appear">
            {alertError}
          </p>
        )}
        {alerts === null ? (
          <p className="small">Loading your alerts…</p>
        ) : alerts.length === 0 ? (
          <p className="small">No alerts yet. Add an item above and we’ll tell you when someone lists it.</p>
        ) : (
          <div className="alert-chips">
            {alerts.map((a) => (
              <span key={a.id} className="alert-chip appear">
                {a.name}
                <button aria-label={`Remove alert for ${a.name}`} onClick={() => removeAlert(a)}>
                  <CloseIcon />
                </button>
              </span>
            ))}
          </div>
        )}
      </section>

      <section className="stack-sm">
        <h2 className="h3">Recent Borrowed History</h2>
        <div className="grid-lend">
          {HISTORY.map((h) => (
            <div key={h.name} className="card history-card">
              <img src={h.img} alt={h.name} />
              <div>
                <div className="strong">{h.name}</div>
                <div className="small">{h.status}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
