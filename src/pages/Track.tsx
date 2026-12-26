import { useState } from 'react';
import { asset } from '../config';

type StepState = 'done' | 'now' | 'next';
interface Step {
  name: string;
  time: string;
  state: StepState;
}

export default function Track() {
  const [returning, setReturning] = useState(false);

  const steps: Step[] = [
    { name: 'Requested', time: 'Mon 09:10', state: 'done' },
    { name: 'Accepted', time: 'Mon 09:25', state: 'done' },
    { name: 'Handed over, photos saved', time: 'Mon 12:00', state: 'done' },
    returning ? { name: 'Return started', time: 'Today', state: 'done' } : { name: 'Due back today', time: '17:00', state: 'now' },
    returning ? { name: 'Waiting for Nan to confirm', time: '', state: 'now' } : { name: 'Return confirmed', time: '', state: 'next' },
  ];

  return (
    <main className="container page">
      <h1 className="h1">Track</h1>
      <div className="split">
        <div className="split-col">
          <section className="card track-item">
            <img src={asset('images/calculator.jpg')} alt="Scientific calculator" />
            <div>
              <h2>Scientific Calculator</h2>
              <span>You are borrowing from Nan</span>
            </div>
          </section>
          <section aria-label="Status" className="card timeline-card">
            <ol className="timeline">
              {steps.map((s, i) => (
                <li key={s.name} className={`tl-step tl-${s.state}${i === steps.length - 1 ? ' tl-last' : ''}`}>
                  <div className="tl-marker">
                    <span className="tl-dot" />
                    <span className="tl-line" />
                  </div>
                  <div className="tl-body">
                    <span className="tl-name">{s.name}</span>
                    <span>{s.time}</span>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <div className="split-col">
          <section className="card map-card">
            <svg role="img" aria-label="Map with the meeting point at the library entrance between two homes" viewBox="0 0 580 300">
              <rect width="580" height="300" fill="#fff" />
              <g fill="#CDEBC7">
                <rect x="0" y="0" width="128" height="86" />
                <rect x="152" y="0" width="196" height="86" />
                <rect x="372" y="0" width="208" height="86" />
                <rect x="0" y="110" width="128" height="96" />
                <rect x="152" y="110" width="196" height="96" />
                <rect x="372" y="110" width="208" height="96" />
                <rect x="0" y="230" width="128" height="70" />
                <rect x="152" y="230" width="196" height="70" />
                <rect x="372" y="230" width="208" height="70" />
              </g>
              <path d="M64 218H360V98H510" fill="none" stroke="#022F36" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
              <g fill="#fff" stroke="#022F36" strokeWidth="3.5" strokeLinejoin="round">
                <path d="M44 236v-22l20-17 20 17v22z" />
                <path d="M490 116V94l20-17 20 17v22z" />
              </g>
              <path d="M360 172c-20-24-30-36-30-52a30 30 0 0 1 60 0c0 16-10 28-30 52z" fill="#E55813" />
              <circle cx="360" cy="119" r="11" fill="#fff" />
            </svg>
            <div className="map-text">
              <h2>Meet at the library entrance</h2>
              <p>Can’t meet? Book a rider in Grab or LINE MAN.</p>
            </div>
          </section>
          {returning ? (
            <div role="status" className="status-box appear">
              <div className="status-title">Return started</div>
              <div>Hand the calculator to Nan and take a photo. Your deposit comes back once Nan confirms the return.</div>
              <button className="btn btn-light btn-sm" onClick={() => setReturning(false)}>
                Cancel return
              </button>
            </div>
          ) : (
            <button className="btn btn-primary btn-lg" onClick={() => setReturning(true)}>
              Start return
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
