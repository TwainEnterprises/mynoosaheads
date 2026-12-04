import type { Metadata } from "next";
import Link from "next/link";
import { V2Hero } from "@/components/ui/v2";
import { HOMEPAGE_HERO } from "@/data/photos";
import { areAdsEnabled } from "../../lib/ads";
import "../../components/ui/v2/v2.css";

/**
 * /terms — MSN-3101 v2 rebuild.
 *
 * CONTENT CONTRACT: all nine numbered clauses — their headings and every
 * paragraph — are carried across from the v1 page verbatim, including the
 * bold "Do not rely on this site for safety-critical decisions" warning,
 * the MSQ / BOM / QPWS links, the ACCC wording, the CC BY 4.0 licence
 * wording, the dated terms line and the contact line. The affiliate
 * disclosure paragraph is unchanged. Only the presentation layer changed.
 *
 * MSN-3200 (monetisation lane): clauses 10 and 11 were ADDED for the
 * advertising and affiliate layer, and clauses 4 and 8 were extended to point
 * at them. Nothing was renumbered, so every existing clause id
 * (terms-1-h … terms-9-h) still resolves. The new clauses sit inside
 * #advertising-and-affiliate-links, which the affiliate rail and the booking
 * bar link to. Clause 10 states the truth in both states of the environment:
 * with no AdSense client id configured the site carries no advertising, and
 * the clause says so.
 */

export const metadata: Metadata = {
  title: "Terms of use",
  description:
    "Terms of use for MyNoosaHeads. ACCC-compliant disclaimers, no warranty on live data, and how to report errors.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms of use · MyNoosaHeads",
    description: "ACCC-compliant terms of use.",
    url: "/terms",
    type: "article",
  },
};

export default function TermsPage() {
  const adsEnabled = areAdsEnabled();

  return (
    <div className="v2-root">
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <V2Hero
        imageSrc={HOMEPAGE_HERO.url}
        imageAlt={HOMEPAGE_HERO.caption}
        eyebrow="Terms of use"
        titleLine="Use this guide"
        titleLineAccent="carefully."
        subtitle="MyNoosaHeads is an editorial publication, not a substitute for official safety advice. The terms below are written to be plain-English and Australian Consumer Law compliant."
        flourish="Information is free; safety is your call."
        credit={
          <>
            {HOMEPAGE_HERO.caption} · Photo: {HOMEPAGE_HERO.author} /
            Wikimedia Commons · {HOMEPAGE_HERO.licence}
          </>
        }
        actions={
          <>
            <a className="v2-btn v2-btn--gold" href="#terms-body">
              Read the terms
              <span className="v2-arrow" aria-hidden="true">
                →
              </span>
            </a>
            <Link className="v2-btn v2-btn--glass" href="/contact">
              Report an error
            </Link>
          </>
        }
      />

      {/* ── Clauses ──────────────────────────────────────────────────── */}
      <section
        id="terms-body"
        className="v2-band v2-band--light"
        aria-labelledby="terms-h"
      >
        <div className="v2-container">
          <div className="v2-split">
            <div className="v2-prose">
              <h2 id="terms-h" className="v2-h2">
                The terms
              </h2>

              <section style={{ marginTop: "2rem" }} aria-labelledby="terms-1-h">
                <h2 id="terms-1-h" className="v2-h2-sm">
                  1. What this site is
                </h2>
                <p>
                  MyNoosaHeads is an independent online publication. It
                  provides editorial information about the Noosa shire and
                  links out to public data sources and accommodation
                  operators. It is not a booking engine, travel agent, or tour
                  operator.
                </p>
              </section>

              <section style={{ marginTop: "2rem" }} aria-labelledby="terms-2-h">
                <h2 id="terms-2-h" className="v2-h2-sm">
                  2. No warranty on live data
                </h2>
                <p>
                  The live data tiles on this site (surf, wind, tide, UV, sun
                  and moon) are pulled from the Bureau of Meteorology and
                  Open-Meteo at build and request time. We do our best to keep
                  them accurate. We do not warrant that the data is current,
                  complete, or fit for any particular purpose.{" "}
                  <strong>Do not rely on this site for safety-critical decisions.</strong>
                </p>
                <p>
                  For bar crossings, defer to the{" "}
                  <a
                    href="https://www.msq.qld.gov.au/Safety/Bar-crossings-and-coastal-conditions"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    MSQ bar crossings bulletin
                  </a>
                  . For coastal conditions, defer to the{" "}
                  <a
                    href="https://www.bom.gov.au/qld/forecasts/coastal.shtml"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    BOM Capricornia–Hervey Bay forecast
                  </a>
                  . For park closures, defer to{" "}
                  <a
                    href="https://parks.qld.gov.au/park-alerts"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    QPWS park alerts
                  </a>
                  .
                </p>
              </section>

              <section style={{ marginTop: "2rem" }} aria-labelledby="terms-3-h">
                <h2 id="terms-3-h" className="v2-h2-sm">
                  3. No warranty on third-party content
                </h2>
                <p>
                  When you click an outbound link, you leave our site. The
                  destination operator is responsible for the accuracy of their
                  own content. MyNoosaHeads does not warrant the accuracy,
                  availability, or fitness for purpose of any third-party site
                  or service linked from this publication.
                </p>
              </section>

              <section style={{ marginTop: "2rem" }} aria-labelledby="terms-4-h">
                <h2 id="terms-4-h" className="v2-h2-sm">
                  4. Affiliate disclosure
                </h2>
                <p>
                  Some links on this site are affiliate links. We earn a
                  commission if you complete a qualifying action after clicking.
                  See the footer for the full statement on the programmes we
                  participate in and the editorial firewall that protects the
                  integrity of the publication. The full terms for affiliate
                  links, partner bookings and display advertising are in{" "}
                  <a href="#advertising-and-affiliate-links">
                    clauses 10 and 11
                  </a>{" "}
                  below.
                </p>
              </section>

              <section style={{ marginTop: "2rem" }} aria-labelledby="terms-5-h">
                <h2 id="terms-5-h" className="v2-h2-sm">
                  5. Australian Consumer Law
                </h2>
                <p>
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

              <section style={{ marginTop: "2rem" }} aria-labelledby="terms-6-h">
                <h2 id="terms-6-h" className="v2-h2-sm">
                  6. Intellectual property
                </h2>
                <p>
                  The editorial copy on this site is published by MyNoosaHeads
                  and is licensed under Creative Commons Attribution 4.0
                  International (CC BY 4.0). You may reuse the copy with
                  attribution. Brand marks, logos, and photography from third
                  parties are the property of their respective owners; see{" "}
                  <Link href="/contact">the contact page</Link> for image-credit
                  corrections.
                </p>
              </section>

              <section style={{ marginTop: "2rem" }} aria-labelledby="terms-7-h">
                <h2 id="terms-7-h" className="v2-h2-sm">
                  7. Reporting errors
                </h2>
                <p>
                  We correct errors promptly when they’re reported. Please
                  email{" "}
                  <a href="mailto:hello@mynoosaheads.com">
                    hello@mynoosaheads.com
                  </a>{" "}
                  with the page URL, the issue, and (ideally) a citation to a
                  public source that supports the correction.
                </p>
              </section>

              <section style={{ marginTop: "2rem" }} aria-labelledby="terms-8-h">
                <h2 id="terms-8-h" className="v2-h2-sm">
                  8. Changes to these terms
                </h2>
                <p>
                  We may update these terms from time to time. The current
                  version is dated{" "}
                  <time dateTime="2026-12-04">4 December 2026</time>, when
                  clauses 10 and 11 (advertising, affiliate links and partner
                  bookings) were added. Material changes will be noted at the
                  top of this page for at least 30 days.
                </p>
              </section>

              <section style={{ marginTop: "2rem" }} aria-labelledby="terms-9-h">
                <h2 id="terms-9-h" className="v2-h2-sm">
                  9. Contact
                </h2>
                <p>
                  Questions about these terms:{" "}
                  <a href="mailto:hello@mynoosaheads.com">
                    hello@mynoosaheads.com
                  </a>
                  .
                </p>
              </section>

              <div id="advertising-and-affiliate-links">
                <section
                  style={{ marginTop: "2rem" }}
                  aria-labelledby="terms-10-h"
                >
                  <h2 id="terms-10-h" className="v2-h2-sm">
                    10. Advertising
                  </h2>
                  {adsEnabled ? (
                    <p>
                      This site carries display advertising served by Google
                      AdSense. Every ad unit is labelled{" "}
                      <strong>Advertisement</strong> and sits in a space that
                      is reserved before the page is drawn, so an ad can never
                      be mistaken for editorial content.
                    </p>
                  ) : (
                    <p>
                      Advertising is not currently switched on: no advertising
                      script is loaded on this site and no advertising space is
                      shown. The terms below apply if and when advertising is
                      switched on.
                    </p>
                  )}
                  <p>
                    We do not choose which ads appear and we do not endorse the
                    products or services advertised. Advertising is not
                    editorial content: advertisers cannot buy coverage, and
                    advertising revenue does not change what we publish or what
                    we recommend. Advertising revenue helps fund the
                    publication and does not change the price you pay for
                    anything.
                  </p>
                  <p>
                    Advertising on this site is subject to the Competition and
                    Consumer Act 2010 (Cth) Schedule 2 (the Australian Consumer
                    Law), including its misleading or deceptive conduct
                    provisions. If you think an ad shown here is misleading,
                    please <Link href="/contact">tell us</Link> and we will pass
                    it to Google. The ACCC publishes general guidance on
                    advertising and promotions at{" "}
                    <a
                      href="https://www.accc.gov.au/consumers/advertising-and-promotions"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      accc.gov.au/consumers/advertising-and-promotions
                    </a>
                    .
                  </p>
                  <p>
                    Google and its advertising partners may set their own
                    cookies when an ad is requested, and may use them to serve
                    ads based on your prior visits to this site and to other
                    sites. We do not control those cookies. What we do and do
                    not collect, and how to opt out, is set out on the{" "}
                    <Link href="/privacy#advertising">privacy policy</Link>.
                  </p>
                </section>

                <section
                  style={{ marginTop: "2rem" }}
                  aria-labelledby="terms-11-h"
                >
                  <h2 id="terms-11-h" className="v2-h2-sm">
                    11. Affiliate links, bookings and partner sites
                  </h2>
                  <p>
                    Some outbound links on this site are affiliate links. If
                    you complete a qualifying booking or purchase after
                    clicking one, we may earn a commission at no extra cost to
                    you. The commercial connection is disclosed before you
                    click, not after: every monetised link carries{" "}
                    <code>rel=&quot;sponsored nofollow noopener&quot;</code> and
                    sits next to a visible disclosure.
                  </p>
                  <p>
                    Where we have no signed agreement with an operator, the
                    listing says so and the link carries no commission. We do
                    not imply a commercial relationship that does not exist.
                  </p>
                  <p>
                    <strong>We are not a booking engine.</strong> We do not
                    take bookings, hold inventory, or quote prices. The search
                    bar on this site hands your search to a partner site;
                    availability, prices, cancellation terms and any booking
                    you make are the partner’s, shown live on their site, and
                    can change without notice. Clause 3 applies to every
                    partner site we link to.
                  </p>
                  <p>
                    Editorial firewall: commercial relationships do not
                    influence the editorial content, and we do not accept
                    payment for a recommendation.
                  </p>
                </section>
              </div>
            </div>

            <aside className="v2-split__media">
              <div className="v2-card">
                <p className="v2-card__label">Defer to the authority</p>
                <ul className="v2-checklist" style={{ marginTop: "1rem" }}>
                  <li>
                    <a
                      href="https://www.msq.qld.gov.au/Safety/Bar-crossings-and-coastal-conditions"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="v2-prose-link"
                    >
                      MSQ bar crossings bulletin
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.bom.gov.au/qld/forecasts/coastal.shtml"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="v2-prose-link"
                    >
                      BOM Capricornia–Hervey Bay forecast
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://parks.qld.gov.au/park-alerts"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="v2-prose-link"
                    >
                      QPWS park alerts
                    </a>
                  </li>
                </ul>
              </div>

              <div className="v2-card" style={{ marginTop: "1.25rem" }}>
                <p className="v2-card__label">Reporting errors</p>
                <p className="v2-card__body" style={{ marginTop: "0.85rem" }}>
                  Send the page URL, the issue, and (ideally) a citation to a
                  public source that supports the correction.
                </p>
                <p style={{ marginTop: "1.1rem" }}>
                  <a
                    className="v2-btn v2-btn--outline v2-btn--sm"
                    href="mailto:hello@mynoosaheads.com"
                  >
                    hello@mynoosaheads.com
                  </a>
                </p>
              </div>

              <div className="v2-card" style={{ marginTop: "1.25rem" }}>
                <p className="v2-card__label">Related</p>
                <ul className="v2-checklist" style={{ marginTop: "1rem" }}>
                  <li>
                    <Link href="/privacy" className="v2-prose-link">
                      Privacy policy
                    </Link>
                  </li>
                  <li>
                    <a
                      href="#advertising-and-affiliate-links"
                      className="v2-prose-link"
                    >
                      Advertising &amp; affiliate terms
                    </a>
                  </li>
                  <li>
                    <Link href="/about" className="v2-prose-link">
                      About MyNoosaHeads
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
