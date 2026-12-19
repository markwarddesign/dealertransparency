'use client';

import type React from 'react';
import { useState } from 'react';

/* Illustrative model built on CTA clicks:
   a traditional form converts 5% of the shoppers who reach it (Exatom, Q1 2026),
   adjustable to the dealer's own rate;
   Whisp Drive dealerships report 30%+, some as high as 60%. Separate data sets. */
const FORM_DEFAULT = 5;
const WHISP = 0.3;
const WHISP_HIGH = 0.6;

const MIN_CLICKS = 100;
const MAX_CLICKS = 10_000;
const STEPS = 1000;

const fmt = (n: number) => Math.round(n).toLocaleString('en-US');
const pct = (n: number) => `${Number(n.toFixed(1))}%`;

/* Curved click scale: fine steps at the low end, bigger steps at the top. */
const niceClicks = (v: number) => {
  const step = v < 1000 ? 10 : v < 5000 ? 50 : 100;
  return Math.round(v / step) * step;
};
const posToClicks = (p: number) => niceClicks(MIN_CLICKS * Math.pow(MAX_CLICKS / MIN_CLICKS, p / STEPS));
const clicksToPos = (c: number) => {
  const v = Math.min(Math.max(c, MIN_CLICKS), MAX_CLICKS);
  return Math.round((Math.log(v / MIN_CLICKS) / Math.log(MAX_CLICKS / MIN_CLICKS)) * STEPS);
};

export default function WhispCalc() {
  const [clicks, setClicks] = useState(1000);
  const [draft, setDraft] = useState<string | null>(null);
  const [rate, setRate] = useState(FORM_DEFAULT);

  const formLeads = clicks * (rate / 100);
  const whispLeads = clicks * WHISP;
  const clickPos = clicksToPos(clicks);

  const commitDraft = () => {
    if (draft === null) return;
    const n = Number(draft.replace(/[^\d]/g, ''));
    if (Number.isFinite(n) && n > 0) setClicks(Math.min(n, 10_000_000));
    setDraft(null);
  };

  return (
    <div className="calc">
      <div className="calc-in">
        <div className="calc-row">
          <label className="calc-label" htmlFor="whisp-clicks-n">
            Monthly VDP CTA clicks
          </label>
          <input
            id="whisp-clicks-n"
            className="calc-val"
            inputMode="numeric"
            autoComplete="off"
            aria-label="Monthly VDP CTA clicks, exact number"
            value={draft ?? fmt(clicks)}
            onFocus={(e) => {
              setDraft(fmt(clicks));
              e.currentTarget.select();
            }}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commitDraft}
            onKeyDown={(e) => {
              if (e.key === 'Enter') e.currentTarget.blur();
            }}
          />
        </div>
        <input
          type="range"
          className="calc-range"
          min={0}
          max={STEPS}
          step={1}
          value={clickPos}
          onChange={(e) => setClicks(posToClicks(Number(e.target.value)))}
          aria-label="Monthly VDP CTA clicks"
          aria-valuetext={`${fmt(clicks)} clicks a month`}
          aria-describedby="whisp-clicks-hint"
          style={{ '--p': `${(clickPos / STEPS) * 100}%` } as React.CSSProperties}
        />
        <div className="calc-scale" aria-hidden="true">
          <span>100</span>
          <span>1,000</span>
          <span>10,000</span>
        </div>
        <p id="whisp-clicks-hint" className="calc-hint">
          Shoppers who click a lead button on a vehicle detail page. Drag, or tap the number to type it.
        </p>

        <div className="calc-row calc-gap">
          <label className="calc-label" htmlFor="whisp-rate">
            Your form completion rate
          </label>
          <output className="calc-val" htmlFor="whisp-rate">
            {pct(rate)}
          </output>
        </div>
        <div className="calc-range-wrap">
          <input
            id="whisp-rate"
            type="range"
            className="calc-range"
            min={0}
            max={30}
            step={0.5}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            aria-valuetext={`${pct(rate)} of shoppers complete the form`}
            aria-describedby="whisp-rate-hint"
            style={{ '--p': `${(rate / 30) * 100}%` } as React.CSSProperties}
          />
          <span className="calc-mark" style={{ left: `calc(14px + (100% - 28px) * ${FORM_DEFAULT / 30})` }} aria-hidden="true">
            5% avg
          </span>
        </div>
        <div className="calc-scale" aria-hidden="true">
          <span>0%</span>
          <span>15%</span>
          <span>30%</span>
        </div>
        <p id="whisp-rate-hint" className="calc-hint">
          Research average is 5%.<sup>1</sup> Slide to yours if you know it.
        </p>

        <div className="calc-live" aria-live="polite" aria-atomic="true">
          <div>
            <b>{fmt(formLeads)}</b>
            <span>Your form</span>
          </div>
          <div className="calc-live-w">
            <b>{fmt(whispLeads)}+</b>
            <span>Whisp Drive</span>
          </div>
          <div>
            <b>+{fmt(Math.max(0, whispLeads - formLeads))}</b>
            <span>More leads</span>
          </div>
        </div>

        <div className="calc-formres">
        <p className="calc-label calc-gap">With your form</p>
        <p className="calc-big">{fmt(formLeads)} leads</p>
        <p className="calc-sub">At {pct(rate)} completion</p>
        </div>
      </div>

      <div className="calc-out">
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
            <b>+{fmt(Math.max(0, whispLeads - formLeads))}</b>
            <strong>More leads a month</strong>
            <span>Versus {fmt(formLeads)} from forms</span>
          </li>
        </ol>
        <div className="calc-loss">
          <p className="calc-loss-n">{fmt(clicks - formLeads)}</p>
          <p className="calc-loss-l">Shoppers a month who never finish the form.</p>
        </div>
        <p className="calc-note">
          Illustrative, using separate data sets: your form completion rate (5% research average<sup>1</sup>) and
          reported Whisp Drive conversion.<sup>3</sup> Individual results vary.
        </p>
      </div>
    </div>
  );
}
