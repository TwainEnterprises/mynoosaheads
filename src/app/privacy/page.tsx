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
  description: `Privacy policy for ${SITE.brand}: what we collect, what advertising and affiliate partners do when you click, and how to opt out.`,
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
              ? "No newsletter, no login, no analytics of our own. Advertising is served by Google AdSense, which sets its own cookies."
              : "No newsletter, no login, no analytics beyond our host’s numbers. Here is what we hold, and what we don’t."}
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
                  <strong>Nothing directly.</strong> No form stores what
                  you send; email the address on the{" "}
                  <Link href="/contact" className={TEXT_LINK}>
                    contact page
                  </Link>{" "}
                  and we keep your message until we have replied.
                </p>
              </section>

              <section className="mt-8 border-t border-paper-200 pt-8">
                <h2 id="privacy-2-h" className={CLAUSE_HEADING}>
                  What our hosting provider collects
                </h2>
                <p className="mt-3">
                  Vercel keeps the access logs a host needs: request IP,
                  browser, page requested and response code. We see aggregate
                  traffic only, and Vercel publishes its own policy at{" "}
                  <a
                    href="https://vercel.com/legal/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={TEXT_LINK}
                  >
                    vercel.com/legal/privacy-policy
                  </a>
                  .
                </p>
              </section>

              <section className="mt-8 border-t border-paper-200 pt-8">
                <h2 id="privacy-3-h" className={CLAUSE_HEADING}>
                  Cookies
                </h2>
                {adsEnabled ? (
                  <>
                    <p className="mt-3">
                      We set no analytics cookies. Our host may set the
                      strictly necessary ones a content delivery network needs
                      to route a request.
                    </p>
                    <p>
                      <strong>
                        Google AdSense and its advertising partners set their
                        own cookies
                      </strong>{" "}
                      to serve ads, limit repeats and personalise from your
                      earlier visits. We can’t read them.
                    </p>
                    <p>
                      Turn off personalised ads in{" "}
                      <a
                        href="https://adssettings.google.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={TEXT_LINK}
                      >
                        Google Ads Settings
                      </a>
                      , or block cookies in your browser.
                    </p>
                  </>
                ) : (
                  <p className="mt-3">
                    We set no analytics or advertising cookies, and no
                    third-party tracking pixel. Our host may set the strictly
                    necessary ones a content delivery network needs to route a
                    request.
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
                      Display advertising is served by Google AdSense, and
                      every position is labelled <strong>Advertisement</strong>.
                    </p>
                    <p>
                      We don’t choose the ads and we don’t endorse them.
                      Advertisers cannot buy editorial coverage.
                    </p>
                    <p>
                      Google explains how it uses data from partner sites at{" "}
                      <a
                        href="https://policies.google.com/technologies/partner-sites"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={TEXT_LINK}
                      >
                        policies.google.com/technologies/partner-sites
                      </a>
                      .
                    </p>
                  </>
                ) : (
                  <p className="mt-3">
                    Advertising is not switched on: no advertising script
                    loads and no advertising space is shown. If we switch it on,
                    this page changes first and the change is noted here for at
                    least 30 days.
                  </p>
                )}
              </section>

              <section className="mt-8 border-t border-paper-200 pt-8">
                <h2 id="privacy-4-h" className={CLAUSE_HEADING}>
                  Third-party services we link to
                </h2>
                <p className="mt-3">
                  When you follow a link off this site, that operator’s privacy
                  policy applies, not ours.{" "}
                  <Link href="/contact" className={TEXT_LINK}>
                    Tell us
                  </Link>{" "}
                  if one publishes no clear policy.
                </p>
              </section>

              <section className="mt-8 border-t border-paper-200 pt-8">
                <h2 id="privacy-5-h" className={CLAUSE_HEADING}>
                  Affiliate programmes
                </h2>
                <p className="mt-3">
                  Some links point to operators we list for your convenience.
                  We have no signed affiliate agreement yet, so no link earns us
                  a commission, and we don’t track what a click becomes.
                </p>
                <p>
                  Every link that could earn us a commission carries{" "}
                  <code className="font-mono text-caption">
                    rel=&quot;sponsored nofollow noopener&quot;
                  </code>{" "}
                  and a visible disclosure before you click, in line with the
                  Competition and Consumer Act 2010 (Cth) Schedule 2 (the
                  Australian Consumer Law).
                </p>
              </section>

              <section className="mt-8 border-t border-paper-200 pt-8">
                {/* #spam-act-2003 is linked from the site footer. */}
                <h2 id="spam-act-2003" className={CLAUSE_HEADING}>
                  Spam Act 2003
                </h2>
                <p className="mt-3">
                  We send no commercial electronic messages — no newsletter,
                  no marketing SMS — so the Spam Act 2003 (Cth) doesn’t apply
                  to us.
                </p>
              </section>

              <section className="mt-8 border-t border-paper-200 pt-8">
                <h2 id="privacy-7-h" className={CLAUSE_HEADING}>
                  Access and correction
                </h2>
                <p className="mt-3">
                  Under the Privacy Act 1988 (Cth) and the Australian Privacy
                  Principles you can ask what personal information we hold and
                  ask us to correct it. Email{" "}
                  <a href="mailto:hello@mynoosaheads.com" className={TEXT_LINK}>
                    hello@mynoosaheads.com
                  </a>{" "}
                  and we reply within 30 days.
                </p>
              </section>

              <section className="mt-8 border-t border-paper-200 pt-8">
                <h2 id="privacy-8-h" className={CLAUSE_HEADING}>
                  Complaints
                </h2>
                <p className="mt-3">
                  Email us first. If our answer doesn’t satisfy you, complain
                  to the Office of the Australian Information Commissioner at{" "}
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
                  This version is dated{" "}
                  <time dateTime="2026-12-04">4 December 2026</time>. Material
                  changes are noted at the top of this page for at least 30
                  days.
                </p>
              </section>
            </div>

            <aside className="v3-cat__aside">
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
