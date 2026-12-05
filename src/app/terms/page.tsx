import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/data/site";
import { areAdsEnabled } from "../../lib/ads";

/**
 * /terms
 *
 * Eleven numbered clauses, each keeping the id it has always had
 * (terms-1-h … terms-11-h), so every link into this page still resolves.
 * Clauses 10 and 11 cover advertising and affiliate links; clause 10 states
 * the truth in both states of the environment — with advertising off, the
 * site carries none, and the clause says so.
 *
 * #advertising-and-affiliate-links wraps clauses 10 and 11 and is linked from
 * the partner column and the booking strip.
 */

export const metadata: Metadata = {
  title: "Terms of use",
  description: `Terms of use for ${SITE.brand}: what this site is, what we cannot promise about live data, and how advertising and affiliate links work.`,
  alternates: { canonical: "/terms" },
  openGraph: {
    title: `Terms of use · ${SITE.brand}`,
    description: "What this site is, and how advertising and affiliate links work.",
    url: "/terms",
    type: "article",
  },
};

const CLAUSE_HEADING =
  "font-body text-body font-semibold uppercase tracking-[0.16em] text-ink-900";

const TEXT_LINK =
  "text-eucalyptus-800 underline decoration-eucalyptus-300 underline-offset-4 transition hover:text-eucalyptus-900 hover:decoration-eucalyptus-600";

const CLAUSE = "mt-8 border-t border-paper-200 pt-8";

export default function TermsPage() {
  const adsEnabled = areAdsEnabled();

  return (
    <div className="v3-root">
      <header className="v3-section v3-section--tight">
        <div className="v3-container">
          <nav aria-label="Breadcrumb" className="v3-caption">
            <Link href="/" className={TEXT_LINK}>
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <span>Terms of use</span>
          </nav>

          <h1 className="mt-5 font-body text-display-md font-semibold uppercase tracking-[0.14em] text-ink-900">
            Terms of use
          </h1>

          <p className="v3-lede mt-5">
            {SITE.brand} is an editorial publication, not a substitute for
            official safety advice. These terms sit inside the Australian
            Consumer Law rather than trying to get around it.
          </p>
        </div>
      </header>

      <section id="terms-body" className="v3-section v3-section--tight">
        <div className="v3-container">
          <div className="v3-cat__layout">
            <div className="v3-cat__prose">
              <h2 id="terms-h" className="v3-caption uppercase tracking-[0.16em]">
                The terms
              </h2>

              <section className={CLAUSE}>
                <h2 id="terms-1-h" className={CLAUSE_HEADING}>
                  1. What this site is
                </h2>
                <p className="mt-3">
                  {SITE.brand} is an independent online publication about the
                  Noosa shire, linking out to public data sources and
                  accommodation operators. It is not a booking engine, travel
                  agent or tour operator.
                </p>
              </section>

              <section className={CLAUSE}>
                <h2 id="terms-2-h" className={CLAUSE_HEADING}>
                  2. No warranty on live data
                </h2>
                <p className="mt-3">
                  The live data tiles (surf, wind, tide, UV, sun and moon) come
                  from the Bureau of Meteorology and Open-Meteo.
                </p>
                <p>
                  We don’t warrant that the data is current, complete or fit for
                  purpose.{" "}
                  <strong>
                    Do not rely on this site for safety-critical decisions.
                  </strong>
                </p>
                <p>
                  For bar crossings defer to the{" "}
                  <a
                    href="https://www.msq.qld.gov.au/Safety/Bar-crossings-and-coastal-conditions"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={TEXT_LINK}
                  >
                    MSQ bar crossings bulletin
                  </a>
                  , and for coastal conditions to the{" "}
                  <a
                    href="https://www.bom.gov.au/qld/forecasts/coastal.shtml"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={TEXT_LINK}
                  >
                    BOM Capricornia–Hervey Bay forecast
                  </a>
                  . For park closures, defer to{" "}
                  <a
                    href="https://parks.qld.gov.au/park-alerts"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={TEXT_LINK}
                  >
                    QPWS park alerts
                  </a>
                  .
                </p>
              </section>

              <section className={CLAUSE}>
                <h2 id="terms-3-h" className={CLAUSE_HEADING}>
                  3. No warranty on third-party content
                </h2>
                <p className="mt-3">
                  When you click an outbound link you leave our site, and the
                  destination operator is responsible for their own content. We
                  don’t warrant the accuracy, availability or fitness for
                  purpose of any third-party site.
                </p>
              </section>

              <section className={CLAUSE}>
                <h2 id="terms-4-h" className={CLAUSE_HEADING}>
                  4. Affiliate disclosure
                </h2>
                <p className="mt-3">
                  Every link that could earn us a commission carries a visible
                  disclosure before you click.
                </p>
              </section>

              <section className={CLAUSE}>
                <h2 id="terms-5-h" className={CLAUSE_HEADING}>
                  5. Australian Consumer Law
                </h2>
                <p className="mt-3">
                  The Competition and Consumer Act 2010 (Cth) Schedule 2 (the
                  Australian Consumer Law) provides statutory guarantees that
                  cannot be excluded, and nothing here excludes, restricts or
                  modifies them.
                </p>
                <p>
                  Where our publication is of a kind ordinarily acquired for
                  personal, domestic or household use, you may be entitled to a
                  replacement or refund for a major failure.
                </p>
              </section>

              <section className={CLAUSE}>
                <h2 id="terms-6-h" className={CLAUSE_HEADING}>
                  6. Intellectual property
                </h2>
                <p className="mt-3">
                  Our editorial copy is published under Creative Commons
                  Attribution 4.0 International (CC BY 4.0); reuse it with
                  attribution. Brand marks, logos and third-party photography
                  belong to their owners —{" "}
                  <Link href="/contact" className={TEXT_LINK}>
                    tell us
                  </Link>{" "}
                  about a credit error.
                </p>
              </section>

              <section className={CLAUSE}>
                <h2 id="terms-7-h" className={CLAUSE_HEADING}>
                  7. Reporting errors
                </h2>
                <p className="mt-3">
                  We correct errors promptly. Email{" "}
                  <a href="mailto:hello@mynoosaheads.com" className={TEXT_LINK}>
                    hello@mynoosaheads.com
                  </a>{" "}
                  with the page URL, the issue and, ideally, a public source
                  that supports the correction.
                </p>
              </section>

              <section className={CLAUSE}>
                <h2 id="terms-8-h" className={CLAUSE_HEADING}>
                  8. Changes to these terms
                </h2>
                <p className="mt-3">
                  This version is dated{" "}
                  <time dateTime="2026-12-04">4 December 2026</time>. Material
                  changes are noted at the top of this page for at least 30
                  days.
                </p>
              </section>

              <section className={CLAUSE}>
                <h2 id="terms-9-h" className={CLAUSE_HEADING}>
                  9. Contact
                </h2>
                <p className="mt-3">
                  Questions about these terms:{" "}
                  <a href="mailto:hello@mynoosaheads.com" className={TEXT_LINK}>
                    hello@mynoosaheads.com
                  </a>
                  .
                </p>
              </section>

              <div id="advertising-and-affiliate-links">
                <section className={CLAUSE}>
                  <h2 id="terms-10-h" className={CLAUSE_HEADING}>
                    10. Advertising
                  </h2>
                  {adsEnabled ? (
                    <p className="mt-3">
                      Display advertising is served by Google AdSense, and
                      every position is labelled{" "}
                      <strong>Advertisement</strong>.
                    </p>
                  ) : (
                    <p className="mt-3">
                      Advertising is not switched on: no advertising script
                      loads and no advertising space is shown. The rest of this
                      clause applies if we switch it on.
                    </p>
                  )}
                  <p>
                    We don’t choose the ads and we don’t endorse them.
                    Advertisers cannot buy coverage, and advertising revenue
                    doesn’t change what we publish or the price you pay.
                  </p>
                  <p>
                    Advertising here is subject to the Competition and Consumer
                    Act 2010 (Cth) Schedule 2, including its misleading or
                    deceptive conduct provisions.
                  </p>
                  <p>
                    <Link href="/contact" className={TEXT_LINK}>
                      Tell us
                    </Link>{" "}
                    about a misleading ad and we’ll pass it to Google. The ACCC
                    publishes guidance at{" "}
                    <a
                      href="https://www.accc.gov.au/consumers/advertising-and-promotions"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={TEXT_LINK}
                    >
                      accc.gov.au/consumers/advertising-and-promotions
                    </a>
                    .
                  </p>
                  <p>
                    Google and its advertising partners may set their own
                    cookies. What we do and don’t collect, and how to opt out,
                    is on the{" "}
                    <Link href="/privacy#advertising" className={TEXT_LINK}>
                      privacy policy
                    </Link>
                    .
                  </p>
                </section>

                <section className={CLAUSE}>
                  <h2 id="terms-11-h" className={CLAUSE_HEADING}>
                    11. Affiliate links, bookings and partner sites
                  </h2>
                  <p className="mt-3">
                    Some outbound links point to operators we list for your
                    convenience. We have no signed affiliate agreement with any
                    of them yet, so no link on this site earns us a commission
                    today.
                  </p>
                  <p>
                    Every link that could earn us a commission carries{" "}
                    <code className="font-mono text-caption">
                      rel=&quot;sponsored nofollow noopener&quot;
                    </code>{" "}
                    and sits next to a visible disclosure.
                  </p>
                  <p>
                    <strong>We are not a booking engine:</strong> we don’t take
                    bookings, hold rooms or quote prices. The search strip hands
                    your search to a partner, and availability, prices and
                    cancellation terms are theirs.
                  </p>
                  <p>
                    Editorial firewall: commercial relationships don’t
                    influence what we write, and we don’t accept payment for a
                    recommendation.
                  </p>
                </section>
              </div>
            </div>

            <aside className="v3-cat__aside">
              <div className="v3-panel">
                <p className="v3-panel__heading">Related</p>
                <ul className="v3-panel__list">
                  <li className="v3-panel__item">
                    <Link href="/privacy" className={TEXT_LINK}>
                      Privacy policy
                    </Link>
                  </li>
                  <li className="v3-panel__item">
                    <a
                      href="#advertising-and-affiliate-links"
                      className={TEXT_LINK}
                    >
                      Advertising &amp; affiliate terms
                    </a>
                  </li>
                  <li className="v3-panel__item">
                    <Link href="/about" className={TEXT_LINK}>
                      About {SITE.brand}
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
