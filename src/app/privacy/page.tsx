import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/data/site";
import { areAdsEnabled } from "../../lib/ads";

/**
 * /privacy
 *
 * Written in two states and rendered from the environment, so the published
 * policy can never overstate or understate what the site does:
 *
 *   - advertising OFF (no NEXT_PUBLIC_ADSENSE_CLIENT_ID): no advertising
 *     script is loaded, no advertising cookie is set, and the no-cookies,
 *     no-third-party-pixels wording is exactly true.
 *   - advertising ON: Google AdSense and its partners set their own cookies;
 *     we neither control nor read them, and the page says how to opt out.
 *
 * Anchor ids are part of the contract with the rest of the site:
 * #advertising (linked from the partner column and the terms page) and
 * #spam-act-2003 (linked from the footer).
 */

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `Privacy policy for ${SITE.brand}: what we collect, what advertising and affiliate partners do when you click, and how to opt out. Written for the Privacy Act 1988 (Cth).`,
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: `Privacy policy · ${SITE.brand}`,
    description: "What we collect, what our partners do when you click, and how to opt out.",
    url: "/privacy",
    type: "article",
  },
};

const CLAUSE_HEADING =
  "font-body text-body font-semibold uppercase tracking-[0.16em] text-ink-900";

const TEXT_LINK =
  "text-eucalyptus-800 underline decoration-eucalyptus-300 underline-offset-4 transition hover:text-eucalyptus-900 hover:decoration-eucalyptus-600";

export default function PrivacyPage() {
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
            <span>Privacy policy</span>
          </nav>

          <h1 className="mt-5 font-body text-display-md font-semibold uppercase tracking-[0.14em] text-ink-900">
            Privacy policy
          </h1>

          <p className="v3-lede mt-5">
            {adsEnabled
              ? "We don’t run a newsletter, we don’t have a login, and we don’t run analytics of our own. Advertising on this site is served by Google AdSense, which sets its own cookies. Here is exactly what that means."
              : "We don’t run a newsletter, we don’t have a login, and we don’t run analytics beyond the numbers our hosting provider gives us. Here is what we hold, and what we don’t."}
          </p>
        </div>
      </header>

      <section id="privacy-body" className="v3-section v3-section--tight">
        <div className="v3-container">
          <div className="v3-cat__layout">
            <div className="v3-cat__prose">
              <section className="mt-8 border-t border-paper-200 pt-8 first:mt-0 first:border-t-0 first:pt-0">
                <h2 id="privacy-1-h" className={CLAUSE_HEADING}>
                  What we collect
                </h2>
                <p className="mt-3">
                  <strong>Nothing directly.</strong> There is no newsletter, no
                  login, and no contact form that stores what you send. If you
                  email us at the address on the{" "}
                  <Link href="/contact" className={TEXT_LINK}>
                    contact page
                  </Link>
                  , we keep your email for as long as it takes to reply and then
                  file it with the correspondence.
                </p>
              </section>

              <section className="mt-8 border-t border-paper-200 pt-8">
                <h2 id="privacy-2-h" className={CLAUSE_HEADING}>
                  What our hosting provider collects
                </h2>
                <p className="mt-3">
                  Our hosting provider, Vercel, keeps the access logs a web host
                  needs to run the service: the request IP, the browser, the
                  page requested and the response code. Vercel publishes its own
                  privacy policy at{" "}
                  <a
                    href="https://vercel.com/legal/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={TEXT_LINK}
                  >
                    vercel.com/legal/privacy-policy
                  </a>
                  . We don’t see your individual log entries; we only see
                  aggregate traffic.
                </p>
              </section>

              <section className="mt-8 border-t border-paper-200 pt-8">
                <h2 id="privacy-3-h" className={CLAUSE_HEADING}>
                  Cookies
                </h2>
                {adsEnabled ? (
                  <>
                    <p className="mt-3">
                      We set no analytics cookies of our own. Our host may set
                      the strictly-necessary ones a content delivery network
                      needs to route a request.
                    </p>
                    <p>
                      Because advertising is switched on,{" "}
                      <strong>
                        Google AdSense and its advertising partners set their
                        own cookies
                      </strong>{" "}
                      when an ad is requested. Those cookies are used to serve
                      ads, to limit how often you see the same one, and to serve
                      ads based on your earlier visits to this site and to other
                      sites. We don’t control those cookies, we can’t read them,
                      and we don’t receive the personal information behind them.
                    </p>
                    <p>
                      You can turn off personalised advertising in{" "}
                      <a
                        href="https://adssettings.google.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={TEXT_LINK}
                      >
                        Google Ads Settings
                      </a>
                      , and you can block or delete cookies in your browser. We
                      don’t use Google Analytics, the Facebook Pixel, or a
                      tracking pixel of our own.
                    </p>
                  </>
                ) : (
                  <p className="mt-3">
                    We set no analytics or advertising cookies. Our host may set
                    the strictly-necessary ones a content delivery network needs
                    to route a request. We don’t use Google Analytics, the
                    Facebook Pixel, or any third-party tracking pixel.
                  </p>
                )}
              </section>

              <section className="mt-8 border-t border-paper-200 pt-8">
                {/* #advertising is linked from the partner column and /terms. */}
                <h2 id="advertising" className={CLAUSE_HEADING}>
                  Advertising
                </h2>
                {adsEnabled ? (
                  <>
                    <p className="mt-3">
                      This site carries display advertising served by Google
                      AdSense. Every ad position is labelled{" "}
                      <strong>Advertisement</strong>, and the space is set aside
                      before the page is drawn, so an ad can never be mistaken
                      for something we wrote.
                    </p>
                    <p>
                      We don’t choose which ads appear and we don’t endorse the
                      products or services advertised. Advertisers cannot buy
                      editorial coverage. Advertising revenue helps pay for the
                      site; it doesn’t change the price you pay for anything, and
                      it doesn’t change what we publish.
                    </p>
                    <p>
                      Google explains how it uses data from sites that use its
                      services at{" "}
                      <a
                        href="https://policies.google.com/technologies/partner-sites"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={TEXT_LINK}
                      >
                        policies.google.com/technologies/partner-sites
                      </a>
                      , and the rules we work to are the{" "}
                      <a
                        href="https://support.google.com/adsense/answer/48182?hl=en"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={TEXT_LINK}
                      >
                        AdSense programme policies
                      </a>{" "}
                      and the{" "}
                      <a
                        href="https://support.google.com/adsense/answer/1346295?hl=en"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={TEXT_LINK}
                      >
                        ad placement policies
                      </a>
                      . If you would rather not see personalised ads, use{" "}
                      <a
                        href="https://adssettings.google.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={TEXT_LINK}
                      >
                        Google Ads Settings
                      </a>{" "}
                      or block third-party cookies in your browser.
                    </p>
                  </>
                ) : (
                  <p className="mt-3">
                    Advertising is not switched on at the moment. No advertising
                    script loads on this site, no advertising cookie is set, and
                    no advertising space is shown. If we switch advertising on,
                    this page will be updated first and the change will be noted
                    here for at least 30 days.
                  </p>
                )}
              </section>

              <section className="mt-8 border-t border-paper-200 pt-8">
                <h2 id="privacy-4-h" className={CLAUSE_HEADING}>
                  Third-party services we link to
                </h2>
                <p className="mt-3">
                  When you follow a link off this site — to the Bureau of
                  Meteorology, to QPWS, to a booking site — you leave us.
                  Whoever runs that site is responsible for what they collect,
                  under their own privacy policy. We link to operators that
                  publish a clear policy; if you find one that doesn’t,{" "}
                  <Link href="/contact" className={TEXT_LINK}>
                    please tell us
                  </Link>
                  .
                </p>
              </section>

              <section className="mt-8 border-t border-paper-200 pt-8">
                <h2 id="privacy-5-h" className={CLAUSE_HEADING}>
                  Affiliate programmes
                </h2>
                <p className="mt-3">
                  Some links here point to operators we list for your
                  convenience, and the full statement is in the footer. We have
                  no signed affiliate agreement with any of them yet, so no
                  link here earns us a commission, and we do not track whether a
                  click later turned into a booking. If you click through, the
                  destination site may set its own cookies — those cookies are
                  the destination’s, not ours, and we cannot see what is in
                  them.
                </p>
                <p>
                  Every link that could earn us a commission is marked up so
                  search engines and your browser know it is a commercial link (
                  <code className="font-mono text-caption">
                    rel=&quot;sponsored nofollow noopener&quot;
                  </code>
                  ), and the disclosure appears before you click, in line with
                  the Competition and Consumer Act 2010 (Cth) Schedule 2 (the
                  Australian Consumer Law). Where we have no agreement with an
                  operator, the page says plainly that the link carries no
                  commission. Today that is every operator we link to.
                </p>
              </section>

              <section className="mt-8 border-t border-paper-200 pt-8">
                {/* #spam-act-2003 is linked from the site footer. */}
                <h2 id="spam-act-2003" className={CLAUSE_HEADING}>
                  Spam Act 2003
                </h2>
                <p className="mt-3">
                  We don’t send commercial electronic messages. No newsletter,
                  no marketing SMS, no push notifications. The Spam Act 2003
                  (Cth) doesn’t apply to us because we don’t solicit contact with
                  you.
                </p>
              </section>

              <section className="mt-8 border-t border-paper-200 pt-8">
                <h2 id="privacy-7-h" className={CLAUSE_HEADING}>
                  Access and correction
                </h2>
                <p className="mt-3">
                  Under the Privacy Act 1988 (Cth) and the Australian Privacy
                  Principles you can ask what personal information we hold
                  about you, and ask us to correct it if it is wrong. In
                  practice we hold only the email correspondence you choose to
                  send. Email{" "}
                  <a href="mailto:hello@mynoosaheads.com" className={TEXT_LINK}>
                    hello@mynoosaheads.com
                  </a>{" "}
                  and we will reply within 30 days.
                </p>
              </section>

              <section className="mt-8 border-t border-paper-200 pt-8">
                <h2 id="privacy-8-h" className={CLAUSE_HEADING}>
                  Complaints
                </h2>
                <p className="mt-3">
                  If you have a privacy complaint, please email{" "}
                  <a href="mailto:hello@mynoosaheads.com" className={TEXT_LINK}>
                    hello@mynoosaheads.com
                  </a>{" "}
                  first. If our answer doesn’t satisfy you, you can complain to
                  the Office of the Australian Information Commissioner at{" "}
                  <a
                    href="https://www.oaic.gov.au/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={TEXT_LINK}
                  >
                    oaic.gov.au
                  </a>
                  .
                </p>
              </section>

              <section className="mt-8 border-t border-paper-200 pt-8">
                <h2 id="privacy-9-h" className={CLAUSE_HEADING}>
                  Changes to this policy
                </h2>
                <p className="mt-3">
                  We will update this policy if our practices change. This
                  version is dated{" "}
                  <time dateTime="2026-12-04">4 December 2026</time>. Material
                  changes will be noted at the top of this page for at least 30
                  days.
                </p>
              </section>
            </div>

            <aside className="v3-cat__aside">
              <div className="v3-panel">
                <p className="v3-panel__heading">In short</p>
                <ul className="v3-panel__list">
                  <li className="v3-panel__item">
                    No newsletter, no email capture
                  </li>
                  <li className="v3-panel__item">
                    No login, no cookies of our own
                  </li>
                  {adsEnabled ? (
                    <>
                      <li className="v3-panel__item">
                        AdSense sets its own advertising cookies
                      </li>
                      <li className="v3-panel__item">
                        No analytics or tracking pixel of our own
                      </li>
                    </>
                  ) : (
                    <li className="v3-panel__item">
                      No third-party tracking pixels
                    </li>
                  )}
                  <li className="v3-panel__item">Host-level metrics only</li>
                </ul>
              </div>

              <div className="v3-panel">
                <p className="v3-panel__heading">Related</p>
                <ul className="v3-panel__list">
                  <li className="v3-panel__item">
                    <Link href="/terms" className={TEXT_LINK}>
                      Terms of use
                    </Link>
                  </li>
                  <li className="v3-panel__item">
                    <Link
                      href="/terms#advertising-and-affiliate-links"
                      className={TEXT_LINK}
                    >
                      Advertising &amp; affiliate terms
                    </Link>
                  </li>
                  <li className="v3-panel__item">
                    <Link href="/about" className={TEXT_LINK}>
                      About {SITE.brand}
                    </Link>
                  </li>
                  <li className="v3-panel__item">
                    <Link href="/contact" className={TEXT_LINK}>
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
