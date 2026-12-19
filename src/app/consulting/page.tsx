import type { Metadata } from "next";
import Link from "next/link";
import "../home.css";
import "../pages.css";
import Reveal from "../components/home/Reveal";

export const metadata: Metadata = {
  title:
    "4WARD Consulting — Automotive retail, technology and AI | Dealer Transparency",
  description:
    "33 years of automotive retail experience. 4WARD Consulting helps dealerships bring technology, AI and people together.",
};

const MAIL =
  "mailto:ward.matt@me.com?subject=4WARD%20Consulting%20conversation";

const experience = [
  "Built internet sales operations exceeding 100 vehicle sales per month.",
  "Developed vehicle acquisition and exchange programs generating millions in annual dealership revenue.",
  "Designed automated customer engagement strategies spanning the entire ownership and shopping lifecycle.",
  "Developed proprietary automotive software and business intelligence solutions.",
  "Extensive experience with CRM platforms, digital retailing, automation and AI integration.",
  "Hands-on consulting with independent dealerships, franchise dealerships and multi-rooftop automotive groups.",
];

const services = [
  {
    title: "Sales & operational performance",
    body: [
      "Identify revenue opportunities, operational inefficiencies, breakdowns in accountability and gaps between established processes and actual execution.",
    ],
  },
  {
    title: "CRM & process optimization",
    body: [
      "Turn your CRM from a recordkeeping system into a revenue-generating asset.",
      "Build intelligent, sustainable processes that reflect how today’s customers actually shop.",
    ],
  },
  {
    title: "AI & technology integration",
    body: [
      "AI shouldn’t create another layer of complexity. It should make your people and your business better.",
      "We help dealerships evaluate, implement and optimize technology so automation, AI and human interaction work together rather than against one another.",
    ],
  },
  {
    title: "Customer engagement & conversion",
    body: [
      "More leads aren’t always the answer.",
      "Understanding what happens before, during and after a customer becomes a lead can uncover significant opportunity without increasing ad spend. We improve the quality of engagement, not just the quantity of activity.",
    ],
  },
  {
    title: "Vehicle acquisition & ownership lifecycle",
    body: [
      "Unlock opportunities hiding in your customer database, service drive and ownership portfolio through acquisition, retention and vehicle exchange strategies.",
    ],
  },
  {
    title: "Training & human performance",
    body: [
      "Technology is only as effective as the people using it.",
      "Through real-world coaching, communication analysis and practical training, we help managers and salespeople understand not only what to do, but why, and build habits that produce lasting results.",
    ],
  },
  {
    title: "Business intelligence & behavioral analytics",
    body: [
      "Traditional reporting tells you what happened. We help you understand why it happened, where opportunities were lost and what to do differently.",
    ],
  },
];

const principles = [
  [
    "Discover before prescribing.",
    "Every dealership is different. Before recommending a solution, we need to understand the problem.",
  ],
  [
    "Simplify before adding.",
    "More software, more processes and more activity don’t necessarily create better results.",
  ],
  [
    "Strengthen people through technology.",
    "AI should amplify human capabilities, not diminish them.",
  ],
  [
    "Measure what matters.",
    "Activity doesn’t always equal productivity. Data doesn’t always equal intelligence. Results require understanding the difference.",
  ],
  [
    "Build for sustainability.",
    "Not temporary improvements: systems, processes and behaviors that keep producing results.",
  ],
];

export default function ConsultingPage() {
  return (
    <>
      <Reveal />

      <section className="ph">
        <div className="wrap ph-grid has-aside">
          <div>
            <p className="ph-name">
              4WARD Consulting <small>Elevate · 33 years of experience</small>
            </p>
            <h1 className="ph-title">
              The industry isn&rsquo;t short on technology.{" "}
              <span>It&rsquo;s short on people who can bring it together.</span>
            </h1>
            <p className="ph-lede">
              We bridge traditional automotive retail, modern technology,
              artificial intelligence and human performance, helping dealerships
              uncover opportunities, eliminate inefficiencies and build smarter,
              more profitable operations. We make the complicated simple, the
              invisible visible and the measurable actionable.
            </p>
            <div className="dash-actions">
              <a href={MAIL} className="btn btn-primary btn-lg">
                Start a conversation
              </a>
              <a href="tel:425-985-8227" className="btn btn-dash btn-lg">
                Call 425-985-8227
              </a>
            </div>
          </div>
          <figure className="hp hp-person" style={{ margin: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, images unoptimized */}
            <img
              src="/team/matt-ward.jpg"
              alt="Matt Ward"
              width={520}
              height={650}
            />
            <figcaption className="hp-body">
              <p className="hp-name">Matt Ward</p>
              <p className="hp-role">
                Founder, 4WARD Consulting and Dealer Transparency · Whisp Drive
                partner
              </p>
              <a
                href="https://www.linkedin.com/in/mattward3/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* experience */}
      <section className="prose-sec is-white">
        <div className="wrap prose-grid">
          <div data-reveal>
            <h2 className="h-section">Built from experience. Not theory.</h2>
            <p className="section-lede" style={{ marginTop: "var(--space-6)" }}>
              More than three decades of hands-on automotive retail: sales
              management, special finance and internet operations through
              software development, CRM architecture, AI and behavioral
              analytics. We&rsquo;ve built the departments, managed the people,
              developed the technology and measured the results. We don&rsquo;t
              consult from the sidelines.
            </p>
          </div>
          <div data-reveal>
            <div className="readouts">
              <div>
                <strong>33</strong>
                <span>years in automotive retail and leadership</span>
              </div>
              <div>
                <strong>100+</strong>
                <span>
                  vehicle sales a month from internet operations we built
                </span>
              </div>
              <div>
                <strong>$2.8M</strong>
                <span>
                  annual internet department gross profit, grown from about
                  $1.7M
                </span>
              </div>
            </div>
            <ul className="qlist qlist-teal">
              {experience.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* services */}
      <section className="prose-sec is-paper">
        <div className="wrap">
          <div className="sheet-head" data-reveal>
            <h2 className="h-section">What we help dealerships solve.</h2>
            <p className="section-lede">
              Most dealerships have more opportunity inside their existing
              operation than they realize. The challenge is knowing where to
              look.
            </p>
          </div>
          <div className="rows">
            {services.map((s) => (
              <div className="row" key={s.title} data-reveal>
                <h3>{s.title}</h3>
                <div>
                  {s.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="src-note" data-reveal>
            The same thinking runs through our instruments:{" "}
            <Link href="/bos">BOS</Link> for behavioral intelligence,{" "}
            <Link href="/radar">RADAR</Link> for long-cycle follow-up, and{" "}
            <Link href="/whisp">Whisp Drive</Link> for lead capture.
          </p>
        </div>
      </section>

      {/* philosophy */}
      <section className="night-sec">
        <div className="wrap">
          <div className="sheet-head" data-reveal>
            <h2 className="h-section">Our philosophy.</h2>
          </div>
          <ul className="principles" data-reveal>
            {principles.map(([a, b]) => (
              <li key={a}>
                <strong>{a}</strong>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* difference */}
      <section className="statement">
        <div className="wrap" data-reveal>
          <h2 className="h-section">The 4WARD difference.</h2>
          <p className="lead">
            We understand the traditional car business. We understand where the
            industry is going. More importantly, we understand how to get people
            from one to the other.{" "}
          </p>
          <p>
            Whether you&rsquo;re a dealer principal looking for greater
            visibility, a general manager looking to improve performance or a
            group navigating a fast-changing technology landscape, 4WARD brings
            experience, perspective and practical solutions to the table.{" "}
          </p>
          <p>
            We aren&rsquo;t here to sell you more complexity. We&rsquo;re here
            to help you get more out of what you already have, find what
            you&rsquo;re missing and prepare your business for what&rsquo;s
            next.{" "}
          </p>
        </div>
      </section>

      <section className="report">
        <div className="wrap">
          <div data-reveal>
            <h2 className="report-title">
              More technology isn&rsquo;t the advantage. Knowing how to use it
              is.
            </h2>
            <p className="report-lede">
              The future belongs to dealerships that understand more.
              Let&rsquo;s move 4WARD.
            </p>
            <div className="dash-actions">
              <a href={MAIL} className="btn btn-primary btn-lg">
                Start a conversation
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
