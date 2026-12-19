'use client';

import { useEffect, useState } from 'react';

/* Example readings only. Illustrative, not a real dealership. */
const RING_SWEEP = 0.75; // 270° arc
const R = 88;
const C = 2 * Math.PI * R;
const ARC = C * RING_SWEEP;

const rings = [
  { id: 'crm', value: 1000, fill: 1, label: 'Leads logged', source: 'What your CRM shows', tone: 'dim' },
  { id: 'bos', value: 312, fill: 0.312, label: 'Still have live potential', source: 'What we show you', tone: 'teal' },
] as const;

const lights = [
  { id: 'signal', count: 47, label: 'Missed buying signals' },
  { id: 'cold', count: 126, label: 'Conversations went cold' },
  { id: 'reply', count: 18, label: 'Unanswered questions' },
  { id: 'coach', count: 6, label: 'Reps with coaching due' },
] as const;

const gears = ['A', 'D', 'M'] as const;
const gearWords = { A: 'Assess', D: 'Develop', M: 'Measure' } as const;

const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

function ticks() {
  const out: React.ReactNode[] = [];
  const n = 54;
  for (let i = 0; i <= n; i++) {
    const a = ((-135 + (270 * i) / n - 90) * Math.PI) / 180;
    const major = i % 9 === 0;
    const r0 = major ? 96 : 98;
    const r1 = 102;
    const p = (r: number) => [
      Math.round((100 + r * Math.cos(a)) * 100) / 100,
      Math.round((100 + r * Math.sin(a)) * 100) / 100,
    ];
    const [x0, y0] = p(r0);
    const [x1, y1] = p(r1);
    out.push(<line key={i} x1={x0} y1={y0} x2={x1} y2={y1} className={major ? 'cl-tk cl-tk-major' : 'cl-tk'} />);
  }
  return out;
}

function Icon({ id }: { id: string }) {
  switch (id) {
    case 'signal':
      return (
        <>
          <path d="M5 6h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-8l-5 4v-4H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
          <path d="M12 9v3.5" />
          <circle cx="12" cy="14.6" r="0.6" />
        </>
      );
    case 'cold':
      return <path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5" />;
    case 'reply':
      return (
        <>
          <path d="M5 6h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-1v4l-5-4H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
          <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" />
        </>
      );
    default:
      return (
        <path d="M14.5 4a4.5 4.5 0 0 0-4.3 5.8L4 16a2 2 0 0 0 2.8 2.8l6.2-6.2A4.5 4.5 0 0 0 19 8.2l-2.6 2.6-2.6-.6-.6-2.6L15.8 5a4.5 4.5 0 0 0-1.3-1z" />
      );
  }
}

function useCount(target: number, run: boolean, ms = 1400) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      setV(target * (1 - Math.pow(1 - k, 4)));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, run, ms]);
  return v;
}

function Readout({ value, run, instant }: { value: number; run: boolean; instant: boolean }) {
  const v = useCount(value, run && !instant);
  return <>{fmt(instant ? value : v)}</>;
}

export default function Cluster() {
  // off → on (ignition: rings draw, numbers count up, every light on) → settled
  const [phase, setPhase] = useState<'off' | 'on' | 'settled'>('off');
  const [instant, setInstant] = useState(false);
  const [gear, setGear] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const t = setTimeout(() => {
        setInstant(true);
        setPhase('settled');
      }, 0);
      return () => clearTimeout(t);
    }
    const timers = [
      setTimeout(() => setPhase('on'), 200),
      setTimeout(() => setGear(1), 700),
      setTimeout(() => setGear(2), 1050),
      setTimeout(() => setPhase('settled'), 1500),
      setTimeout(() => setGear(0), 1600),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const live = phase !== 'off';
  const g = gears[gear];

  return (
    <figure className={`cluster is-${phase}`}>
      <div
        className="cl-panel"
        role="img"
        aria-label="Example reading: your CRM shows 1,000 leads logged. We show 312 that still have live potential, 47 missed buying signals, 126 conversations that went cold, 18 unanswered questions and 6 reps with coaching due."
      >
        {rings.map((r) => (
          <div key={r.id} className={`cl-ring cl-ring-${r.tone}`}>
            <svg viewBox="0 0 200 200" aria-hidden="true">
              <g className="cl-ticks">{ticks()}</g>
              <circle
                cx="100"
                cy="100"
                r={R}
                className="cl-track"
                strokeDasharray={`${ARC.toFixed(2)} ${C.toFixed(2)}`}
                transform="rotate(135 100 100)"
              />
              <circle
                cx="100"
                cy="100"
                r={R}
                className="cl-arc"
                strokeDasharray={`${ARC.toFixed(2)} ${C.toFixed(2)}`}
                strokeDashoffset={(live ? ARC * (1 - r.fill) : ARC).toFixed(2)}
                transform="rotate(135 100 100)"
              />
            </svg>
            <div className="cl-read" aria-hidden="true">
              <span className="cl-read-num">
                <Readout value={r.value} run={live} instant={instant} />
              </span>
              <span className="cl-read-label">{r.label}</span>
              <span className="cl-read-src">{r.source}</span>
            </div>
          </div>
        ))}

        <div className="cl-center" aria-hidden="true">
          <div className="cl-gears">
            {gears.map((k, i) => (
              <span key={k} className={live && i === gear ? 'is-on' : ''}>
                {k}
              </span>
            ))}
          </div>
          <span className="cl-gear-word">{gearWords[g]}</span>
        </div>

        <ul className="cl-lights" aria-hidden="true">
          {lights.map((l) => (
            <li key={l.id} className={live ? 'is-on' : ''}>
              <svg viewBox="0 0 24 24" className="cl-icon">
                <Icon id={l.id} />
              </svg>
              <span className="cl-light-count">
                <Readout value={l.count} run={live} instant={instant} />
              </span>
              <span className="cl-light-label">{l.label}</span>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="cluster-cap">
        Example reading, for illustration. Your Dealer Health Report reads your store.
      </figcaption>
    </figure>
  );
}
