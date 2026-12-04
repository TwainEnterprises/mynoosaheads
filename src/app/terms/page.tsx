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
            official safety advice. These terms are written in plain English,
            and they sit inside the Australian Consumer Law rather than trying
            to get around it.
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
                  {SITE.brand} is an independent online publication. It
                  provides editorial information about the Noosa shire and links
                  out to public data sources and accommodation operators. It is
                  not a booking engine, travel agent, or tour operator.
                </p>
              </section>

              <section className={CLAUSE}>
                <h2 id="terms-2-h" className={CLAUSE_HEADING}>
                  2. No warranty on live data
                </h2>
                <p className="mt-3">
                  The live data tiles on this site (surf, wind, tide, UV, sun
                  and moon) come from the Bureau of Meteorology and Open-Meteo.
                  We do our best to keep them accurate. We do not warrant that
                  the data is current, complete, or fit for any particular
                  purpose.{" "}
                  <strong>
                    Do not rely on this site for safety-critical decisions.
                  </strong>
                </p>
                <p>
                  For bar crossings, defer to the{" "}
                  <a
                    href="https://www.msq.qld.gov.au/Safety/Bar-crossings-and-coastal-conditions"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={TEXT_LINK}
                  >
                    MSQ bar crossings bulletin
                  </a>
                  . For coastal conditions, defer to the{" "}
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
                  When you click an outbound link, you leave our site. The
                  destination operator is responsible for the accuracy of their
                  own content. {SITE.brand} does not warrant the accuracy,
                  availability, or fitness for purpose of any third-party site
                  or service linked from this publication.
                </p>
              </section>

              <section className={CLAUSE}>
                <h2 id="terms-4-h" className={CLAUSE_HEADING}>
                  4. Affiliate disclosure
                </h2>
                <p className="mt-3">
                  Some links on this site point to operators we list for your
                  convenience. We have no signed affiliate agreement with any
                  of them yet, so no link on this site earns us a commission
                  today. The footer carries the full statement, including the
                  editorial firewall that protects the integrity of the
                  publication. The full terms for affiliate links, partner
                  bookings and display advertising are in{" "}
                  <a href="#advertising-and-affiliate-links" className={TEXT_LINK}>
                    clauses 10 and 11
                  </a>{" "}
                  below.
                </p>
              </section>

              <section className={CLAUSE}>
                <h2 id="terms-5-h" className={CLAUSE_HEADING}>
                  5. Australian Consumer Law
                </h2>
                <p className="mt-3">
                  The Competition and Consumer Act 2010 (Cth) Schedule 2 (the
                  Australian Consumer Law) provides statutory guarantees that
                  cannot be excluded. Nothing in these terms is intended to
                  exclude, restrict, or modify any such guarantee, or any
                  liability for failure to comply with one. Where our
                  publication is of a kind ordinarily acquired for personal,
                  domestic, or household use, you may be entitled to a
                  replacement or refund for a major failure.
                </p>
              </section>

              <section className={CLAUSE}>
                <h2 id="terms-6-h" className={CLAUSE_HEADING}>
                  6. Intellectual property
                </h2>
                <p className="mt-3">
                  The editorial copy on this site is published by {SITE.brand}{" "}
                  and is licensed under Creative Commons Attribution 4.0
                  International (CC BY 4.0). You may reuse the copy with
                  attribution. Brand marks, logos, and photography from third
                  parties are the property of their respective owners; see{" "}
                  <Link href="/contact" className={TEXT_LINK}>
                    the contact page
                  </Link>{" "}
                  for image-credit corrections.
                </p>
              </section>

              <section className={CLAUSE}>
                <h2 id="terms-7-h" className={CLAUSE_HEADING}>
                  7. Reporting errors
                </h2>
                <p className="mt-3">
                  We correct errors promptly when they’re reported. Please email{" "}
                  <a href="mailto:hello@mynoosaheads.com" className={TEXT_LINK}>
                    hello@mynoosaheads.com
                  </a>{" "}
                  with the page URL, the issue, and (ideally) a citation to a
                  public source that supports the correction.
                </p>
              </section>

              <section className={CLAUSE}>
                <h2 id="terms-8-h" className={CLAUSE_HEADING}>
                  8. Changes to these terms
                </h2>
                <p className="mt-3">
                  We may update these terms from time to time. This version is
                  dated{" "}
                  <time dateTime="2026-12-04">4 December 2026</time>. Material
                  changes will be noted at the top of this page for at least 30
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
                      This site carries display advertising served by Google
                      AdSense. Every ad position is labelled{" "}
                      <strong>Advertisement</strong>, and the space is set aside
                      before the page is drawn, so an ad can never be mistaken
                      for something we wrote.
                    </p>
                  ) : (
                    <p className="mt-3">
                      Advertising is not switched on at the moment: no
                      advertising script loads on this site and no advertising
                      space is shown. The rest of this clause applies if and
                      when advertising is switched on.
                    </p>
                  )}
                  <p>
                    We don’t choose which ads appear and we don’t endorse the
                    products or services advertised. Advertising is not
                    editorial: advertisers cannot buy coverage, and advertising
                    revenue doesn’t change what we publish or what we
                    recommend. It helps pay for the site, and it doesn’t change
                    the price you pay for anything.
                  </p>
                  <p>
                    Advertising on this site is subject to the Competition and
                    Consumer Act 2010 (Cth) Schedule 2 (the Australian Consumer
                    Law), including its misleading or deceptive conduct
                    provisions. If you think an ad shown here is misleading,
                    please{" "}
                    <Link href="/contact" className={TEXT_LINK}>
                      tell us
                    </Link>{" "}
                    and we will pass it to Google. The ACCC publishes general
                    guidance on advertising and promotions at{" "}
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
                    cookies when an ad is requested, and may use them to serve
                    ads based on your earlier visits to this site and to other
                    sites. We don’t control those cookies. What we do and don’t
                    collect, and how to opt out, is set out on the{" "}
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
                    Some outbound links on this site point to operators we
                    list for your convenience. We have no signed affiliate
                    agreement with any of them yet, so no link on this site earns
                    us a commission today. We tell you before you click, not
                    after: every link that could earn us a commission carries{" "}
                    <code className="font-mono text-caption">
                      rel=&quot;sponsored nofollow noopener&quot;
                    </code>{" "}
                    and sits next to a visible disclosure.
                  </p>
                  <p>
                    Where we have no agreement with an operator — which today is
                    every operator — the page says so and the link carries no
                    commission. We don’t imply a commercial relationship that
                    doesn’t exist.
                  </p>
                  <p>
                    <strong>We are not a booking engine.</strong> We don’t take
                    bookings, we don’t hold rooms, and we don’t quote prices.
                    The search strip on this site hands your search to a partner
                    site; availability, prices, cancellation terms and any
                    booking you make are the partner’s, shown live on their site,
                    and can change without notice. Clause 3 applies to every
                    partner site we link to.
                  </p>
                  <p>
                    Editorial firewall: commercial relationships don’t influence
                    what we write, and we don’t accept payment for a
                    recommendation.
                  </p>
                </section>
              </div>
            </div>

            <aside className="v3-cat__aside">
              <div className="v3-panel">
                <p className="v3-panel__heading">Defer to the authority</p>
                <ul className="v3-panel__list">
                  <li className="v3-panel__item">
                    <a
                      href="https://www.msq.qld.gov.au/Safety/Bar-crossings-and-coastal-conditions"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={TEXT_LINK}
                    >
                      MSQ bar crossings bulletin
                    </a>
                  </li>
                  <li className="v3-panel__item">
                    <a
                      href="https://www.bom.gov.au/qld/forecasts/coastal.shtml"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={TEXT_LINK}
                    >
                      BOM Capricornia–Hervey Bay forecast
                    </a>
                  </li>
                  <li className="v3-panel__item">
                    <a
                      href="https://parks.qld.gov.au/park-alerts"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={TEXT_LINK}
                    >
                      QPWS park alerts
                    </a>
                  </li>
                </ul>
              </div>

              <div className="v3-panel">
                <p className="v3-panel__heading">Reporting errors</p>
                <p className="v3-panel__note">
                  Send the page URL, the issue, and (ideally) a citation to a
                  public source that supports the correction.
                </p>
                <p className="v3-panel__note">
                  <a href="mailto:hello@mynoosaheads.com" className={TEXT_LINK}>
                    hello@mynoosaheads.com
                  </a>
                </p>
              </div>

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
