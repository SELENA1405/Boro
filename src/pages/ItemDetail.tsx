import { useState } from 'react';
import { useParams } from 'react-router';
import { Link } from '../components/Link';
import { BackIcon, StarIcon } from '../components/Icons';
import { useAuth } from '../auth';
import { findItem } from '../data';
import NotFound from './NotFound';

export default function ItemDetail() {
  const { id } = useParams();
  const item = findItem(id);
  const { user } = useAuth();
  const [days, setDays] = useState(3);
  const [accepted, setAccepted] = useState(false);
  const [warn, setWarn] = useState(false);
  const [done, setDone] = useState<'borrow' | 'buy' | null>(null);

  if (!item) return <NotFound />;

  const rent = days * item.price;
  const total = rent + item.value;

  const submit = (kind: 'borrow' | 'buy') => {
    if (kind === 'borrow' && !accepted) {
      setWarn(true);
      return;
    }
    setWarn(false);
    setDone(kind);
  };

  return (
    <main className="container page page-tight">
      <Link to="/browse" className="back-link">
        <BackIcon />
        All items
      </Link>
      <div className="split">
        <div className="split-col wide">
          <img src={item.image} alt={item.name} className="detail-img" style={{ viewTransitionName: `item-${item.id}` }} />
          <div className="card lender-card">
            <div className="lender-info">
              <span className="avatar avatar-lg">{item.lender[0]}</span>
              <div>
                <div className="strong">Lent by {item.lender}</div>
                <div className="small">Student ID checked</div>
              </div>
            </div>
            <div className="rating">
              <span className="star">
                <StarIcon />
              </span>
              {item.rating} as lender
            </div>
          </div>
        </div>

        <div className="split-col">
          <div className="item-title">
            <h1 className="h1">{item.name}</h1>
            <span className="tag tag-lg">{item.category}</span>
          </div>
          <p className="lead">{item.description}</p>

          <dl className="card facts">
            <div>
              <dt>Borrow</dt>
              <dd className="accent-text">{item.price} coins per day</dd>
            </div>
            <div>
              <dt>Deposit</dt>
              <dd>{item.value} coins</dd>
            </div>
            {item.forSale && (
              <div>
                <dt>Buy it</dt>
                <dd>{item.value} coins</dd>
              </div>
            )}
          </dl>

          <section className="card rules">
            <h2>Rules for this item</h2>
            <span className="care">{item.care}</span>
            <ul>
              {item.rules?.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </section>

          {!user ? (
            <div className="login-prompt appear">
              <p className="strong">Log in to borrow this item</p>
              <p className="small">You need a BoRo account so the lender knows who you are.</p>
              <div className="btn-row">
                <Link to={`/login?next=${encodeURIComponent(`/items/${item.id}`)}`} className="btn btn-primary grow-2">
                  Log in to borrow
                </Link>
                <Link to={`/signup?next=${encodeURIComponent(`/items/${item.id}`)}`} className="btn btn-outline grow-1">
                  Sign up
                </Link>
              </div>
            </div>
          ) : done ? (
            <div role="status" className="status-box appear">
              <div className="status-title">{done === 'buy' ? 'Buy request sent' : `Request sent to ${item.lender}`}</div>
              <div>
                {done === 'buy'
                  ? `BoRo holds ${item.value} coins until you have the item.`
                  : `BoRo holds ${total} coins. If ${item.lender} declines, you get them all back.`}
              </div>
              <button className="btn btn-light btn-sm" onClick={() => setDone(null)}>
                Cancel
              </button>
            </div>
          ) : (
            <div className="request">
              <div className="request-row">
                <div className="stepper">
                  <span className="strong">Days</span>
                  <button className="step-btn" aria-label="One day less" onClick={() => setDays((d) => Math.max(1, d - 1))}>
                    −
                  </button>
                  <span aria-live="polite" className="step-val">
                    {days}
                  </span>
                  <button className="step-btn" aria-label="One day more" onClick={() => setDays((d) => Math.min(30, d + 1))}>
                    +
                  </button>
                </div>
                <div className="total">
                  <div className="small">
                    {rent} to borrow, {item.value} deposit
                  </div>
                  <div className="total-num">{total} coins held</div>
                </div>
              </div>
              <label className="check">
                <input
                  type="checkbox"
                  checked={accepted}
                  onChange={() => {
                    setAccepted((a) => !a);
                    setWarn(false);
                  }}
                />
                I accept these rules
              </label>
              {warn && (
                <p role="alert" className="error appear">
                  Tick the box to accept the rules first.
                </p>
              )}
              <div className="btn-row">
                <button className="btn btn-primary grow-2" onClick={() => submit('borrow')}>
                  Request to borrow
                </button>
                {item.forSale && (
                  <button className="btn btn-outline grow-1" onClick={() => submit('buy')}>
                    Buy
                  </button>
                )}
              </div>
              <p className="small">BoRo holds your coins. The deposit comes back after a good return.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
