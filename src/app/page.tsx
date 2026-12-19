import Link from 'next/link';
import './home.css';
import './pages.css';
import LeakChart from './components/home/LeakChart';
import Cluster from './components/home/Cluster';
import Reveal from './components/home/Reveal';

const MAIL_STRATEGY =
  'mailto:ward.matt@me.com?subject=' +
  encodeURIComponent("Let's talk strategy") +
  '&body=' +
  encodeURIComponent('Dealership or dealer group:\nYour name and position:\nPhone:\nWhere we think the biggest opportunity is:\n');
const MAIL_REPORT =
  'mailto:ward.matt@me.com?subject=Dealer%20Health%20Report%20request&body=Name%3A%0ADealership%20or%20dealer%20group%3A%0APosition%3A%0APhone%3A%0ACRM%20platform%3A%0ANumber%20of%20dealerships%3A%0A';

const crossCheck = [
  ['How many leads did we receive?', 'How effectively did we develop them?'],
  ['How many messages did we send?', 'What did those messages accomplish?'],
  ['Did we contact the customer?', 'Did we meaningfully engage them?'],
  ['How many appointments were set?', 'What helped create those appointments?'],
  ['Who sold the vehicle?', 'Who contributed to creating the opportunity?'],
  ['How many customers stopped responding?', 'What patterns preceded disengagement?'],
  ['How many conversations did AI handle?', 'How effectively did AI handle them?'],
  ['Who needs training?', 'What specifically could each person improve?'],
] as const;

const reportItems = [
  'Customer engagement',
  'Opportunity development',
  'Salesperson strengths and development opportunities',
  'Communication effectiveness',
  'Customer disengagement',
  'Human and AI collaboration',
  'Coaching and training opportunities',
  'Potentially overlooked sales opportunities',
];


export default function Home() {
  return (
    <>
      <Reveal />

      {/* ── DASH ─────────────────────────────────────────── */}
      <section className="dash">
        <div className="wrap dash-inner">
          <div className="dash-head">
            <h1 className="dash-title">
              Every stage. <span>Every opportunity.</span>
            </h1>
          </div>
          <div className="dash-body">
            <p className="dash-lede">
              Purpose-built solutions to help dealerships capture more opportunities, strengthen customer engagement,
              acquire inventory, protect profitability and elevate their people.
            </p>
            <p className="dash-lede-strong">
              Built from real dealership experience. Designed to work alongside the systems you already use.
            </p>
            <div className="dash-actions">
              <a id="hero-cta" href={MAIL_STRATEGY} className="btn btn-primary btn-lg">
                Let&rsquo;s talk strategy
              </a>
              <a href="#stages" className="btn btn-dash btn-lg">
                See every stage
              </a>
            </div>
          </div>
          <div className="dash-visual">
            <Cluster />
          </div>
        </div>
      </section>

      {/* ── STAGES ───────────────────────────────────────── */}
      <section id="stages" className="stages-sec">
        <div className="wrap">
          <ol className="journey journey-lg" data-reveal aria-label="Solutions for every stage of the dealership">
            <li className="is-partner">
              <Link href="/whisp">
                <span className="j-step">Capture · partner</span>
                <span className="j-name">Whisp Drive</span>
                <span className="j-tag">Turn more shoppers into leads.</span>
                <span className="j-what">Remove traditional lead form friction.</span>
                <span className="j-more">Explore Whisp Drive</span>
              </Link>
            </li>
            <li>
              <Link href="/radar">
                <span className="j-step">Nurture</span>
                <span className="j-name">RADAR</span>
                <span className="j-tag">Stay relevant until they&rsquo;re ready.</span>
                <span className="j-what">Keep opportunities alive beyond the initial inquiry.</span>
                <span className="j-more">Explore RADAR</span>
              </Link>
            </li>
            <li>
              <Link href="/bos">
                <span className="j-step">Understand</span>
                <span className="j-name">BOS</span>
                <span className="j-tag">See what your CRM doesn&rsquo;t tell you.</span>
                <span className="j-what">Find missed opportunities and coach better behaviors.</span>
                <span className="j-more">Explore BOS</span>
              </Link>
            </li>
            <li>
              <Link href="/pace">
                <span className="j-step">Acquire</span>
                <span className="j-name">PACE</span>
                <span className="j-tag">Unlock your next inventory source.</span>
                <span className="j-what">Turn service lane and customer relationships into acquisition opportunities.</span>
                <span className="j-more">Explore PACE</span>
              </Link>
            </li>
            <li>
              <Link href="/miles">
                <span className="j-step">Profit</span>
                <span className="j-name">MILES</span>
                <span className="j-tag">Present smarter. Protect profitability.</span>
                <span className="j-what">Build stronger deals with a better numbers presentation.</span>
                <span className="j-more">Explore MILES</span>
              </Link>
            </li>
            <li className="is-people">
              <Link href="/consulting">
                <span className="j-step">Elevate</span>
                <span className="j-name">4WARD</span>
                <span className="j-tag">Better processes. Better people.</span>
                <span className="j-what">Consulting, training and implementation that drive better results.</span>
                <span className="j-more">Explore 4WARD</span>
              </Link>
            </li>
          </ol>
        </div>
      </section>

      {/* ── CROSS-CHECK ──────────────────────────────────── */}
      <section id="gauges" className="sheet">
        <div className="wrap">
          <div className="sheet-head" data-reveal>
            <h2 className="h-section">The real story is between the milestones.</h2>
            <p className="section-lede">
              Traditional reporting measures activity and outcomes. We look at the behaviors that produce them.
              Same leads, same store, different questions.
            </p>
          </div>

          <div className="xcheck" data-reveal role="table" aria-label="Traditional reporting compared with our questions">
            <div className="xcheck-row xcheck-headrow" role="row">
              <span role="columnheader">What your CRM reports</span>
              <span role="columnheader">What we answer</span>
            </div>
            {crossCheck.map(([a, b]) => (
              <div className="xcheck-row" role="row" key={a}>
                <span role="cell">{a}</span>
                <span role="cell">{b}</span>
              </div>
            ))}
          </div>

          <p className="pull" data-reveal>
            Before you buy another lead, find out what happened to the last thousand.
          </p>
        </div>
      </section>

      {/* ── FOLLOW-UP CHART ──────────────────────────────── */}
      <section id="problem" className="leak">
        <div className="wrap">
          <div className="sheet-head" data-reveal>
            <h2 className="h-section">Everyone stops following up. Your customer doesn&rsquo;t stop shopping.</h2>
            <p className="section-lede">
              Today&rsquo;s buying cycle runs for months. Every tool in your store was built for the first few days
              of it. Here&rsquo;s where each one stops, and where the customer actually is.
            </p>
          </div>

          <LeakChart />
        </div>
      </section>

      {/* ── WHO BUILDS IT ────────────────────────────────── */}
      <section id="founder" className="founder">
        <div className="wrap founder-grid">
          <div className="founder-id" data-reveal>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, images unoptimized */}
            <img className="founder-photo" src="/team/matt-ward.jpg" alt="Matt Ward" width={520} height={650} />
            <div>
              <p className="founder-name">Matt Ward</p>
              <p className="founder-role">Founder · 33 years in automotive retail · Whisp Drive partner</p>
              <a className="founder-link" href="https://www.linkedin.com/in/mattward3/" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </div>
          </div>

          <div className="founder-body" data-reveal>
            <h2 className="h-section">Built from the inside out.</h2>
            <p className="section-lede">
              Dealer Transparency is built by dealership operators. Founder Matt Ward ran sales and internet
              operations across Sunset Auto Family&rsquo;s three franchised dealerships in Sumner, Washington, where
              RADAR and VIP Vehicle Exchange were first built and proven. Technology alone doesn&rsquo;t improve a
              dealership. People, process and technology have to work together, and that&rsquo;s what we build for.
            </p>

            <p className="founder-cta">
              Want Matt&rsquo;s experience inside your store?{' '}
              <Link href="/consulting" className="inst-link">
                4WARD Consulting
              </Link>
            </p>

            <ol className="ledger">
              <li>
                <span className="ledger-when">Now</span>
                <span className="ledger-what">
                  <strong>
                    Partner,{' '}
                    <Link href="/whisp" className="ledger-link">
                      Whisp Drive
                    </Link>
                    .
                  </strong>{' '}
                  Tap for Text lead capture for SRP and VDP shoppers. No forms.
                </span>
              </li>
              <li>
                <span className="ledger-when">2019–2026</span>
                <span className="ledger-what">
                  <strong>Group sales &amp; internet director, Sunset Auto Family.</strong> Built RADAR, and VIP
                  Vehicle Exchange, a CRM-integrated acquisition program that generated about $5M a year across three
                  dealerships.
                </span>
              </li>
              <li>
                <span className="ledger-when">2018–2019</span>
                <span className="ledger-what">
                  <strong>Divisional VP, national dealer-solutions provider.</strong> Trained dealership owners and
                  sales teams across the country.
                </span>
              </li>
              <li>
                <span className="ledger-when">2016–2018</span>
                <span className="ledger-what">
                  <strong>General manager &amp; internet director.</strong> Ran the store, the internet department and
                  the CRM.
                </span>
              </li>
              <li>
                <span className="ledger-when">2011–2015</span>
                <span className="ledger-what">
                  <strong>Co-founder, automotive software company.</strong> Turned dealership problems into software.
                </span>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* ── HEALTH REPORT ────────────────────────────────── */}
      <section id="contact" className="report">
        <div className="wrap report-grid">
          <div data-reveal>
            <h2 className="report-title">Start with the opportunity, not the technology.</h2>
            <p className="report-lede">
              Let&rsquo;s identify where your store has the greatest opportunity and build a plan that fits your
              people, processes and technology.
            </p>
            <div className="dash-actions">
              <a href={MAIL_STRATEGY} className="btn btn-primary btn-lg">
                Let&rsquo;s talk strategy
              </a>
              <a href="tel:425-985-8227" className="btn btn-dash btn-lg">
                Call 425-985-8227
              </a>
            </div>
            <p className="report-aside">
              Want to start with your data? <a href={MAIL_REPORT}>Request a complimentary Dealer Health Report</a>.
            </p>
          </div>
          <div className="report-list" data-reveal>
            <p className="report-list-head">What a Dealer Health Report reads</p>
            <ul>
              {reportItems.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
