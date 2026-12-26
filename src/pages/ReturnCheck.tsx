import { useState } from 'react';
import { Link } from '../components/Link';
import { BackIcon, StarIcon } from '../components/Icons';
import { asset } from '../config';

type Condition = 'same' | 'damaged' | 'missing';

const RESULT: Record<Condition, { title: string; text: string; button: string; done: string }> = {
  same: { title: 'Deposit goes back to Beam', text: 'You get paid 5 coins for 1 day.', button: 'Confirm return', done: 'Return confirmed' },
  damaged: {
    title: 'Deposit stays on hold',
    text: 'Beam pays for the damage from the deposit. You both agree the amount in chat.',
    button: 'Report damage',
    done: 'Damage reported',
  },
  missing: {
    title: 'Deposit stays on hold',
    text: 'It stays on hold until the umbrella is back or you settle it with Beam.',
    button: 'Report not returned',
    done: 'Report sent',
  },
};

const OPTIONS: [Condition, string][] = [
  ['same', 'Same as before'],
  ['damaged', 'Damaged'],
  ['missing', 'Not returned'],
];

export default function ReturnCheck() {
  const [condition, setCondition] = useState<Condition>('same');
  const [stars, setStars] = useState(4);
  const [done, setDone] = useState(false);
  const r = RESULT[condition];

  return (
    <main className="container page page-tight">
      <Link to="/lend" className="back-link">
        <BackIcon />
        Your items
      </Link>
      <div className="stack-sm">
        <h1 className="h1">Return check</h1>
        <p className="lead-lg">Umbrella, borrowed by Beam. Compare the photos, then choose what you see.</p>
      </div>
      <div className="split">
        <div className="split-col wide photo-pair">
          <figure className="card photo">
            <img src={asset('images/umbrella-handover.jpg')} alt="Umbrella at handover" />
            <figcaption>At handover</figcaption>
          </figure>
          <figure className="card photo">
            <img src={asset('images/umbrella-return.jpg')} alt="Umbrella at return" />
            <figcaption>At return</figcaption>
          </figure>
        </div>

        <div className="split-col narrow">
          {done ? (
            <div role="status" className="status-box appear">
              <div className="status-title lg">{r.done}</div>
              <div>{r.text}</div>
              <Link to="/lend" className="btn btn-light btn-sm">
                Back to your items
              </Link>
            </div>
          ) : (
            <>
              <fieldset className="radio-group">
                <legend>Condition</legend>
                {OPTIONS.map(([id, label]) => (
                  <label key={id} className={`radio-card${condition === id ? ' on' : ''}`}>
                    <input type="radio" name="condition" checked={condition === id} onChange={() => setCondition(id)} />
                    {label}
                  </label>
                ))}
              </fieldset>
              <div aria-live="polite" className="result-box">
                <strong>{r.title}</strong>
                <span>{r.text}</span>
              </div>
              <div className="rate-row">
                <span className="strong">Rate Beam</span>
                <div className="stars">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button key={n} className="star-btn" aria-label={`${n} ${n === 1 ? 'star' : 'stars'}`} aria-pressed={stars === n} onClick={() => setStars(n)}>
                      <StarIcon size={32} filled={n <= stars} />
                    </button>
                  ))}
                </div>
              </div>
              <button className="btn btn-primary btn-lg" onClick={() => setDone(true)}>
                {r.button}
              </button>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
