'use client';

import { useState } from 'react';

/* Illustrative model built on form completions:
   traditional form converts 5% of shoppers who reach it (Exatom, Q1 2026);
   Whisp Drive dealerships report 30%+, some as high as 60%. */
const FORM = 0.05;
const WHISP = 0.3;
const WHISP_HIGH = 0.6;

const fmt = (n: number) => Math.round(n).toLocaleString('en-US');
const money = (n: number) =>
  n.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: n < 10 ? 2 : 0,
    maximumFractionDigits: n < 10 ? 2 : 0,
  });
const parse = (s: string, max: number) => Math.min(Math.max(Number(s.replace(/[^\d]/g, '')) || 0, 0), max);

export default function WhispCalc() {
  const [rawShoppers, setRawShoppers] = useState('2,000');
  const [rawSpend, setRawSpend] = useState('$3,500');
  const shoppers = parse(rawShoppers, 10_000_000);
  const spend = parse(rawSpend, 10_000_000);

  const formLeads = shoppers * FORM;
  const lost = shoppers - formLeads;
  const whispLeads = shoppers * WHISP;
  const more = whispLeads - formLeads;
  const cplForm = formLeads >= 1 ? spend / formLeads : 0;
  const cplWhisp = whispLeads >= 1 ? spend / whispLeads : 0;
  const showCpl = spend > 0 && formLeads >= 1;

  return (
    <div className="calc">
      <div className="calc-in">
        <label className="calc-label" htmlFor="whisp-shoppers">
          Monthly VDP shoppers
        </label>
        <input
          id="whisp-shoppers"
          className="calc-input"
          inputMode="numeric"
          autoComplete="off"
          value={rawShoppers}
          onChange={(e) => setRawShoppers(e.target.value)}
          onBlur={() => setRawShoppers(fmt(shoppers))}
          aria-describedby="whisp-shoppers-hint"
        />
        <p id="whisp-shoppers-hint" className="calc-hint">
          Shoppers who reach a vehicle detail page.
        </p>

        <label className="calc-label calc-gap" htmlFor="whisp-spend">
          Monthly VDP marketing spend
        </label>
        <input
          id="whisp-spend"
          className="calc-input"
          inputMode="numeric"
          autoComplete="off"
          value={rawSpend}
          onChange={(e) => setRawSpend(e.target.value)}
          onBlur={() => setRawSpend(money(spend))}
          aria-describedby="whisp-spend-hint"
        />
        <p id="whisp-spend-hint" className="calc-hint">
          Optional. What you pay to drive shoppers to specific VDPs.
        </p>

        <p className="calc-label calc-gap">With a traditional form</p>
        <p className="calc-big">{fmt(formLeads)} leads</p>
        <p className="calc-sub">
          5% of shoppers complete the form.<sup>1</sup>
        </p>
      </div>

      <div className="calc-out" aria-live="polite">
        <p className="calc-label">With Whisp Drive</p>
        <ol className="calc-path">
          <li>
            <b>{fmt(whispLeads)}+</b>
            <strong>
              Leads at 30%+ conversion<sup>2</sup>
            </strong>
            <span>Up to {fmt(shoppers * WHISP_HIGH)} at 60%</span>
          </li>
          <li>
            <b>+{fmt(more)}</b>
            <strong>More leads a month</strong>
            <span>Versus {fmt(formLeads)} from forms</span>
          </li>
          <li className="is-result">
            {showCpl ? (
              <>
                <b>{money(cplWhisp)}</b>
                <strong>Cost per lead</strong>
                <span>Down from {money(cplForm)} with forms</span>
              </>
            ) : (
              <>
                <b>6&times;</b>
                <strong>The conversion potential</strong>
                <span>Same shoppers. Same spend.</span>
              </>
            )}
          </li>
        </ol>
        <div className="calc-loss">
          <p className="calc-loss-n">{fmt(lost)}</p>
          <p className="calc-loss-l">
            VDP shoppers a month never become a lead.
          </p>
        </div>
        <p className="calc-note">
          Illustrative. Modeled at 5% form completion<sup>1</sup> and 30% Whisp Drive conversion,<sup>2</sup> using
          separate data sets. Individual results vary.
        </p>
      </div>
    </div>
  );
}
