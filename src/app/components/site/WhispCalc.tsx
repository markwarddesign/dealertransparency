'use client';

import { useState } from 'react';

/* Illustrative model from the Whisp page concept:
   form fills 1–2% of visits; 20% of visits begin to engage;
   50%+ of those choose Whisp; 30–40% of Whisp taps become leads. */
const fmt = (n: number) => Math.round(n).toLocaleString('en-US');
const range = (lo: number, hi: number) => (fmt(lo) === fmt(hi) ? fmt(lo) : `${fmt(lo)}–${fmt(hi)}`);

export default function WhispCalc() {
  const [raw, setRaw] = useState('10,000');
  const visits = Math.min(Math.max(Number(raw.replace(/[^\d]/g, '')) || 0, 0), 10_000_000);

  const engage = visits * 0.2;
  const taps = engage * 0.5;

  return (
    <div className="calc">
      <div className="calc-in">
        <label className="calc-label" htmlFor="whisp-traffic">
          Monthly website traffic
        </label>
        <input
          id="whisp-traffic"
          className="calc-input"
          inputMode="numeric"
          autoComplete="off"
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          onBlur={() => setRaw(fmt(visits))}
          aria-describedby="whisp-traffic-hint"
        />
        <p id="whisp-traffic-hint" className="calc-hint">
          Visits per month. Type your own number.
        </p>
        <p className="calc-label calc-gap">Form-fill baseline</p>
        <p className="calc-big">{range(visits * 0.01, visits * 0.02)}</p>
        <p className="calc-sub">Form leads at 1–2% of all visits</p>
      </div>

      <div className="calc-out" aria-live="polite">
        <p className="calc-label">Illustrative conversion opportunity</p>
        <ol className="calc-path">
          <li>
            <b>{fmt(engage)}</b>
            <strong>
              20% begin to engage<sup>1</sup>
            </strong>
            <span>Of {fmt(visits)} visitors</span>
          </li>
          <li>
            <b>{fmt(taps)}+</b>
            <strong>50%+ choose Whisp Drive</strong>
            <span>Modeled channel preference</span>
          </li>
          <li className="is-result">
            <b>{range(taps * 0.3, taps * 0.4)}</b>
            <strong>Potential Whisp Drive leads</strong>
            <span>
              30–40% of {fmt(taps)} taps<sup>2</sup>
            </span>
          </li>
        </ol>
        <p className="calc-note">
          Modeled at 50% adoption and 30–40% click-to-lead conversion.<sup>2</sup> Other channels remain available;
          these are not necessarily incremental leads.
        </p>
      </div>
    </div>
  );
}
