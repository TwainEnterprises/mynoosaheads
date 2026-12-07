import type { Metadata } from "next";

import { Byline } from "@/components/site/Byline";
import { PageShell } from "@/components/site/PageShell";
import { FactTable } from "@/components/practical/blocks";
import { SITE } from "@/data/site";

import { ContactForm } from "./ContactForm";

/**
 * /contact — one address, one form, no storage.
 *
 * A notice page: the title block and the body, and nothing else. There is no
 * hero photograph, because a contact page with a full-bleed image is a page
 * trying to be something else.
 */

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Corrections, questions and complaints for My Noosa Heads, to one email address, with a form that stores nothing.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact · ${SITE.brand}`,
    description: "Corrections, questions and complaints, to one address.",
    url: "/contact",
    type: "article",
  },
};

export default function ContactPage() {
  return (
    <PageShell
      pattern="P03"
      kicker="One address"
      title="Contact"
      standfirst="Corrections, questions and complaints all go to the same place, and a correction is the one we want most."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
    >
      <section className="pat-intro">
        <div className="page">
          <div className="pat-intro__body copy stack-24">
            <p className="type-b2">
            Email{" "}
            <a className="link" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
            . Include the page address if you are reporting an error, and a public source if you have
            one. We correct errors promptly and we leave the note rather than quietly editing a fact
            that was wrong.
          </p>
          <FactTable
            title="How to reach us"
            rows={[
              { label: "Email", value: SITE.email },
              { label: "What to include", value: "The page address, and a source if you have one" },
              { label: "Response", value: "We reply within 30 days" },
              { label: "Storage", value: "The form below stores nothing" },
            ]}
          />
          <Byline author={SITE.editor.name} checked="5 December 2026" />
          <div style={{ borderTop: "1px solid var(--v4-rule)", paddingTop: "24px" }}>
            <ContactForm />
          </div>
        </div>
      </div>
      </section>
    </PageShell>
  );
}
