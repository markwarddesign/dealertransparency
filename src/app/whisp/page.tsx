import type { Metadata } from 'next';
import type React from 'react';
import '../home.css';
import '../pages.css';
import Reveal from '../components/home/Reveal';
import WhispCalc from '../components/site/WhispCalc';

export const metadata: Metadata = {
  title: 'Whisp Drive — Would you make a customer fill out a form? | Website conversion for dealerships',
  description:
    'At a 1–2% form-fill rate, most website traffic never becomes a lead. Whisp Drive converts more of the traffic you already buy: two taps, no forms, zero typing, and the lead goes straight into your CRM.',
};

const MAIL = 'mailto:ward.matt@me.com?subject=Let%E2%80%99s%20talk%20conversion%20(Whisp%20Drive)';

export default function WhispPage() {
  return (
    <>
      <Reveal />

      <section className="ph wh">
        <div className="wrap">
          <div className="wh-top">
            <div>
              <p className="ph-name wh-brand">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brands/whisp-drive.png" alt="Whisp Drive" width={642} height={286} />
                <small>Capture · partner</small>
              </p>
              <h1 className="ph-title wh-title">
                Would you make a customer fill out a form before answering their questions on your lot?{' '}
                <span>Then why make them do it on your website?</span>
              </h1>
              <p className="wh-friction">Same customer. Same intent. More friction.</p>
            </div>
            <div className="wh-copy wh-rate">
              <p className="wh-rate-n">1–2%</p>
              <p className="wh-rate-l">
                Form-fill conversion<sup>1</sup>
              </p>
              <h2 className="wh-copy-h">Are you okay with that?</h2>
              <p>Are you selling enough to justify your advertising spend?</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ph wh-fun">
        <div className="wrap">
          <div className="fun-grid">
            <h2 className="fun-h">
              <span>You paid for the traffic.</span>
              <span>The shopper showed interest.</span>
              <span className="fun-h-acc">Why lose them now?</span>
            </h2>
            <figure className="fun" data-reveal aria-label="Test-drive form funnel: 100% reached the form, 11% started it, 5% completed it">
              <ul className="fun-bars">
                <li style={{ '--w': '100%' } as React.CSSProperties}>
                  <b>100%</b> Reached the form
                </li>
                <li style={{ '--w': '11%' } as React.CSSProperties}>
                  <b>11%</b> Started the form
                </li>
                <li style={{ '--w': '5%' } as React.CSSProperties}>
                  <b>5%</b> Completed the form
                </li>
              </ul>
              <figcaption className="fun-loss">
                <span className="fun-loss-n">95%</span>
                <span className="fun-loss-l">
                  Never became a lead.<sup>2</sup>
                </span>
              </figcaption>
            </figure>
          </div>
          <div className="fun-q">
            <p className="fun-q-h">What if converting was as simple as two taps?</p>
            <p>Same traffic. Same intent. Less friction. More opportunities.</p>
          </div>
        </div>
      </section>

      <section className="ph wh-tool">
        <div className="wrap">
          <h2 className="wh-tool-h">Before you buy more traffic, convert more of it.</h2>
          <div className="wh-tool-sub">
            <p>Whisp Drive. The ultimate website conversion tool.</p>
            <p className="wh-kick">Two taps. No forms. Zero typing.</p>
          </div>
          <figure className="wf" aria-label="How Whisp Drive works: the shopper taps Tap for Text, a message preloads, and the lead is delivered to your CRM">
            <ol className="wf-steps">
              <li className="wf-step">
                <div className="wf-screen">
                  <p className="wf-label">Vehicle detail page</p>
                  <p className="wf-vname">2024 Crew Cab Pickup</p>
                  <p className="wf-vsub">32,475 mi · Stock #C45872</p>
                  <p className="wf-price">$49,985</p>
                  <ul className="wf-specs">
                    <li><span>Engine</span>5.3L V8</li>
                    <li><span>Drivetrain</span>4WD</li>
                  </ul>
                  <span className="wf-tap">Tap for Text</span>
                </div>
                <p className="wf-cap">
                  <b>1</b> Tap for Text
                </p>
              </li>
              <li className="wf-step">
                <div className="wf-screen">
                  <p className="wf-to">
                    To: <span>Dealership</span>
                  </p>
                  <div className="wf-msg">
                    <span>Please confirm this pickup is still available. Just hit send!</span>
                    <i aria-hidden="true">↑</i>
                  </div>
                  <p className="wf-note">Auto-filled message. No typing required.</p>
                </div>
                <p className="wf-cap">
                  <b>2</b> Message preloads
                </p>
              </li>
              <li className="wf-step wf-step-crm">
                <div className="wf-crm">
                  <p className="wf-crm-h">Lead delivered to your CRM</p>
                  <ul>
                    <li><span>Customer</span><b>Jordan Reyes</b></li>
                    <li><span>Vehicle</span><b>2024 Crew Cab · #C45872</b></li>
                    <li><span>Mobile</span><b>(425) 555-0142</b></li>
                  </ul>
                  <p className="wf-note">Your sales team responds.</p>
                </div>
                <p className="wf-cap">
                  <b>3</b> In your CRM
                </p>
              </li>
            </ol>
            <figcaption className="hp-cap">Illustration only.</figcaption>
          </figure>

          <div className="wh-stat wh-phoneup">
            <div>
              <p className="wh-stat-n">80–90%</p>
              <p className="wh-stat-l">
                Contact &amp; engagement rate<sup>3</sup>
              </p>
              <p className="wh-stat-d">With timely salesperson follow-up.</p>
            </div>
            <div className="wh-stat-t">
              <h3 className="wh-phoneup-h">The modern-day phone up.</h3>
              <p>
                Your salesperson can reach out before the customer even puts their phone back in their pocket. Their
                interest is still fresh.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="ph wh-vin">
        <div className="wrap">
          <div className="vin-top">
            <h2 className="wh-tool-h">
              Investing in VIN-specific marketing? <span>Don&rsquo;t let friction kill your ROI.</span>
            </h2>
            <p>
              Dealers pay $2,500 to $5,000 a month to push high-intent, in-market shoppers to specific VDPs. Then most of
              those shoppers hit a form.
            </p>
          </div>

          <figure className="vs" aria-label="100 shoppers with the same intent: a traditional form produces 5 leads, Whisp Drive produces 30 or more">
            <p className="vs-h">100 shoppers. Same intent.</p>
            <div className="vs-cols">
              <div className="vs-col">
                <p className="vs-name">Traditional form</p>
                <div className="vs-dots" aria-hidden="true">
                  {Array.from({ length: 100 }, (_, i) => (<i key={i} className={i < 5 ? 'on' : undefined} />))}
                </div>
                <p className="vs-n">5 leads</p>
                <p className="vs-r">
                  5% conversion<sup>2</sup>
                </p>
              </div>
              <div className="vs-col vs-col-w">
                <p className="vs-name">Whisp Drive</p>
                <div className="vs-dots" aria-hidden="true">
                  {Array.from({ length: 100 }, (_, i) => (<i key={i} className={i < 30 ? 'on' : undefined} />))}
                </div>
                <p className="vs-n">30+ leads</p>
                <p className="vs-r">
                  30%+ conversion<sup>3</sup>
                </p>
              </div>
            </div>
          </figure>

          <div className="vin-end">
            <p className="vin-6x">6&times; the conversion potential.</p>
            <p>
              Some Whisp Drive dealerships report conversion rates as high as <b>60%</b>.<sup>3</sup>
            </p>
            <p className="vin-kick">Two taps. No forms. More leads.</p>
            <p className="vin-kick vin-kick-acc">Same traffic. Same investment. Better returns.</p>
          </div>
        </div>
      </section>

      <section className="ph wh-calc">
        <div className="wrap">
          <h2 className="wh-tool-h">How many leads are you almost getting?</h2>
          <WhispCalc />

          <div className="wh-close">
            <div>
              <p className="wh-close-h">Whisp Drive converts. Your salespeople engage.</p>
              <p>Same website. Same traffic. More opportunities.</p>
            </div>
            <a href={MAIL} className="btn btn-primary btn-lg">
              Let&rsquo;s talk conversion
            </a>
          </div>

          <ol className="wh-notes">
            <li>
              Glenn Pasch, PCG Digital, interviewed in <cite>Canadian Auto Dealer</cite>, &ldquo;Engagement beats reach
              in digital marketing&rsquo;s next act,&rdquo; March 6, 2026.
            </li>
            <li>
              Exatom Automotive Industry Analytics, &ldquo;UK test-drive form benchmark 2026,&rdquo; published July 9,
              2026. Behavioral data from live test-drive forms of more than 10 European automotive brands, Q1 2026.
            </li>
            <li>
              Reported Whisp Drive dealership performance with timely salesperson follow-up; some dealerships report 50&ndash;60%
              conversion. Individual results vary. The 100-shopper comparison sets two separate data sets side by side and is
              illustrative. The 50%+ channel choice in the calculator is a modeling assumption.
            </li>
          </ol>
          <p className="wh-tm">
            Whisp<sup>®</sup> is a registered trademark of TapText, LLC. Matt Ward, founder of Dealer Transparency, is a Whisp Drive partner. Call{' '}
            <a href="tel:425-985-8227">425-985-8227</a>.
          </p>
        </div>
      </section>
    </>
  );
}
