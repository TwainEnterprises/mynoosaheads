import type { Metadata } from "next";
import Link from "next/link";
import { V2Hero } from "@/components/ui/v2";
import { HOMEPAGE_HERO } from "@/data/photos";
import "../../components/ui/v2/v2.css";

/**
 * /privacy — MSN-3101 v2 rebuild.
 *
 * CONTENT CONTRACT: all nine clauses — their headings and every paragraph —
 * are carried across from the v1 page verbatim, including the "Nothing
 * directly." emphasis, the Vercel link, the Spam Act clause (which keeps
 * its #spam-act-2003 anchor because the site footer links to it), the
 * Australian Privacy Principles wording, the OAIC link and the dated
 * policy line. Only the presentation layer changed.
 */

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "Privacy Act 1988 (Cth) compliant privacy policy for MyNoosaHeads. No email capture, no third-party tracking beyond host-level metrics.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy policy · MyNoosaHeads",
    description: "Privacy Act 1988 (Cth) compliant policy.",
    url: "/privacy",
    type: "article",
  },
};

export default function PrivacyPage() {
  return (
    <div className="v2-root">
      <V2Hero
        imageSrc={HOMEPAGE_HERO.url}
        imageAlt={HOMEPAGE_HERO.caption}
        eyebrow="Privacy Act 1988 (Cth) compliant"
        titleLine="Privacy"
        titleLineAccent="policy"
        subtitle="MyNoosaHeads does not collect your email address, does not operate a login, and does not run analytics beyond the host-level metrics that come with hosting on Vercel. This page sets out what that means under the Privacy Act 1988 (Cth) and the Australian Privacy Principles."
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
                <p>
                  We do not set any first-party analytics or advertising cookies.
                  Our host may set strictly-necessary cookies (e.g. for routing
                  and CDN pinning). We do not use Google Analytics, Facebook
                  Pixel, or any third-party tracking pixels.
                </p>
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
                  <time dateTime="2026-08-27">27 August 2026</time>. Material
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
                  <li>No third-party tracking pixels</li>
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
