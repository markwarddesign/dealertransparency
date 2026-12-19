import Link from "next/link";
import "../home.css";
import "../pages.css";
import Reveal from "../components/home/Reveal";
import LeakChart from "../components/home/LeakChart";

const MAIL = "mailto:ward.matt@me.com?subject=RADAR%20for%20our%20dealership";

const steps = [
  {
    title: "The problem no one sees",
    body: "Most customers don’t go silent because they already bought. They go silent because follow-up ends too early. Without a process change, most leads land in cold or lost status within 14 to 30 days, and the CRM closes them long before many of those customers are out of the market.",
    bullets: [
      "Follow-up typically stops after a few days of no response",
      "CRM automation moves leads to cold or lost at preset inactivity thresholds",
      "AI workflows end early because they’re built around the first appointment ask",
      "Customers buy on their own timeline, not the dealership’s",
      "The cold and lost pool grows larger every month",
    ],
  },
  {
    title: "Why traditional follow-up fails",
    body: "Salespeople, AI tools and CRM workflows handle the short term well. None of them were designed for the long, slow, unpredictable buying cycle customers follow today. Silence gets read as disinterest, and the lead gets closed too early.",
    bullets: [
      "Salespeople naturally prioritize today’s buyers",
      "AI tools focus on early engagement and quick appointment asks",
      "Customers pause, research, and return weeks or months later",
      "Each month, more good customers get swept into cold or lost status",
    ],
    close:
      "Traditional follow-up isn’t built for long-term patience or timing.",
  },
  {
    title: "Where RADAR takes over",
    body: "RADAR starts where salespeople stop, where AI finishes, and where the CRM is about to close the opportunity. It covers the long-term gap no other system in the store covers.",
    bullets: [
      "Keeps a friendly, low-pressure dialogue going over time",
      "Stays with customers until their timing lines up",
      "Reaches customers before CRM automation closes them out",
      "Turns a growing cold and lost pool into a growing pipeline",
    ],
  },
  {
    title: "How it works behind the scenes",
    body: "RADAR is rules-based follow-up that runs inside your CRM. It watches for the moment traditional follow-up disappears and sends simple, human-sounding check-ins instead of appointment pressure.",
    bullets: [
      "Watches timing and inactivity inside the CRM",
      "Steps in before auto-close rules trigger",
      "Sends natural check-ins, not appointment pressure",
      "Grows every month as more long-term customers build up",
    ],
    close: "The longer RADAR runs, the more it’s working.",
  },
  {
    title: "The outcome",
    body: "RADAR re-engages customers who still meant to buy but were pushed into cold or lost status long before their buying cycle ended.",
    bullets: [
      "Reopens conversations with long-cycle buyers",
      "Revives opportunities the CRM buried too early",
      "Builds a growing reservoir of warm customers over time",
    ],
    close: "Revenue that would never have happened.",
  },
];

export default function RadarPage() {
  return (
    <>
      <Reveal />

      <section className="ph">
        <div className="wrap ph-grid has-aside">
          <div>
            <p className="ph-name">
              RADAR <small>Nurture · Retention &amp; Advertising Drip</small>
            </p>
            <h1 className="ph-title">
              Silence means not yet. <span>Not no.</span>
            </h1>
            <p className="ph-lede">
              RADAR keeps working the customers who go quiet, inside the CRM you
              already run, long after salespeople, AI tools and CRM rules have
              stopped. It turns the cold and lost pool that grows every month
              into revenue.
            </p>
            <div className="dash-actions">
              <a href={MAIL} className="btn btn-primary btn-lg">
                Talk to us about RADAR
              </a>
              <a href="#how" className="btn btn-dash btn-lg">
                How it works
              </a>
            </div>
          </div>
          <figure className="hp" data-reveal style={{ margin: 0 }}>
            <div className="hp-head">
              <p className="hp-title">One quiet lead</p>
              <span className="hp-tag">Example</span>
            </div>
            <ol className="tl">
              <li>
                <time>Day 1</time>
                <p>Shopper asks about a vehicle, then goes quiet</p>
              </li>
              <li className="is-stop">
                <time>Day 4</time>
                <p>Salesperson moves on to today&rsquo;s buyers</p>
              </li>
              <li className="is-stop">
                <time>Day 30</time>
                <p>CRM rules mark the lead cold / lost</p>
              </li>
              <li className="is-radar">
                <time>Day 31+</time>
                <p>RADAR keeps a friendly, low-pressure check-in going</p>
              </li>
              <li className="is-win">
                <time>Month 4</time>
                <p>&ldquo;We&rsquo;re ready to look this weekend.&rdquo;</p>
              </li>
            </ol>
            <div className="hp-foot">
              <div>
                <strong>70%+</strong>
                <span>internet-lead contact rate</span>
              </div>
              <div>
                <strong>$3M</strong>
                <span>estimated annual revenue per dealer group</span>
              </div>
            </div>
          </figure>
        </div>
      </section>

      <section className="leak">
        <div className="wrap">
          <div className="sheet-head" data-reveal>
            <h2 className="h-section">The silent profit leak.</h2>
            <p className="section-lede">
              Today&rsquo;s buying cycle runs for months. Every tool in your
              store was built for the first few days of it. Here&rsquo;s where
              each one stops, and where RADAR keeps going.
            </p>
          </div>
          <LeakChart />
        </div>
      </section>

      <section id="how" className="prose-sec is-white">
        <div className="wrap">
          <div className="sheet-head" data-reveal>
            <h2 className="h-section">And how to stop it.</h2>
          </div>
          <div className="rows">
            {steps.map((s) => (
              <div className="row" key={s.title} data-reveal>
                <h3>{s.title}</h3>
                <div>
                  <p>{s.body}</p>
                  <ul className="ticks">
                    {s.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  {s.close && <p className="row-close">{s.close}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="callout">
        <div className="wrap">
          <p data-reveal>
            RADAR doesn&rsquo;t push. <span>It stays present.</span>
          </p>
        </div>
      </section>

      <section className="statement">
        <div className="wrap" data-reveal>
          <h2 className="h-section">Works with what you have.</h2>
          <p>
            RADAR doesn&rsquo;t replace your salespeople, your AI tools or your
            CRM. It runs inside the CRM and picks up the customers they&rsquo;ve
            stopped working. Pair it with <Link href="/whisp">Whisp Drive</Link> to
            capture more SRP and VDP shoppers, and with{" "}
            <Link href="/bos">BOS</Link> to understand what happened in
            them.{" "}
          </p>
        </div>
      </section>

      <section className="report">
        <div className="wrap">
          <div data-reveal>
            <h2 className="report-title">
              Tired of converting a painfully low share of your leads?
            </h2>
            <p className="report-lede">
              Let&rsquo;s talk about what&rsquo;s sitting in your cold and lost
              pool.
            </p>
            <div className="dash-actions">
              <a href={MAIL} className="btn btn-primary btn-lg">
                Talk to us about RADAR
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
