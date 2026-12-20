import type { Metadata } from 'next';
import type React from 'react';
import '../home.css';
import '../pages.css';
import Reveal from '../components/home/Reveal';
import WhispCalc from '../components/site/WhispCalc';

export const metadata: Metadata = {
  title: 'Whisp Drive — Do we make customers fill out a form? | Website conversion for dealerships',
  description:
    'Your shoppers found the vehicle and clicked to engage. Only 5% finish a form. Whisp Drive converts more of the intent you already pay for: two taps, no forms, zero typing, straight into your CRM.',
};

const MAIL = 'mailto:ward.matt@me.com?subject=Let%E2%80%99s%20talk%20conversion%20(Whisp%20Drive)';

export default function WhispPage() {
  return (
    <>
      <Reveal />

      {/* 1. Challenge their thinking */}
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
                Do we make customers fill out a form on the lot before answering their questions?{' '}
                <span>Then why do we do it on our website?</span>
              </h1>
            </div>
            <p className="wh-fric">
              <span>Same customer.</span>
              <span>Same intent.</span>
              <span className="wh-fric-x">More friction.</span>
            </p>
          </div>
        </div>
      </section>

      {/* 2. Expose the problem */}
      <section className="ph wh-fun">
        <div className="wrap">
          <div className="fun-grid">
            <h2 className="fun-h">
              <span>They found the vehicle.</span>
              <span>They clicked to engage.</span>
              <span className="fun-h-acc">Why lose them now?</span>
            </h2>
            <figure className="fun" data-reveal aria-label="Test-drive form research: 100% reached the form, 11% started filling it out, 5% completed it, 95% never converted through the form">
              <ul className="fun-bars">
                <li style={{ '--w': '100%' } as React.CSSProperties}>
                  <b>100%</b> reached the form
                </li>
                <li style={{ '--w': '11%' } as React.CSSProperties}>
                  <b>11%</b> started filling it out
                </li>
                <li style={{ '--w': '5%' } as React.CSSProperties}>
                  <b>5%</b> completed it
                </li>
              </ul>
              <figcaption className="fun-loss">
                <span className="fun-loss-n">95%</span>
                <span className="fun-loss-l">
                  Never converted through the form.<sup>1</sup>
                </span>
              </figcaption>
            </figure>
          </div>
          <p className="fun-support">
            Across the whole website, form fills convert just 1&ndash;2% of visits.<sup>2</sup>
          </p>
        </div>
      </section>

      {/* 3. Introduce a better way */}
      <section className="ph wh-tool">
        <div className="wrap">
          <h2 className="wh-tool-h">What if converting was as simple as two taps?</h2>
          <div className="wh-tool-sub">
            <p>Whisp Drive. A conversion tool, not a texting platform.</p>
            <p className="wh-kick">Two taps. No forms. Zero typing.</p>
          </div>
          <figure className="wf" data-reveal aria-label="How Whisp Drive works: the shopper taps Tap for Text, a message preloads, and the lead is delivered to your CRM">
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
                    <i aria-hidden="true">
                      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
                      </svg>
                    </i>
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
            <figcaption className="hp-cap">
              <span className="wf-swipe">Swipe through the three steps. </span>Illustration only.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 4. VIN-specific marketing */}
      <section className="ph wh-vs">
        <div className="wrap">
          <div className="vin-top">
            <h2 className="wh-tool-h">
              Investing in VIN&#8209;specific marketing? <span>Don&rsquo;t let friction kill your ROI.</span>
            </h2>
            <p>
              You&rsquo;re already paying to deliver high-intent, in-market shoppers directly to your VDPs. Convert more of
              the traffic you&rsquo;re already paying for.
            </p>
          </div>
          <figure className="vs" data-reveal aria-label="100 CTA clicks: a traditional form produces 5 leads, Whisp Drive produces 30 or more">
            <p className="vs-h">100 CTA clicks. Same intent.</p>
            <div className="vs-cols">
              <div className="vs-col">
                <p className="vs-name">Traditional form</p>
                <div className="vs-dots" aria-hidden="true">
                  {Array.from({ length: 100 }, (_, i) => (i < 5 ? <i key={i} className="on" style={{ '--i': i } as React.CSSProperties} /> : <i key={i} />))}
                </div>
                <p className="vs-n">5%</p>
                <p className="vs-l">
                  completion<sup>1</sup>
                </p>
                <p className="vs-r">5 leads</p>
              </div>
              <div className="vs-col vs-col-w">
                <p className="vs-name">Whisp Drive</p>
                <div className="vs-dots" aria-hidden="true">
                  {Array.from({ length: 100 }, (_, i) => (i < 30 ? <i key={i} className="on" style={{ '--i': i } as React.CSSProperties} /> : <i key={i} />))}
                </div>
                <p className="vs-n">30%+</p>
                <p className="vs-l">
                  reported conversion<sup>3</sup>
                </p>
                <p className="vs-r">30+ leads</p>
              </div>
            </div>
          </figure>
          <div className="vin-end">
            <p className="vin-6x">6&times; the conversion potential.</p>
            <p>
              Some dealerships report conversion as high as <b>60%</b>.<sup>3</sup>
            </p>
            <p className="vin-kick vin-kick-acc">Same traffic. Same investment. Better returns.</p>
          </div>
        </div>
      </section>

      {/* 5. Lead quality */}
      <section className="ph wh-q">
        <div className="wrap">
          <h2 className="q-h">
            More leads are just the beginning. <span>It&rsquo;s the quality that makes the difference.</span>
          </h2>
          <div className="q-cols" data-reveal>
            <div>
              <p className="q-name">Traditional forms</p>
              <ul className="q-list q-list-x">
                <li>10&ndash;25% contain invalid contact information.</li>
                <li>Many customers are unreachable.</li>
              </ul>
            </div>
            <div>
              <p className="q-name q-name-w">Whisp Drive</p>
              <ul className="q-list q-list-ok">
                <li>Every lead is a real person.</li>
                <li>Validated phone number.</li>
                <li>Specific in-stock vehicle.</li>
              </ul>
            </div>
          </div>
          <div className="q-stat">
            <p className="q-stat-lead">Those leads also deliver</p>
            <p className="q-stat-n">20% higher</p>
            <p className="q-stat-l">
              Average contact &amp; engagement rates.<sup>3</sup>
            </p>
          </div>
          <p className="q-close">More conversions. Better leads. Higher engagement.</p>
        </div>
      </section>

      {/* 6. The modern-day phone up */}
      <section className="ph wh-eng">
        <div className="wrap">
          <div className="wh-stat wh-phoneup">
            <div>
              <p className="wh-stat-n">80&ndash;90%</p>
              <p className="wh-stat-l">
                Reported contact &amp; engagement<sup>3</sup>
              </p>
              <p className="wh-stat-d">With timely follow-up, within 10 minutes.</p>
            </div>
            <div className="wh-stat-t">
              <h2 className="wh-phoneup-h">The modern-day phone up.</h2>
              <p>The dealership can be responding before the customer even puts their phone back in their pocket.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Calculator */}
      <section className="ph wh-calc">
        <div className="wrap">
          <h2 className="wh-tool-h">How many leads are you almost getting?</h2>
          <WhispCalc />
        </div>
      </section>

      {/* 8. Close */}
      <section className="ph wh-end">
        <div className="wrap">
          <p className="end-lead">
            <span>Your marketing gets shoppers to the vehicle.</span>
            <span className="end-acc">Whisp Drive gets more of them to you.</span>
          </p>
          <div className="wh-close">
            <div>
              <h2 className="wh-close-h">Before you buy more traffic, convert more of it.</h2>
              <p>Same website. Same traffic. More opportunities.</p>
            </div>
            <a href={MAIL} className="btn btn-primary btn-lg">
              Let&rsquo;s talk conversion
            </a>
          </div>

          <ol className="wh-notes">
            <li>
              Exatom Automotive Industry Analytics, &ldquo;UK test-drive form benchmark 2026,&rdquo; published July 9,
              2026. Behavioral data from live test-drive request forms of more than 10 European automotive brands, Q1 2026.
              Measures test-drive forms, not U.S. dealership VDPs.
            </li>
            <li>
              Glenn Pasch, PCG Digital, interviewed in <cite>Canadian Auto Dealer</cite>, &ldquo;Engagement beats reach
              in digital marketing&rsquo;s next act,&rdquo; March 6, 2026.
            </li>
            <li>
              Reported Whisp Drive dealership performance. Individual results vary. Comparisons with the form research are
              illustrative and use separate data sets.
            </li>
          </ol>
          <p className="wh-tm">
            Whisp<sup>®</sup> is a registered trademark of TapText, LLC. Matt Ward, founder of Dealer Transparency, is a
            Whisp Drive partner. Call <a href="tel:425-985-8227">425-985-8227</a>.
          </p>
        </div>
      </section>
    </>
  );
}
