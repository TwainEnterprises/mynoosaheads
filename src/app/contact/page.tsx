import type { Metadata } from "next";
import Link from "next/link";
import { V2Hero } from "@/components/ui/v2";
import { ABOUT_BRAND_IMAGE } from "@/data/photos";
import { ContactForm } from "./ContactForm";
import "../../components/ui/v2/v2.css";

/**
 * /contact — MSN-3101 v2 rebuild.
 *
 * CONTENT CONTRACT: the hero eyebrow / title / subtitle / flourish, the
 * "Send a message" section heading, the privacy note, the four fields with
 * their labels, placeholder and help text, both actions, and the three
 * aside cards — "What we're good at" (four lines), "Response time" and
 * "For urgent safety issues" with its Surf Life Saving QLD and 000 links —
 * are all carried across from the v1 page verbatim. Only the presentation
 * layer changed.
 *
 * MSN-3101: the form itself now lives in ./ContactForm.tsx so this page
 * can stay a Server Component and publish a correct "/contact" canonical
 * instead of inheriting the site-wide "/".
 */

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with MyNoosaHeads — error reports, broken links, coverage suggestions and affiliation enquiries. The form opens your email client; nothing is stored.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact · MyNoosaHeads",
    description:
      "Error reports, broken links, coverage suggestions and affiliation enquiries.",
    url: "/contact",
    type: "article",
  },
};

export default function ContactPage() {
  return (
    <div className="v2-root">
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <V2Hero
        imageSrc={ABOUT_BRAND_IMAGE.url}
        imageAlt={ABOUT_BRAND_IMAGE.caption}
        eyebrow="Contact · no email storage"
        titleLine="Get in"
        titleLineAccent="touch"
        subtitle="The form below opens your email client with a pre-filled message. Nothing is captured, stored, or sent to a third party — your message never touches our servers."
        flourish="We reply within a few days."
        credit={
          <>
            {ABOUT_BRAND_IMAGE.caption} · Photo: {ABOUT_BRAND_IMAGE.author} /
            Wikimedia Commons · {ABOUT_BRAND_IMAGE.licence}
          </>
        }
        actions={
          <>
            <a className="v2-btn v2-btn--gold" href="#send-a-message">
              Send a message
              <span className="v2-arrow" aria-hidden="true">
                →
              </span>
            </a>
            <a className="v2-btn v2-btn--glass" href="mailto:hello@mynoosaheads.com">
              Email direct
            </a>
          </>
        }
      />

      {/* ── Form + aside ─────────────────────────────────────────────── */}
      <section
        id="send-a-message"
        className="v2-band v2-band--light"
        aria-labelledby="contact-h"
      >
        <div className="v2-container">
          <div className="v2-split">
            <div>
              <p className="v2-eyebrow-pill">
                <span className="v2-dot" aria-hidden="true" />
                Send a message
              </p>
              <h2 id="contact-h" className="v2-h2" style={{ marginTop: "1.25rem" }}>
                Use the form, or email direct.
              </h2>
              <div style={{ marginTop: "1.75rem", maxWidth: "40rem" }}>
                <ContactForm />
              </div>
            </div>

            <aside className="v2-split__media">
              <div className="v2-card">
                <p className="v2-card__label">What we’re good at</p>
                <ul className="v2-checklist" style={{ marginTop: "1rem" }}>
                  <li>Error reports on specific pages (include the URL)</li>
                  <li>Outbound links that are broken</li>
                  <li>Suggestions for additional Noosa coverage</li>
                  <li>Affiliation enquiries from local operators</li>
                </ul>
              </div>

              <div className="v2-card" style={{ marginTop: "1.25rem" }}>
                <p className="v2-card__label">Response time</p>
                <p className="v2-card__body" style={{ marginTop: "0.85rem" }}>
                  We aim to reply within 3 business days. The site is run by a
                  small editorial team; complex editorial questions may take
                  longer.
                </p>
              </div>

              <div className="v2-card" style={{ marginTop: "1.25rem" }}>
                <p className="v2-card__label">For urgent safety issues</p>
                <p className="v2-card__body" style={{ marginTop: "0.85rem" }}>
                  MyNoosaHeads is not an emergency service. For an immediate
                  coastal safety issue, contact the relevant authority —{" "}
                  <Link
                    href="https://www.lifesaving.com.au/"
                    className="v2-prose-link"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Surf Life Saving QLD
                  </Link>{" "}
                  for beach incidents, or{" "}
                  <a href="tel:000" className="v2-prose-link">
                    000
                  </a>{" "}
                  for emergencies.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
