import type { Metadata } from "next";
import Link from "next/link";
import "../home.css";
import "../pages.css";
import Reveal from "../components/home/Reveal";

export const metadata: Metadata = {
  title: "PACE — Inventory from your own service lane | Dealer Transparency",
  description:
    "Unlock your next inventory source. PACE turns service lane and customer relationships into acquisition opportunities. Coming soon.",
};

const MAIL = "mailto:ward.matt@me.com?subject=PACE%20early%20access";

export default function PacePage() {
  return (
    <>
      <Reveal />

      <section className="ph">
        <div className="wrap ph-grid has-aside">
          <div>
            <p className="ph-name">
              PACE <small>Acquire · coming soon</small>
            </p>
            <h1 className="ph-title">
              Unlock your next <span>inventory source.</span>
            </h1>
            <p className="ph-lede">
              The vehicles you need are already coming through your service
              drive. PACE turns service lane and customer relationships into
              acquisition opportunities, so you can buy high-demand vehicles
              before they hit the open market.
            </p>
            <div className="dash-actions">
              <a href={MAIL} className="btn btn-primary btn-lg">
                Get early access
              </a>
              <a href="tel:425-985-8227" className="btn btn-dash btn-lg">
                Call 425-985-8227
              </a>
            </div>
          </div>
          <div className="hp" data-reveal>
            <div className="hp-head">
              <p className="hp-title">From service lane to front line</p>
            </div>
            <ol className="pflow">
              <li>
                <span aria-hidden="true">1</span>
                <span>
                  <strong>Your service customers</strong>
                  <small>Owners you already know, already in your drive</small>
                </span>
              </li>
              <li>
                <span aria-hidden="true">2</span>
                <span>
                  <strong>Acquisition opportunities</strong>
                  <small>
                    The right vehicles, identified from relationships you
                    already have
                  </small>
                </span>
              </li>
              <li>
                <span aria-hidden="true">3</span>
                <span>
                  <strong>Inventory, before the open market</strong>
                  <small>Bought from your own customers, not at auction</small>
                </span>
              </li>
            </ol>
            <div className="hp-foot">
              <div>
                <strong>$5M</strong>
                <span>
                  a year from VIP Vehicle Exchange at Sunset Auto Family, the
                  program PACE is built on
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="statement">
        <div className="wrap" data-reveal>
          <h2 className="h-section">Built on a program that already works.</h2>
          <p className="lead">
            PACE grows out of VIP Vehicle Exchange, the CRM-integrated
            acquisition program Matt Ward built at Sunset Auto Family&rsquo;s
            three franchised dealerships, where it brought in about $5M a
            year.{" "}
          </p>
          <p>
            The opportunity hiding in your customer database, service drive and
            ownership portfolio is real. PACE packages that experience so your
            store can use it.{" "}
          </p>
        </div>
      </section>

      <section className="report">
        <div className="wrap">
          <div data-reveal>
            <h2 className="report-title">Be first in line for PACE.</h2>
            <p className="report-lede">
              PACE is coming soon. Tell us about your store and we&rsquo;ll
              bring you in early. Want help with acquisition now?{" "}
              <Link href="/consulting">4WARD Consulting</Link> works on it
              today.
            </p>
            <div className="dash-actions">
              <a href={MAIL} className="btn btn-primary btn-lg">
                Get early access
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
