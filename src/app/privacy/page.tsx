import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Byline } from "@/components/site/Byline";
import { PageShell } from "@/components/site/PageShell";
import { adsEnabled } from "@/data/commercial";
import { SITE } from "@/data/site";

/**
 * /privacy — what we collect, what our partners do, and how to opt out.
 *
 * Written in two states and rendered from the environment, so the published
 * policy can never overstate or understate what the site does. With
 * advertising off, no advertising script loads and no advertising cookie is
 * set, and the wording below is exactly true. With advertising on, Google
 * AdSense and its partners set their own cookies, and the page says so and
 * gives the opt-out.
 *
 * Anchor ids are part of the contract with the rest of the site:
 * #advertising (linked from the commercial blocks and the terms page) and
 * #spam-act-2003 (linked from the footer). The numbered clause ids are kept
 * so every existing link into this page still resolves.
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

export default function PrivacyPage() {
  const adsOn = adsEnabled();

  return (
    <PageShell
      pattern="P03"
      kicker="The short version"
      title="Privacy policy"
      standfirst={
        adsOn
          ? "No newsletter, no login, no analytics of our own. Advertising is served by Google AdSense, which sets its own cookies."
          : "No newsletter, no login, no analytics beyond our host's numbers. Here is what we hold, and what we don't."
      }
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy policy" }]}
    >
      <section className="pat-list">
        <div className="page">
          <div className="page-text" style={{ paddingInline: 0 }}>
            <div style={{ marginBottom: "24px" }}>
              <Byline author={SITE.editor.name} checked="5 December 2026" />
            </div>
            <Clause id="privacy-1-h" heading="What we collect">
              <p>
                Nothing directly. No form stores what you send: the contact form opens your own
                email client with the message pre-filled, and you decide whether to send it. Email
                the address on the{" "}
                <a className="link" href="/contact">
                  contact page
                </a>{" "}
                and we keep your message until we have replied.
              </p>
              <p>
                We run no analytics of our own, we set no advertising cookie of our own, and we have
                no login, no account and no newsletter. What a reader does on a page is not
                something we collect.
              </p>
            </Clause>

            <Clause id="privacy-2-h" heading="What our host collects">
              <p>
                Our host keeps the access logs a host needs: request IP, browser, page requested
                and response code. We see aggregate traffic only, and the host publishes its own
                policy at{" "}
                <a
                  className="link"
                  href="https://vercel.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  vercel.com/legal/privacy-policy
                </a>
                .
              </p>
            </Clause>

            <Clause id="privacy-3-h" heading="Cookies">
              {adsOn ? (
                <>
                  <p>
                    We set no analytics cookies. Our host may set the strictly necessary ones a
                    content delivery network needs to route a request.
                  </p>
                  <p>
                    Google AdSense and its advertising partners set their own cookies to serve ads,
                    limit repeats and personalise from your earlier visits. We cannot read them.
                  </p>
                  <p>
                    Turn off personalised ads in{" "}
                    <a
                      className="link"
                      href="https://adssettings.google.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Google Ads Settings
                    </a>
                    , or block cookies in your browser.
                  </p>
                </>
              ) : (
                <p>
                  We set no analytics or advertising cookies, and no third-party tracking pixel. Our
                  host may set the strictly necessary ones a content delivery network needs to route
                  a request.
                </p>
              )}
            </Clause>

            <Clause id="advertising" heading="Advertising">
              {adsOn ? (
                <>
                  <p>
                    Display advertising is served by Google AdSense, and every position is labelled
                    Advertisement. We do not choose the ads and we do not endorse them.
                  </p>
                  <p>
                    Google explains how it uses data from partner sites at{" "}
                    <a
                      className="link"
                      href="https://policies.google.com/technologies/partner-sites"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      policies.google.com/technologies/partner-sites
                    </a>
                    .
                  </p>
                </>
              ) : (
                <p>
                  Advertising is not switched on: no advertising script loads and no advertising
                  space is shown. If we switch it on, this page changes first and the change is
                  noted here for at least 30 days.
                </p>
              )}
              <p>
                What an advertiser can and cannot buy is set out in the{" "}
                <a className="link" href="/terms#advertising-and-affiliate-links">
                  advertising and affiliate terms
                </a>
                .
              </p>
            </Clause>

            <Clause id="privacy-4-h" heading="Third-party services we link to">
              <p>
                When you follow a link off this site, that operator&rsquo;s privacy policy applies
                rather than ours.{" "}
                <a className="link" href="/contact">
                  Tell us
                </a>{" "}
                if one publishes no clear policy.
              </p>
            </Clause>

            <Clause id="privacy-5-h" heading="Affiliate programmes">
              <p>
                Some links point to operators we list for your convenience. We have no signed
                affiliate agreement yet, so no link earns us a commission, and we do not track what
                a click becomes.
              </p>
              <p>
                Every link that could earn us a commission carries{" "}
                <code>rel=&quot;sponsored nofollow noopener&quot;</code> and a visible disclosure
                before you click, in line with the Competition and Consumer Act 2010 (Cth) Schedule
                2, the Australian Consumer Law.
              </p>
            </Clause>

            <Clause id="spam-act-2003" heading="Spam Act 2003">
              <p>
                We send no commercial electronic messages, so the Spam Act 2003 (Cth) does not
                apply to us. There is no newsletter and no marketing SMS.
              </p>
            </Clause>

            <Clause id="privacy-7-h" heading="Access and correction">
              <p>
                Under the Privacy Act 1988 (Cth) and the Australian Privacy Principles you can ask
                what personal information we hold and ask us to correct it. Email{" "}
                <a className="link" href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </a>{" "}
                and we reply within 30 days.
              </p>
            </Clause>

            <Clause id="privacy-8-h" heading="Complaints">
              <p>
                Email us first. If our answer does not satisfy you, complain to the Office of the
                Australian Information Commissioner at{" "}
                <a
                  className="link"
                  href="https://www.oaic.gov.au/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  oaic.gov.au
                </a>
                .
              </p>
            </Clause>

            <Clause id="privacy-9-h" heading="Changes to this policy">
              <p>
                This version is dated <time dateTime="2026-12-05">5 December 2026</time>. Material
                changes are noted at the top of this page for at least 30 days.
              </p>
            </Clause>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
