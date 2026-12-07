import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Byline } from "@/components/site/Byline";
import { PageShell } from "@/components/site/PageShell";
import { adsEnabled } from "@/data/commercial";
import { SITE } from "@/data/site";

/**
 * /terms — what this site is, and the rules it works to.
 *
 * Eleven clauses, each keeping the id it has always had (terms-1-h …
 * terms-11-h), so every link into this page still resolves. Clauses 10 and
 * 11 carry the advertising and affiliate policy in plain English, and
 * #advertising-and-affiliate-links wraps them.
 *
 * Clause 10 used to say that advertisers cannot buy coverage. That is false
 * the moment an enhanced listing is sold, so it now says what an advertiser
 * can buy and what they cannot, in both states of the site.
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

function Clause({ id, heading, children }: { id: string; heading: string; children: ReactNode }) {
  return (
    <div style={{ borderTop: "1px solid var(--v4-rule)", paddingBlock: "24px" }}>
      <h2 id={id} className="type-h2" style={{ marginBottom: "12px" }}>
        {heading}
      </h2>
      <div className="type-b3 stack-12">{children}</div>
    </div>
  );
}

function SubClause({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <div style={{ marginTop: "16px" }}>
      <h3 className="type-l1" style={{ marginBottom: "8px", color: "var(--v4-ink-soft)" }}>
        {heading}
      </h3>
      <div className="stack-12">{children}</div>
    </div>
  );
}

export default function TermsPage() {
  const adsOn = adsEnabled();

  return (
    <PageShell
      pattern="P03"
      kicker="The rules"
      title="Terms of use"
      standfirst={`${SITE.brand} is an editorial publication rather than a substitute for official safety advice. These terms sit inside the Australian Consumer Law instead of trying to get around it.`}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms of use" }]}
    >
      <section className="pat-list">
        <div className="page">
          <div className="page-text" style={{ paddingInline: 0 }}>
            <div style={{ marginBottom: "24px" }}>
              <Byline author={SITE.editor.name} checked="5 December 2026" />
            </div>
            <h2 id="terms-h" className="type-l1" style={{ marginBottom: "8px" }}>
              The terms
            </h2>

            <Clause id="terms-1-h" heading="1. What this site is">
              <p>
                {SITE.brand} is an independent online publication about the Noosa shire, linking out
                to public data sources and to operators. It is not a booking engine, a travel agent
                or a tour operator.
              </p>
            </Clause>

            <Clause id="terms-2-h" heading="2. No warranty on live data">
              <p>
                The live figures on the surf and weather page and the fishing page come from the
                Bureau of Meteorology and Open-Meteo. We do not warrant that the data is current,
                complete or fit for purpose, and you should not rely on this site for a
                safety-critical decision.
              </p>
              <p>
                For bar crossings defer to{" "}
                <a
                  className="link"
                  href="https://www.msq.qld.gov.au/Safety/Bar-crossings-and-coastal-conditions"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  the Marine Safety Queensland bulletin
                </a>
                , for coastal conditions to{" "}
                <a
                  className="link"
                  href="https://www.bom.gov.au/qld/forecasts/coastal.shtml"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  the BOM coastal forecast
                </a>
                , and for park closures to{" "}
                <a
                  className="link"
                  href="https://parks.qld.gov.au/park-alerts"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  the QPWS park alerts
                </a>
                .
              </p>
            </Clause>

            <Clause id="terms-3-h" heading="3. No warranty on third-party content">
              <p>
                When you click an outbound link you leave our site, and the destination operator is
                responsible for its own content. We do not warrant the accuracy, availability or
                fitness for purpose of any third-party site.
              </p>
            </Clause>

            <Clause id="terms-4-h" heading="4. Affiliate disclosure">
              <p>
                Every link that could earn us a commission carries a visible disclosure before you
                click, and the sentence names the partner.
              </p>
            </Clause>

            <Clause id="terms-5-h" heading="5. Australian Consumer Law">
              <p>
                The Competition and Consumer Act 2010 (Cth) Schedule 2, the Australian Consumer Law,
                provides statutory guarantees that cannot be excluded, and nothing here excludes,
                restricts or modifies them.
              </p>
              <p>
                Where our publication is of a kind ordinarily acquired for personal, domestic or
                household use, you may be entitled to a replacement or refund for a major failure.
              </p>
            </Clause>

            <Clause id="terms-6-h" heading="6. Intellectual property">
              <p>
                Our editorial copy is published under Creative Commons Attribution 4.0
                International (CC BY 4.0), and you may reuse it with attribution. Brand marks,
                logos and third-party photography belong to their owners, and every photograph here
                carries its photographer, its licence and a link to the file page.{" "}
                <a className="link" href="/contact">
                  Tell us
                </a>{" "}
                about a credit error.
              </p>
            </Clause>

            <Clause id="terms-7-h" heading="7. Reporting errors">
              <p>
                We correct errors promptly. Email{" "}
                <a className="link" href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </a>{" "}
                with the page address, the issue and, if you have one, a public source that supports
                the correction.
              </p>
            </Clause>

            <Clause id="terms-8-h" heading="8. Changes to these terms">
              <p>
                This version is dated <time dateTime="2026-12-05">5 December 2026</time>. Material
                changes are noted at the top of this page for at least 30 days.
              </p>
            </Clause>

            <Clause id="terms-9-h" heading="9. Contact">
              <p>
                Questions about these terms go to{" "}
                <a className="link" href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </a>
                .
              </p>
            </Clause>

            <div id="advertising-and-affiliate-links">
              <Clause id="terms-10-h" heading="10. Advertising">
                {adsOn ? (
                  <p>
                    Display advertising is served by Google AdSense, and every position is labelled
                    Advertisement. We do not choose the ads and we do not endorse them.
                  </p>
                ) : (
                  <p>
                    Advertising is not switched on: no advertising script loads and no advertising
                    space is shown. The rest of this clause applies if we switch it on.
                  </p>
                )}
                <p>
                  An advertiser cannot buy editorial coverage, a good review, a higher score or a
                  place in a guide. An operator can buy an enhanced listing, and that listing is
                  labelled Sponsored where it appears and never changes the order of an unpaid list.
                </p>
                <p>
                  Advertising here is subject to the Competition and Consumer Act 2010 (Cth)
                  Schedule 2, including its misleading or deceptive conduct provisions.{" "}
                  <a className="link" href="/contact">
                    Tell us
                  </a>{" "}
                  about a misleading ad and we will pass it to Google. The ACCC publishes guidance
                  at{" "}
                  <a
                    className="link"
                    href="https://www.accc.gov.au/consumers/advertising-and-promotions"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    accc.gov.au/consumers/advertising-and-promotions
                  </a>
                  .
                </p>
                <p>
                  Google and its advertising partners may set their own cookies. What we do and do
                  not collect, and how to opt out, is on the{" "}
                  <a className="link" href="/privacy#advertising">
                    privacy policy
                  </a>
                  .
                </p>
              </Clause>

              <Clause id="terms-11-h" heading="11. Affiliate links, bookings and partner sites">
                <p>
                  Some outbound links point to operators we list for your convenience. We have no
                  signed affiliate agreement with any of them yet, so no link on this site earns us
                  a commission today.
                </p>
                <p>
                  Every link that could earn us a commission carries{" "}
                  <code>rel=&quot;sponsored nofollow noopener&quot;</code> and sits next to a visible
                  disclosure.
                </p>
                <p>
                  We are not a booking engine. We do not take bookings, hold rooms or quote prices.
                  Availability, prices and cancellation terms belong to the operator.
                </p>

                <SubClause heading="How this site makes money">
                  <p>
                    Some links on this site may be paid. If you click one and buy something, we may
                    earn a commission, and your price is the same either way, because the operator
                    pays us out of its margin rather than out of your pocket.
                  </p>
                  <p>
                    We may also run a small number of display advertisements, and we may sell an
                    operator an enhanced listing on a category page. Each of those is labelled where
                    it appears.
                  </p>
                </SubClause>

                <SubClause heading="What that does and does not change">
                  <p>
                    It does not change what we write. We choose what to cover, we write it
                    ourselves, and we say when something is not worth your time. An operator cannot
                    buy a good review, a higher score or a place in a guide, and a review has to
                    reflect a genuinely held opinion.
                  </p>
                  <p>
                    It does change what we show you. An operator who pays for an enhanced listing
                    gets more photographs and a direct booking link, and that listing carries a
                    Sponsored label. If we were given something free, a stay or a meal or a tour, we
                    say so on the page where we describe it.
                  </p>
                  <p>
                    We publish no reader reviews and no comments, so there is nothing to moderate.
                    If that changes, the moderation policy appears here first.
                  </p>
                </SubClause>

                <SubClause heading="How to spot it">
                  <p>
                    <strong>Advertisement</strong> is a display ad. We do not choose the advertiser
                    and we do not endorse it.
                  </p>
                  <p>
                    <strong>Sponsored</strong> is a placement an operator paid for.
                  </p>
                  <p>
                    <strong>Affiliate link</strong> is a link that may earn us a commission, and
                    the sentence next to the link names the partner.
                  </p>
                  <p>
                    <strong>Paid content</strong> is an article an operator paid for, written to
                    their brief rather than ours.
                  </p>
                  <p>
                    Prices on this site are totals including tax, and are indicative. Always check
                    the operator&rsquo;s own page before you book.
                  </p>
                </SubClause>
              </Clause>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
