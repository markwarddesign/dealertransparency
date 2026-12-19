import type { Metadata } from "next";
import Link from "next/link";
import "../home.css";
import "../pages.css";
import Reveal from "../components/home/Reveal";

export const metadata: Metadata = {
  title:
    "MILES — The offer engine for the dealership floor | Dealer Transparency",
  description:
    "Close faster. Look smarter. Keep more gross. MILES builds clear, printable offers and puts the scoreboard on the wall. Free 3-day trial, no credit card.",
};

const SIGNUP = "https://miles.dealertransparency.com/trial-signup";
const LOGIN = "https://miles.dealertransparency.com/login";
const FEATURES = "https://miles.dealertransparency.com/features";

const modules = [
  {
    title: "Offer Builder",
    lead: "Turn every conversation into a clear, printable deal.",
    body: "Monthly payment, total investment and trade-in credit on one page the customer can hold. Options side by side, so they can see the difference instead of taking your word for it.",
    bullets: [
      "Side-by-side offer comparison",
      "Live payment calculation",
      "Built-in trade-in appraisal",
      "Print it or email it to the customer",
      "Offer templates set per store",
    ],
  },
  {
    title: "Sales Leaderboard",
    lead: "Put the scoreboard on the wall.",
    body: "Live rankings by salesperson, store or group, updated in real time. It isn’t just reporting. It’s culture.",
    bullets: [
      "Real-time rankings",
      "Total gross and conversion tracking",
      "Filter by store, date range or group",
      "Compare against past periods",
    ],
  },
  {
    title: "Reporting & Analytics",
    lead: "Know what moved, at what gross, by whose hands.",
    body: "Daily summaries land in leadership’s inbox, and a top-performers view spans the whole account.",
    bullets: [
      "Daily email summaries for leadership",
      "Account-wide top performers",
      "Import from your existing DMS",
    ],
  },
  {
    title: "Multi-Store Management",
    lead: "One login for every store in your group.",
    body: "Group admins, managers and salespeople each see what they need. Every store keeps its own branding; billing stays in one place.",
    bullets: [
      "Unlimited stores per group",
      "Role-based access",
      "Per-store branding",
      "Centralized billing",
    ],
  },
  {
    title: "Inventory Sync",
    lead: "Offers built on vehicles that are actually on the lot.",
    body: "Inventory syncs automatically, so the offer in front of the customer matches the car on the lot.",
    bullets: [
      "VIN decoding",
      "Stock number and MSRP lookup",
      "Fuel economy and EPA data",
      "Manual override when you need it",
    ],
  },
];

export default function MilesPage() {
  return (
    <>
      <Reveal />

      <section className="ph">
        <div className="wrap ph-grid has-aside">
          <div>
            <p className="ph-name">
              MILES{" "}
              <small>Profit · the offer engine for the dealership floor</small>
            </p>
            <h1 className="ph-title">
              Close faster. Look smarter. <span>Keep more gross.</span>
            </h1>
            <p className="ph-lede">
              MILES is the offer-building and performance platform for
              dealerships that are done guessing. Clear, printable offers at the
              desk and a live scoreboard on the wall, from first hello to final
              signature.
            </p>
            <div className="dash-actions">
              <a href={SIGNUP} className="btn btn-primary btn-lg">
                Start your free 3-day trial
              </a>
              <a href={LOGIN} className="btn btn-dash btn-lg">
                Log in
              </a>
            </div>
            <p className="dash-note">
              No credit card · month-to-month · cancel any time
            </p>
          </div>
          <figure className="hp" data-reveal style={{ margin: 0 }}>
            <div className="hp-head">
              <p className="hp-title">Your offer</p>
              <span className="hp-tag">Example offer sheet</span>
            </div>
            <div className="offer">
              <div className="opt">
                <p className="opt-h">Option A · 60 mo</p>
                <dl>
                  <div>
                    <dt>Monthly payment</dt>
                    <dd className="big">$612</dd>
                  </div>
                  <div>
                    <dt>Total investment</dt>
                    <dd>$36,720</dd>
                  </div>
                  <div>
                    <dt>Trade-in credit</dt>
                    <dd>$9,500</dd>
                  </div>
                </dl>
              </div>
              <div className="opt is-pick">
                <p className="opt-h">Option B · 72 mo</p>
                <dl>
                  <div>
                    <dt>Monthly payment</dt>
                    <dd className="big">$529</dd>
                  </div>
                  <div>
                    <dt>Total investment</dt>
                    <dd>$38,088</dd>
                  </div>
                  <div>
                    <dt>Trade-in credit</dt>
                    <dd>$9,500</dd>
                  </div>
                </dl>
              </div>
            </div>
            <div className="hp-foot">
              <div>
                <strong>30%</strong>
                <span>
                  faster from greeting to printed offer, measured across pilot
                  stores
                </span>
              </div>
              <div>
                <strong>2×</strong>
                <span>more questions answered on the first pencil</span>
              </div>
              <div>
                <strong>1</strong>
                <span>login for the whole floor</span>
              </div>
            </div>
          </figure>
        </div>
      </section>

      <section className="prose-sec is-white">
        <div className="wrap prose-grid">
          <div data-reveal>
            <h2 className="h-section">Customers trust what they can see.</h2>
          </div>
          <div className="prose" data-reveal>
            <p className="lead">
              A number scribbled on a four-square doesn&rsquo;t build
              confidence. A clean offer with the monthly payment, total
              investment and trade-in credit laid out side by side does.
            </p>
            <p>
              MILES puts that offer in the customer&rsquo;s hands in less time,
              and gives your managers a live view of who&rsquo;s winning and
              why. Purpose-built for dealerships, with no bloat and no
              weeks-long onboarding.
            </p>
          </div>
        </div>
      </section>

      <section className="prose-sec is-paper">
        <div className="wrap">
          <div className="sheet-head" data-reveal>
            <h2 className="h-section">
              Everything your floor needs. One login.
            </h2>
          </div>
          <div className="rows">
            {modules.map((m) => (
              <div className="row" key={m.title} data-reveal>
                <h3>{m.title}</h3>
                <div>
                  <p>{m.lead}</p>
                  <p>{m.body}</p>
                  <ul className="ticks">
                    {m.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <p className="src-note" data-reveal>
            More detail on every module at{" "}
            <a href={FEATURES} target="_blank" rel="noopener noreferrer">
              miles.dealertransparency.com
            </a>
            .
          </p>
        </div>
      </section>

      <section className="callout">
        <div className="wrap">
          <p data-reveal>
            Built for dealers, <span>by dealers.</span>
          </p>
        </div>
      </section>

      <section className="statement">
        <div className="wrap" data-reveal>
          <h2 className="h-section">Where MILES fits on the dash.</h2>
          <p>
            MILES is the moment of truth at the desk.{" "}
            <Link href="/whisp">Whisp Drive</Link> captures the shopper,{" "}
            <Link href="/radar">RADAR</Link> keeps it alive through a long
            buying cycle, <Link href="/bos">BOS</Link> shows you what happened
            in it, and MILES makes the deal clear when the customer sits
            down.{" "}
          </p>
        </div>
      </section>

      <section className="report">
        <div className="wrap">
          <div data-reveal>
            <h2 className="report-title">Try MILES on your floor this week.</h2>
            <p className="report-lede">
              Free for 3 days. No credit card. Month-to-month after that, and
              you can cancel any time.
            </p>
            <div className="dash-actions">
              <a href={SIGNUP} className="btn btn-primary btn-lg">
                Start your free 3-day trial
              </a>
              <a href="tel:425-985-8227" className="btn btn-dash btn-lg">
                Call 425-985-8227
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
