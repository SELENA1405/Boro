import { useState, type FormEvent } from 'react';
import { Link } from '../components/Link';
import { LockIcon, PlusIcon } from '../components/Icons';
import { asset } from '../config';

type Answer = 'yes' | 'no' | null;
const FREE_SLOTS = 3;

export default function Lend() {
  const [answer, setAnswer] = useState<Answer>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [added, setAdded] = useState<{ name: string; price: string } | null>(null);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [value, setValue] = useState('');
  const [rules, setRules] = useState('');
  const [error, setError] = useState('');

  const used = added ? 3 : 2;

  const reqTitle = answer === 'yes' ? 'You accepted Beam’s request' : answer === 'no' ? 'You declined Beam’s request' : 'Beam wants to borrow your book';
  const reqText =
    answer === 'yes' ? 'Agree where to meet, then save photos at handover.' : answer === 'no' ? 'Beam gets all coins back.' : '3 days, 4.6 as borrower, student ID checked';
  const bookStatus = answer === 'yes' ? 'Waiting for handover' : answer === 'no' ? 'Ready to lend' : '1 new request';

  const save = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !(+price > 0) || !(+value > 0)) return setError('Fill in the name, the price and the value.');
    if (+value >= 500) return setError('Items must be worth less than ฿500.');
    setAdded({ name: name.trim(), price });
    setFormOpen(false);
    setError('');
  };

  const onField = (set: (v: string) => void) => (e: { target: { value: string } }) => {
    set(e.target.value);
    setError('');
  };

  return (
    <main className="container page page-loose">
      <h1 className="h1">Lend</h1>

      <section aria-label="Request" className="card request-card">
        <div className="request-info">
          <span className="avatar avatar-xl">B</span>
          <div className="stack-xs">
            <h2>{reqTitle}</h2>
            <span aria-live="polite">{reqText}</span>
          </div>
        </div>
        {answer ? (
          <button className="link-btn" onClick={() => setAnswer(null)}>
            Undo
          </button>
        ) : (
          <div className="btn-row">
            <button className="btn btn-outline" onClick={() => setAnswer('no')}>
              Decline
            </button>
            <button className="btn btn-primary" onClick={() => setAnswer('yes')}>
              Accept
            </button>
          </div>
        )}
      </section>

      <section className="stack">
        <div className="section-head baseline">
          <h2 className="h3">Your items</h2>
          <span className="strong">
            {used} of {FREE_SLOTS} free slots used
          </span>
        </div>
        <div aria-hidden="true" className="slots">
          {Array.from({ length: FREE_SLOTS }, (_, i) => (
            <span key={i} className={i < used ? 'slot on' : 'slot'} />
          ))}
        </div>
        <div className="grid-lend">
          <article className="card lend-card">
            <img src={asset('images/statistics-book.jpg')} alt="Open book" />
            <div className="lend-body">
              <h3>Statistics book</h3>
              <span className="accent-text strong">{bookStatus}</span>
            </div>
          </article>
          <article className="card lend-card">
            <img src={asset('images/umbrella.jpg')} alt="Rainbow umbrella" />
            <div className="lend-body">
              <h3>Umbrella</h3>
              <span className="accent-text strong">Lent out until 17:00</span>
              <Link to="/lend/return" className="text-link">
                Check the return
              </Link>
            </div>
          </article>
          {added && (
            <article className="card lend-card">
              <div className="no-photo">No photo yet</div>
              <div className="lend-body">
                <h3>{added.name}</h3>
                <span className="accent-text strong">{added.price} coins per day</span>
              </div>
            </article>
          )}
          {!added && (
            <button className="add-tile" aria-expanded={formOpen} onClick={() => setFormOpen(true)}>
              <PlusIcon />
              <span className="tile-title">Add item</span>
              <span>Under ฿500</span>
            </button>
          )}
          <div className="locked-tile">
            <LockIcon />
            <span className="tile-title">More slots</span>
            <span>Up to 20 with Premium</span>
          </div>
        </div>
      </section>

      {formOpen && (
        <form className="card add-form appear" onSubmit={save}>
          <h2>Add item</h2>
          <div className="form-grid">
            <label className="field">
              Item name
              <input className="input input-sm" value={name} onChange={onField(setName)} />
            </label>
            <label className="field">
              Coins per day
              <input className="input input-sm" type="number" min={1} value={price} onChange={onField(setPrice)} />
            </label>
            <label className="field">
              Item value in baht
              <input className="input input-sm" type="number" min={1} value={value} onChange={onField(setValue)} />
            </label>
          </div>
          <label className="field">
            Rules for this item
            <textarea className="input input-sm" rows={3} placeholder="How should the borrower use it?" value={rules} onChange={(e) => setRules(e.target.value)} />
          </label>
          {error && (
            <p role="alert" className="error appear">
              {error}
            </p>
          )}
          <div className="btn-row">
            <button type="submit" className="btn btn-primary">
              List item
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                setFormOpen(false);
                setError('');
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </main>
  );
}
