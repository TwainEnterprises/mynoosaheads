import type { Metadata } from "next";

import { Byline } from "@/components/site/Byline";
import { Figure } from "@/components/site/Figure";
import { PageShell } from "@/components/site/PageShell";
import { SourceList } from "@/components/site/SourceList";
import { RuledRow } from "@/components/practical/blocks";
import { ALL_PHOTOS, type LibraryPhoto } from "@/data/photo-index";
import { SITE } from "@/data/site";
import type { Source } from "@/components/site/types";

/**
 * /about — what this publication is, and what it refuses to do.
 *
 * Two patterns: the title block and the long-form body. A notice page with a
 * full-bleed photograph is a page trying to be something else.
 */

export const metadata: Metadata = {
  title: "About",
  description:
    "What My Noosa Heads is, who writes it, what it refuses to publish, and who pays for it.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About · ${SITE.brand}`,
    description: "An independent guide to Noosa Heads and the shire around it.",
    url: "/about",
    type: "article",
  },
};

const SOURCES: Source[] = [
  { label: "Noosa Shire Council", href: "https://www.noosa.qld.gov.au/" },
  { label: "Queensland Parks and Wildlife Service", href: "https://parks.qld.gov.au/" },
  { label: "Bureau of Meteorology — Queensland", href: "https://www.bom.gov.au/qld/" },
  { label: "Visit Noosa", href: "https://www.visitnoosa.com.au/" },
];

const REFUSALS = [
  {
    heading: "No invented facts",
    body: "No price, rating, opening hour, phone number, address or availability appears here unless we can point at the page that publishes it. Where we hold no answer, the page says so in a sentence.",
  },
  {
    heading: "No live alert restated",
    body: "A closure, a warning or a patrol status belongs to the authority that issued it. We link the authority and we say when we last looked, because an alert copied into a guide is wrong by the time you read it.",
  },
  {
    heading: "No rating we did not collect",
    body: "There are no star ratings and no scores on this site. A review has to reflect a genuinely held opinion, and we do not publish opinions we did not gather.",
  },
  {
    heading: "No price we cannot source",
    body: "A price printed here would be a total, inclusive of tax, with its source and the date we retrieved it. We hold none that meet that test, so the pages link the operator instead.",
  },
  {
    heading: "No paid order",
    body: "Every list is ordered by a rule we write down, and that rule never mentions payment. An operator can buy an enhanced listing, and that listing is labelled Sponsored where it appears and never moves up an unpaid list.",
  },
];

function resolvePhoto(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) throw new Error(`about: unknown photograph key "${key}"`);
  return record;
}

export default function AboutPage() {
  const photo = resolvePhoto("beachNoosaNationalPark");

  return (
    <PageShell
      pattern="P03"
      kicker="The publication"
      title={`About ${SITE.brand}`}
      standfirst="An independent guide to Noosa Heads and the shire around it, written in Noosa Heads, Queensland."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
    >
      <section className="pat-lead">
        <div className="page">
          <div className="pat-lead__grid">
            <Figure photo={photo} ratio="wide" />
            <div className="pat-lead__text">
              <p className="kicker type-l1">What it covers</p>
              <h2 className="type-d3">The coast, the river and the practical questions</h2>
              <p className="type-b2">
                The guide covers the surf and weather at the headland, the national park on the
                point, the river towns, the hinterland villages, and the practical questions that
                decide a trip: getting here, parking, access, dogs, safety and the seasons.
              </p>
              <p className="type-b2">
                It is written by {SITE.editor.name.toLowerCase()} and it is compiled rather than
                signed by a single name. The claim that it is written here is the only local claim
                the site makes, and it is the one a reader can test by reading the copy.
              </p>
              <p className="type-b2">
                Who pays for it: the site carries no display advertising today, and no signed
                affiliate agreement exists, so no link on this site earns a commission. The terms
                page sets out what happens if either of those changes.
              </p>
              <p className="type-b2">
                Every photograph here is a real photograph of the shire, taken by someone else and
                published under a licence that allows it. The credit under each one names the
                photographer, the licence and the file page, because a photograph with no credit
                does not ship.
              </p>
              <p className="type-b2">
                When a fact turns out to be wrong we correct it and leave a dated note rather than
                editing quietly. The contact page takes corrections, and a source that supports the
                correction is the most useful thing you can send.
              </p>
              <Byline author={SITE.editor.name} role={SITE.editor.role} checked="5 December 2026" />
            </div>
          </div>
        </div>
      </section>

      <section className="pat-list">
        <div className="page">
          <div className="page-text" style={{ paddingInline: 0 }}>
            <p className="kicker type-l1" style={{ marginBottom: "12px" }}>
              The house rules
            </p>
            <h2 className="type-d2" style={{ marginBottom: "24px" }}>
              What this site refuses to do
            </h2>
            {REFUSALS.map((item) => (
              <RuledRow key={item.heading} heading={item.heading}>
                <p>{item.body}</p>
              </RuledRow>
            ))}
            <RuledRow heading="How a page is checked">
              <p>
                Names are checked against the authority&rsquo;s own page on the date shown.
                Distances are measured or taken from the authority, and the method is named.
              </p>
              <p>
                Rules are quoted from the authority and linked, never paraphrased into a different
                rule. Photographs are checked for author, licence and source page.
              </p>
              <p>
                Where we have not visited, have not verified, or hold no answer, the page says so in
                a sentence. &ldquo;We have not verified the current fee&rdquo; is a better sentence
                than a paragraph of hedging.
              </p>
            </RuledRow>
            <RuledRow heading="What the word checked means">
              <p>
                Checked means a person read the page against its sources on the date shown. It is
                never used for anything machine-generated or unreviewed, and it is not the same word
                as verified, indicative or sponsored.
              </p>
            </RuledRow>
            <RuledRow heading="What the word written means">
              <p>
                Written is the date we put the page together. It is not a claim that a person has
                read it against its sources — that is what Checked means, and we only use it when
                it is true. Every page here says when it was written and when it is next due a
                check.
              </p>
            </RuledRow>
            <div style={{ borderTop: "1px solid var(--v4-rule)", paddingTop: "24px" }}>
              <SourceList
                sources={SOURCES}
                title="The authorities this guide leans on"
                retrieved="5 December 2026"
              />
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
