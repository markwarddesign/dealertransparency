import type { Metadata } from 'next';
import '../home.css';
import '../pages.css';
import Reveal from '../components/home/Reveal';
import HealthReportForm from '../components/site/HealthReportForm';

export const metadata: Metadata = {
  title: 'BOS — Automotive Behavioral Intelligence | Dealer Transparency',
  description:
    'Your CRM tells you what happened. BOS helps you understand why. Request a complimentary Dealer Health Report.',
};

const questions = [
  'Are your salespeople developing opportunities or simply completing activities?',
  'Are customers disengaging because of the direction of the conversation?',
  'Are your best closers also your best lead handlers?',
  'Are you asking for appointments before understanding why customers are shopping?',
  'How effectively are AI and your sales team working together?',
  'How many opportunities already sitting in your CRM still have legitimate potential?',
  'Do you know specifically what each member of your sales team could improve?',
];

const crossCheck = [
  ['How many leads did we receive?', 'How effectively did we develop them?'],
  ['How many messages did we send?', 'What did those messages accomplish?'],
  ['Did we contact the customer?', 'Did we meaningfully engage them?'],
  ['How many appointments were set?', 'What helped create those appointments?'],
  ['Who sold the vehicle?', 'Who contributed to creating the opportunity?'],
  ['How quickly did we initially respond?', 'How responsive were we throughout the relationship?'],
  ['How many customers stopped responding?', 'What patterns preceded disengagement?'],
  ['How many conversations did AI handle?', 'How effectively did AI handle them?'],
  ['Who needs training?', 'What specifically could each person improve?'],
] as const;

const aiQuestions = [
  'Is AI answering the customer’s actual questions?',
  'Is it developing meaningful engagement?',
  'Is it recognizing opportunities?',
  'Is it creating friction in the customer experience?',
  'Is your sales team effectively continuing conversations started by AI?',
  'Is your technology contributing to better outcomes?',
];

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

export default function BosPage() {
  return (
    <>
      <Reveal />

      {/* opening */}
      <section className="ph">
        <div className="wrap ph-grid has-aside">
          <div>
            <p className="ph-name">
              BOS <small>Understand · Automotive Behavioral Intelligence</small>
            </p>
            <h1 className="ph-title">
              Your CRM tells you what happened. <span>BOS helps you understand why.</span>
            </h1>
            <p className="ph-lede">
              Every dealership measures leads, appointments, showroom visits and sales. But what about everything that
              happens in between? The missed buying signals. The unanswered questions. The conversations that quietly
              went cold.
            </p>
            <div className="dash-actions">
              <a href="#report" className="btn btn-primary btn-lg">
                Discover your dealership&rsquo;s blind spots
              </a>
            </div>
          </div>
          <figure className="hp" data-reveal style={{ margin: 0 }}>
            <div className="hp-head">
              <p className="hp-title">Dealer Health Report</p>
              <span className="hp-tag">Example reading</span>
            </div>
            <ul className="snap">
              <li className="is-good">
                <b>312</b>
                <span>
                  <strong>Opportunities with live potential</strong>
                  out of 1,000 leads your CRM shows
                </span>
              </li>
              <li>
                <b>47</b>
                <span>
                  <strong>Missed buying signals</strong>
                  customers said it; nobody picked it up
                </span>
              </li>
              <li>
                <b>126</b>
                <span>
                  <strong>Conversations went cold</strong>
                  and the patterns that came before
                </span>
              </li>
              <li>
                <b>6</b>
                <span>
                  <strong>Reps with coaching due</strong>
                  each with specific things to work on
                </span>
              </li>
            </ul>
            <figcaption className="hp-cap">Illustration only. Your report reads your store.</figcaption>
          </figure>
        </div>
      </section>

      {/* what don't you know */}
      <section className="prose-sec is-white">
        <div className="wrap">
          <div className="sheet-head" data-reveal>
            <h2 className="h-section">What don&rsquo;t you know about your dealership?</h2>
          </div>
          <div className="prose prose-wide" data-reveal>
            <p className="lead">
              What if your biggest untapped revenue opportunity isn&rsquo;t generating more leads, but getting more out
              of the ones you already have?
            </p>
            <p>
              Every day, customers are telling your dealership what they want, why they&rsquo;re shopping, what&rsquo;s
              preventing them from buying and what it would take to earn their business. How much of that is being
              recognized and acted upon?
            </p>
            <ul className="qlist qlist-grid">
              {questions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
            <p>
              Traditional dealership reporting wasn&rsquo;t designed to answer many of these questions.{' '}
              <strong>BOS is.</strong>
            </p>
          </div>
        </div>
      </section>

      <section className="callout">
        <div className="wrap callout-split">
          <p data-reveal>
            Before you buy another lead, <span>find out what happened to the last thousand.</span>
          </p>
          <div className="callout-body" data-reveal>
            <p>
              When performance dips, the reflex is to blame lead providers, raise the marketing budget or demand more
              activity. More leads won&rsquo;t fix a broken conversation.
            </p>
            <p>
              <strong>What if the problem isn&rsquo;t the leads, but what happens after they arrive?</strong> BOS finds
              the opportunity inside the business you&rsquo;re already generating.
            </p>
          </div>
        </div>
      </section>

      {/* cross-check */}
      <section className="sheet">
        <div className="wrap">
          <div className="sheet-head" data-reveal>
            <h2 className="h-section">Beyond traditional reporting.</h2>
            <p className="section-lede">
              Traditional reporting measures activity and outcomes. BOS is designed to provide a deeper understanding of
              the behaviors that influence those outcomes.
            </p>
          </div>
          <div className="xcheck" data-reveal role="table" aria-label="Traditional reporting compared with the BOS perspective">
            <div className="xcheck-row xcheck-headrow" role="row">
              <span role="columnheader">Traditional reporting</span>
              <span role="columnheader">The BOS perspective</span>
            </div>
            {crossCheck.map(([a, b]) => (
              <div className="xcheck-row" role="row" key={a}>
                <span role="cell">{a}</span>
                <span role="cell">{b}</span>
              </div>
            ))}
          </div>
          <p className="pull" data-reveal>
            The real intelligence is in between the milestones.
          </p>
        </div>
      </section>

      {/* A·D·M */}
      <section className="prose-sec is-white">
        <div className="wrap">
          <div className="sheet-head" data-reveal>
            <h2 className="h-section">Assess. Develop. Measure.</h2>
            <p className="section-lede">Understanding the problem is only the beginning. Improvement is the objective.</p>
          </div>
          <div className="stages" data-reveal>
            <div className="stage">
              <span className="stage-letter" aria-hidden="true">A</span>
              <h3>Assess</h3>
              <p className="stage-line">Understand what is really happening.</p>
              <p>
                Look beyond traditional performance metrics to uncover behavioral patterns, operational blind spots,
                missed opportunities and areas of strength within your dealership.
              </p>
            </div>
            <div className="stage">
              <span className="stage-letter" aria-hidden="true">D</span>
              <h3>Develop</h3>
              <p className="stage-line">Turn intelligence into improvement.</p>
              <p>
                Transform those insights into targeted coaching, individualized development and actionable
                recommendations based on actual customer interactions.
              </p>
            </div>
            <div className="stage">
              <span className="stage-letter" aria-hidden="true">M</span>
              <h3>Measure</h3>
              <p className="stage-line">Validate that improvement is happening.</p>
              <p>
                Monitor changes in behavior and performance over time to understand whether coaching, training,
                technology and process changes are producing meaningful results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* training + people, side by side */}
      <section className="prose-sec is-paper">
        <div className="wrap pair">
          <div className="pair-card" data-reveal>
            <h2 className="h-section">Stop training everyone the same way.</h2>
            <p>
              One salesperson builds great relationships but can&rsquo;t advance the deal. Another is a phenomenal
              closer who struggles to engage. Another talks to customers constantly without finding out what&rsquo;s
              driving the decision.
            </p>
            <p>
              Your store already has a better training resource than any script: thousands of real customer
              interactions. Real objections, real buying signals, real missed opportunities.
            </p>
            <p className="pair-close">Personalized development. Measurable improvement.</p>
          </div>
          <div className="pair-card" data-reveal>
            <h2 className="h-section">Built to develop people. Not judge them.</h2>
            <p>
              BOS isn&rsquo;t another leaderboard, and it isn&rsquo;t about replacing people with technology. It
              recognizes strengths, finds development opportunities and gives managers what they need to coach.
            </p>
            <p>
              Think of a golf swing. Two golfers can get similar results with completely different mechanics.
              Improving either one means understanding their own swing.
            </p>
            <p className="pair-close">Better understanding creates better coaching.</p>
          </div>
        </div>
      </section>

      {/* AI */}
      <section className="night-sec">
        <div className="wrap prose-grid">
          <div data-reveal>
            <h2 className="h-section">AI is answering your customers. Who is evaluating AI?</h2>
          </div>
          <div className="prose is-night" data-reveal>
            <p>
              Having AI talk to customers doesn&rsquo;t automatically mean those conversations are effective.
            </p>
            <ul className="qlist">
              {aiQuestions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
            <p>
              BOS takes an independent approach to understanding how people, processes and technology work together
              throughout the customer journey. <strong>The objective isn&rsquo;t more automation. It&rsquo;s better outcomes.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* contribution + what BOS is */}
      <section className="prose-sec is-white">
        <div className="wrap pair">
          <div data-reveal>
            <h2 className="h-section">Who really contributed to the sale?</h2>
            <p className="pair-text">
              The salesperson who closes the deal isn&rsquo;t always the one who created the opportunity. Engaging,
              earning trust, understanding needs, handling objections, getting the visit and closing are different
              skills, and traditional reporting can&rsquo;t tell them apart.
            </p>
            <p className="pair-close">There&rsquo;s more to performance than a closing percentage.</p>
          </div>
          <div data-reveal>
            <h2 className="h-section">What BOS isn&rsquo;t.</h2>
            <ul className="isnt">
              <li>Another CRM</li>
              <li>Another chatbot</li>
              <li>Another lead provider</li>
              <li>Another generic training program</li>
            </ul>
            <p className="pair-text">
              BOS brings behavioral intelligence, opportunity development, individualized coaching and performance
              measurement together, built on 33 years of real-world automotive retail.
            </p>
          </div>
        </div>
      </section>

      {/* health report */}
      <section id="report" className="report">
        <div className="wrap report-grid">
          <div data-reveal>
            <h2 className="report-title">Request your complimentary Dealer Health Report.</h2>
            <p className="report-lede">
              A look under the hood. We examine actual customer interactions and behavioral patterns from your own CRM
              and show you where the opportunities are. Your dealership. Your people. Your data. Your story.
            </p>
            <div style={{ marginTop: 'var(--space-10)' }}>
              <HealthReportForm />
            </div>
          </div>
          <div className="report-list" data-reveal>
            <p className="report-list-head">Insights into</p>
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
