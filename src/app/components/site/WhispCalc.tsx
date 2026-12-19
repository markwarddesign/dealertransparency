'use client';

import { useState } from 'react';

/* Illustrative model built on CTA clicks:
   a traditional form converts 5% of the shoppers who reach it (Exatom, Q1 2026);
   Whisp Drive dealerships report 30%+, some as high as 60%. Separate data sets. */
const FORM = 0.05;
const WHISP = 0.3;
const WHISP_HIGH = 0.6;

const fmt = (n: number) => Math.round(n).toLocaleString('en-US');
const parse = (s: string) => Math.min(Math.max(Number(s.replace(/[^\d]/g, '')) || 0, 0), 10_000_000);

export default function WhispCalc() {
  const [raw, setRaw] = useState('1,000');
  const clicks = parse(raw);

  const formLeads = clicks * FORM;
  const whispLeads = clicks * WHISP;

  return (
    <div className="calc">
      <div className="calc-in">
        <label className="calc-label" htmlFor="whisp-clicks">
          Monthly VDP CTA clicks
        </label>
        <input
          id="whisp-clicks"
          className="calc-input"
          inputMode="numeric"
          autoComplete="off"
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          onBlur={() => setRaw(fmt(clicks))}
          aria-describedby="whisp-clicks-hint"
        />
        <p id="whisp-clicks-hint" className="calc-hint">
          Shoppers who click a lead button on a vehicle detail page. Type your own number.
        </p>

        <p className="calc-label calc-gap">With a traditional form</p>
        <p className="calc-big">{fmt(formLeads)} leads</p>
        <p className="calc-sub">
          5% completion<sup>1</sup>
        </p>
      </div>

      <div className="calc-out" aria-live="polite">
        <p className="calc-label">With Whisp Drive</p>
        <ol className="calc-path">
          <li className="is-result">
            <b>{fmt(whispLeads)}+</b>
            <strong>
              Leads at 30%+<sup>3</sup>
            </strong>
            <span>Reported conversion</span>
          </li>
          <li>
            <b>{fmt(clicks * WHISP_HIGH)}</b>
            <strong>
              Leads at 60%<sup>3</sup>
            </strong>
            <span>Some dealerships report this</span>
          </li>
          <li>
            <b>+{fmt(whispLeads - formLeads)}</b>
            <strong>More leads a month</strong>
            <span>Versus {fmt(formLeads)} from forms</span>
          </li>
        </ol>
        <div className="calc-loss">
          <p className="calc-loss-n">{fmt(clicks - formLeads)}</p>
          <p className="calc-loss-l">Shoppers a month who never finish the form.</p>
        </div>
        <p className="calc-note">
          Illustrative, using separate data sets: 5% form completion<sup>1</sup> and reported Whisp Drive
          conversion.<sup>3</sup> Individual results vary.
        </p>
      </div>
    </div>
  );
}
