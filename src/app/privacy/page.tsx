import type { Metadata } from "next";
import Link from "next/link";
import { V2Hero } from "@/components/ui/v2";
import { HOMEPAGE_HERO } from "@/data/photos";
import { areAdsEnabled } from "../../lib/ads";
import "../../components/ui/v2/v2.css";

/**
 * /privacy — MSN-3200 monetisation rework.
 *
 * OWNER: dexter (monetisation lane).
 *
 * CONTENT CONTRACT: every clause of the previous page survives — same
 * headings, same wording where the facts have not changed, same
 * #spam-act-2003 anchor (the site footer links to it), same OAIC and Vercel
 * links, same 30-day change notice.
 *
 * WHAT CHANGED AND WHY: the site now carries a monetisation layer, so the
 * old absolute statements ("We do not set any first-party analytics or
 * advertising cookies", "no third-party tracking pixels") would be false the
 * moment advertising is switched on. The page is therefore written in two
 * states and picks the true one at render time from the environment:
 *
 *   - advertising OFF (no NEXT_PUBLIC_ADSENSE_CLIENT_ID): the old
 *     no-cookies, no-third-party-pixels language is still exactly true and
 *     is what renders.
 *   - advertising ON: the page says plainly that Google AdSense and its
 *     partners set their own advertising cookies, that we do not control or
 *     read them, and how to opt out.
 *
 * Nothing here is conditional on anything except the environment, so the
 * published policy can never overstate or understate what the site does.
 */

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "Privacy Act 1988 (Cth) compliant privacy policy for MyNoosaHeads: what we collect, what advertising and affiliate partners do when you click, and how to opt out.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy policy · MyNoosaHeads",
    description: "Privacy Act 1988 (Cth) compliant policy.",
    url: "/privacy",
    type: "article",
  },
};

export default function PrivacyPage() {
  const adsEnabled = areAdsEnabled();

  return (
    <div className="v2-root">
      <V2Hero
        imageSrc={HOMEPAGE_HERO.url}
        imageAlt={HOMEPAGE_HERO.caption}
        eyebrow="Privacy Act 1988 (Cth) compliant"
        titleLine="Privacy"
        titleLineAccent="policy"
        subtitle={
          adsEnabled
            ? "MyNoosaHeads does not collect your email address, does not operate a login, and does not run analytics of its own. Display advertising on this site is served by Google AdSense, which sets its own cookies. This page sets out exactly what that means under the Privacy Act 1988 (Cth) and the Australian Privacy Principles."
            : "MyNoosaHeads does not collect your email address, does not operate a login, and does not run analytics beyond the host-level metrics that come with hosting on Vercel. This page sets out what that means under the Privacy Act 1988 (Cth) and the Australian Privacy Principles."
        }
        flourish="Less data is better data."
        credit={
          <>
            {HOMEPAGE_HERO.caption} · Photo: {HOMEPAGE_HERO.author} /
            Wikimedia Commons · {HOMEPAGE_HERO.licence}
          </>
        }
        actions={
          <>
            <a className="v2-btn v2-btn--gold" href="#privacy-body">
              Read the policy
              <span className="v2-arrow" aria-hidden="true">
                →
              </span>
            </a>
            <Link className="v2-btn v2-btn--glass" href="/contact">
              Ask a question
            </Link>
          </>
        }
      />

      <section
        id="privacy-body"
        className="v2-band v2-band--light"
        aria-labelledby="privacy-h"
      >
        <div className="v2-container">
          <div className="v2-split">
            <div className="v2-prose">
              <h2 id="privacy-h" className="v2-h2">
                The policy
              </h2>

              <section style={{ marginTop: "2rem" }} aria-labelledby="privacy-1-h">
                <h2 id="privacy-1-h" className="v2-h2-sm">
                  What we collect
                </h2>
                <p>
                  <strong>Nothing directly.</strong> MyNoosaHeads does not run a
                  newsletter, does not operate a login, and does not have a
                  contact form that stores submissions. If you email us directly
                  at the address on the{" "}
                  <Link href="/contact">contact page</Link>, we hold your email
                  for as long as it takes to reply and then archive it with the
                  correspondence.
                </p>
              </section>

              <section style={{ marginTop: "2rem" }} aria-labelledby="privacy-2-h">
                <h2 id="privacy-2-h" className="v2-h2-sm">
                  What our host collects (Vercel)
                </h2>
                <p>
                  Our hosting provider, Vercel, collects the standard set of
                  access logs (request IP, user agent, URL, response code) for the
                  purpose of operating the platform. Vercel publishes its own
                  privacy policy; you can read it at{" "}
                  <a
                    href="https://vercel.com/legal/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    vercel.com/legal/privacy-policy
                  </a>
                  . We do not have visibility into your specific log entries; we
                  only see aggregate traffic in the Vercel dashboard.
                </p>
              </section>

              <section style={{ marginTop: "2rem" }} aria-labelledby="privacy-3-h">
                <h2 id="privacy-3-h" className="v2-h2-sm">
                  Cookies
                </h2>
                {adsEnabled ? (
                  <>
                    <p>
                      We do not set any first-party analytics cookies. Our host
                      may set strictly-necessary cookies (e.g. for routing and CDN
                      pinning).
                    </p>
                    <p>
                      Because advertising is switched on,{" "}
                      <strong>
                        Google AdSense and its advertising partners set their own
                        cookies
                      </strong>{" "}
                      when an ad is requested. Those cookies are used to serve
                      ads, to limit how often you see the same ad, and to serve
                      ads based on your prior visits to this site and to other
                      sites. We do not control those cookies, we cannot read
                      them, and we do not receive the personal information behind
                      them.
                    </p>
                    <p>
                      You can turn off personalised advertising in{" "}
                      <a
                        href="https://adssettings.google.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Google Ads Settings
                      </a>
                      , and you can block or delete cookies in your browser. We
                      do not use Google Analytics, the Facebook Pixel, or any
                      tracking pixel of our own.
                    </p>
                  </>
                ) : (
                  <p>
                    We do not set any first-party analytics or advertising
                    cookies. Our host may set strictly-necessary cookies (e.g.
                    for routing and CDN pinning). We do not use Google Analytics,
                    Facebook Pixel, or any third-party tracking pixels.
                  </p>
                )}
              </section>

              <section
                style={{ marginTop: "2rem" }}
                aria-labelledby="advertising"
              >
                {/* Anchored as #advertising so the affiliate rail and the
                    terms page can link straight to the advertising clause. */}
                <h2 id="advertising" className="v2-h2-sm">
                  Advertising
                </h2>
                {adsEnabled ? (
                  <>
                    <p>
                      This site carries display advertising served by Google
                      AdSense. Every ad unit is labelled{" "}
                      <strong>Advertisement</strong> and sits in a space that is
                      reserved before the page is drawn, so an ad can never be
                      mistaken for editorial content.
                    </p>
                    <p>
                      We do not choose which ads appear, we do not endorse the
                      products or services advertised, and advertisers cannot buy
                      editorial coverage. Advertising revenue helps fund the
                      publication; it does not change the price you pay for
                      anything, and it does not change what we publish.
                    </p>
                    <p>
                      Google explains how it uses data from sites that use its
                      services at{" "}
                      <a
                        href="https://policies.google.com/technologies/partner-sites"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        policies.google.com/technologies/partner-sites
                      </a>
                      , and the rules we are bound by are the{" "}
                      <a
                        href="https://support.google.com/adsense/answer/48182?hl=en"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        AdSense programme policies
                      </a>{" "}
                      and the{" "}
                      <a
                        href="https://support.google.com/adsense/answer/1346295?hl=en"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        ad placement policies
                      </a>
                      . If you would rather not see personalised ads, use{" "}
                      <a
                        href="https://adssettings.google.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Google Ads Settings
                      </a>{" "}
                      or block third-party cookies in your browser.
                    </p>
                  </>
                ) : (
                  <p>
                    Advertising is not currently switched on. No advertising
                    script is loaded on this site, no advertising cookie is set,
                    and no advertising space is shown. If we switch advertising
                    on, this page will be updated before it goes live and the
                    change will be noted here for at least 30 days.
                  </p>
                )}
              </section>

              <section style={{ marginTop: "2rem" }} aria-labelledby="privacy-4-h">
                <h2 id="privacy-4-h" className="v2-h2-sm">
                  Third-party services we link to
                </h2>
                <p>
                  When you click an outbound link — for example, to the Bureau of
                  Meteorology, QPWS, or Booking.com — you leave our site. The
                  operator of that destination is responsible for any data they
                  collect under their own privacy policy. We link to operators
                  that publish a clear policy; if you spot one that doesn’t,{" "}
                  <Link href="/contact">please tell us</Link>.
                </p>
              </section>

              <section style={{ marginTop: "2rem" }} aria-labelledby="privacy-5-h">
                <h2 id="privacy-5-h" className="v2-h2-sm">
                  Affiliate programmes
                </h2>
                <p>
                  Some links on the site are affiliate links (see the footer for
                  the full disclosure). Affiliate programmes may set their own
                  cookies on the destination site when you click through; we do
                  not see the contents of those cookies, only whether a click
                  resulted in a conversion for our account. The major programmes
                  we participate in publish their own cookie and privacy
                  statements (Booking.com, Stayz, Expedia, Airbnb).
                </p>
                <p>
                  Every monetised outbound link on this site carries{" "}
                  <code>rel=&quot;sponsored nofollow noopener&quot;</code> and a
                  visible disclosure before you click, in line with the
                  Competition and Consumer Act 2010 (Cth) Schedule 2 (the
                  Australian Consumer Law). Where we have no signed agreement
                  with an operator, the listing says plainly that the link
                  carries no commission.
                </p>
              </section>

              <section style={{ marginTop: "2rem" }} aria-labelledby="spam-act-2003">
                {/* The site footer links to /privacy#spam-act-2003 — the anchor
                    id must survive the rebuild. */}
                <h2 id="spam-act-2003" className="v2-h2-sm">
                  Spam Act 2003
                </h2>
                <p>
                  We do not send commercial electronic messages. There is no
                  newsletter, no marketing SMS, no push notifications. The Spam
                  Act 2003 (Cth) does not apply to the publication because we do
                  not solicit contact with you.
                </p>
              </section>

              <section style={{ marginTop: "2rem" }} aria-labelledby="privacy-7-h">
                <h2 id="privacy-7-h" className="v2-h2-sm">
                  Access and correction
                </h2>
                <p>
                  Under the Australian Privacy Principles, you have a right to
                  ask what personal information we hold about you and to correct
                  it if it is wrong. In practice, we hold only the email
                  correspondence you choose to send us. To make a request, email{" "}
                  <a href="mailto:hello@mynoosaheads.com">
                    hello@mynoosaheads.com
                  </a>{" "}
                  and we will respond within 30 days.
                </p>
              </section>

              <section style={{ marginTop: "2rem" }} aria-labelledby="privacy-8-h">
                <h2 id="privacy-8-h" className="v2-h2-sm">
                  Complaints
                </h2>
                <p>
                  If you have a privacy complaint, please email{" "}
                  <a href="mailto:hello@mynoosaheads.com">
                    hello@mynoosaheads.com
                  </a>{" "}
                  first. If you are not satisfied with our response, you can
                  complain to the Office of the Australian Information
                  Commissioner (OAIC) at{" "}
                  <a
                    href="https://www.oaic.gov.au/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    oaic.gov.au
                  </a>
                  .
                </p>
              </section>

              <section style={{ marginTop: "2rem" }} aria-labelledby="privacy-9-h">
                <h2 id="privacy-9-h" className="v2-h2-sm">
                  Changes to this policy
                </h2>
                <p>
                  We will update this policy if our practices change. The
                  current version is dated{" "}
                  <time dateTime="2026-12-04">4 December 2026</time>, when the
                  advertising and affiliate clauses above were added. Material
                  changes will be noted at the top of this page for at least 30
                  days.
                </p>
              </section>
            </div>

            <aside className="v2-split__media">
              <div className="v2-card">
                <p className="v2-card__label">In short</p>
                <ul className="v2-checklist" style={{ marginTop: "1rem" }}>
                  <li>No newsletter, no email capture</li>
                  <li>No login, no cookies of our own</li>
                  {adsEnabled ? (
                    <>
                      <li>AdSense sets its own advertising cookies</li>
                      <li>No analytics or tracking pixel of our own</li>
                    </>
                  ) : (
                    <li>No third-party tracking pixels</li>
                  )}
                  <li>Host-level metrics only</li>
                </ul>
              </div>

              <div className="v2-card" style={{ marginTop: "1.25rem" }}>
                <p className="v2-card__label">Related</p>
                <ul className="v2-checklist" style={{ marginTop: "1rem" }}>
                  <li>
                    <Link href="/terms" className="v2-prose-link">
                      Terms of use
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/terms#advertising-and-affiliate-links"
                      className="v2-prose-link"
                    >
                      Advertising &amp; affiliate terms
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="v2-prose-link">
                      About MyNoosaHeads
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="v2-prose-link">
                      Contact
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
