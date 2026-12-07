import type { Metadata } from "next";
import Link from "next/link";

import { Byline } from "@/components/site/Byline";
import { PageShell } from "@/components/site/PageShell";
import { Photo } from "@/components/site/Photo";
import { SectionTitle } from "@/components/site/SectionTitle";
import { SourceList } from "@/components/site/SourceList";
import { LocalNote, SummaryCard } from "@/components/practical/blocks";
import { PRACTICAL_SUMMARY } from "@/data/practical";
import { SITE } from "@/data/site";
import type { Source } from "@/components/site/types";

/**
 * /plan — the practical hub.
 *
 * The section exists because practical information is the content most
 * likely to be wrong and the one no reference site maintains. Every child
 * page carries the date a person last checked it, the date the next check is
 * due, and a link to the authority that owns the answer.
 */

export const metadata: Metadata = {
  title: "Plan",
  description:
    "Getting here, getting around, parking, access, dogs, safety and seasons in Noosa, each with the date it was checked and a link to the authority that owns it.",
  alternates: { canonical: "/plan" },
  openGraph: {
    title: `Plan · ${SITE.brand}`,
    description: "The practical questions, answered once and dated.",
    url: "/plan",
    type: "website",
  },
};

const HERO =
  PRACTICAL_SUMMARY.find((entry) => entry.slug === "getting-around")?.heroPhoto ??
  PRACTICAL_SUMMARY[0].heroPhoto;

const SOURCES: Source[] = [
  { label: "Noosa Shire Council", href: "https://www.noosa.qld.gov.au/" },
  { label: "Queensland Parks and Wildlife Service — park alerts", href: "https://parks.qld.gov.au/park-alerts" },
  { label: "Translink — plan your journey", href: "https://translink.com.au/plan-your-journey" },
  { label: "Bureau of Meteorology — Queensland", href: "https://www.bom.gov.au/qld/" },
  {
    label: "Queensland Department of Education — future school dates",
    href: "https://education.qld.gov.au/about-us/calendar/future-dates",
  },
];

const THREE_THINGS = [
  {
    heading: "The school holidays decide the crowd",
    body: "The Queensland Department of Education sets the dates, and they are the busiest weeks of the year here. Read the calendar before you book rather than after.",
  },
  {
    heading: "The shire is bigger than Noosa Heads",
    body: "The river towns, the hinterland villages and the park bays are all inside it, and they are a drive apart. The walkable part is Noosa Heads itself.",
  },
  {
    heading: "The authority is always someone else",
    body: "The council, the parks service, marine safety and the bureau each own a piece of the answer. We link them rather than paraphrase them.",
  },
];

export default function PlanIndexPage() {
  return (
    <PageShell
      pattern="P01"
      kicker="Practical"
      title="Plan"
      standfirst="The practical questions, answered once and dated. Where a fare, a fee or a timetable would sit, we link the authority that publishes it."
      hero={<Photo photo={HERO} ratio="wide" priority caption={false} credit={false} />}
      heroCredit={
        <p className="type-c2">
          {HERO.caption} Photograph:{" "}
          <a href={HERO.commonsPage} target="_blank" rel="noopener noreferrer">
            {HERO.author}
          </a>
          , {HERO.licence}
        </p>
      }
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Plan" }]}
    >
      <section className="pat-intro">
        <div className="page">
          <div className="pat-intro__body copy stack-24">
            <p className="type-b1">
              These are the pages most likely to be wrong, and the ones nobody else maintains. Each
              one carries the date a person last checked it, the date the next check is due, and a
              link to the authority that owns the information.
            </p>
            <p className="type-b2">
              We do not print fares, fees, timetables or opening hours. Those change, and the body
              that sets them publishes them. Our job is to tell you which body to ask, and to say
              plainly when we have not verified something.
            </p>
            <p className="type-b2">
              A page past its next-check date is flagged rather than quietly left to rot. Safety and
              access are checked every ninety days, parking every six months, and the seasons page
              once a year.
            </p>
            <Byline author={SITE.editor.name} checked="5 December 2026" />
            <SourceList sources={SOURCES} retrieved="5 December 2026" />
          </div>
          <div style={{ marginTop: "40px", maxWidth: "var(--v4-wide)" }}>
            <LocalNote accent="Where a fare would sit">
              <p className="type-b2">
                A fare printed in a guide is out of date the day the operator changes it. We link the
                operator instead, and we say which one to ask.
              </p>
            </LocalNote>
          </div>
        </div>
      </section>

      <section className="pat-grid">
        <div className="page">
          <SectionTitle
            kicker="The pages"
            title="Eight practical answers"
            intro={
              <p>
                Each page names the authority, quotes the rule rather than paraphrasing it, and
                carries the date it was last checked.
              </p>
            }
          />
          <ul className="image-grid image-grid--4">
            {PRACTICAL_SUMMARY.map((entry) => (
              <li key={entry.slug}>
                <SummaryCard
                  href={`/plan/${entry.slug}`}
                  photo={entry.heroPhoto}
                  meta="Practical"
                  title={entry.name}
                  line={entry.standfirst}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pat-pair">
        <div className="page">
          <SectionTitle kicker="Before you read on" title="Three things worth knowing" />
          <div className="pat-pair__grid">
            {THREE_THINGS.map((item) => (
              <div key={item.heading} className="stack-12">
                <h3 className="type-h2">{item.heading}</h3>
                <p className="type-b3">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pat-cta">
        <div className="page">
          <div className="stack-16" style={{ maxWidth: "var(--v4-wide)" }}>
            <p className="kicker type-l1">Start here</p>
            <h2 className="type-d2">The first decision is how you arrive</h2>
            <p className="type-b2">
              The turn-off at Eumundi, the airport you fly into and the last leg from the station are
              the three things worth settling before anything else.
            </p>
            <Link className="button button--primary" href="/plan/getting-here">
              Getting here
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
