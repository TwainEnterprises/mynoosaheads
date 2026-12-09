import type { Metadata } from "next";
import Link from "next/link";

import {
  Breadcrumbs,
  Byline,
  Hero,
  LocalNote,
  PageShell,
  Photo,
  SectionTitle,
  SourceList,
  type Source,
} from "@/components/site";
import { PRACTICAL_SUMMARY } from "@/data/practical";
import { ALL_PHOTOS, type LibraryPhoto } from "@/data/photo-index";
import { SITE } from "@/data/site";

/**
 * /plan — the practical hub.
 *
 * Nine answers, each one dated and each one owned by an authority we link.
 * The hub's job is to say what the section is for and then get out of the
 * way, so it is an index with the check dates on it rather than a second
 * copy of the pages.
 *
 * The one script accent is the hero kicker, so the note below it is plain.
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
  {
    label: "Queensland Parks and Wildlife Service — park alerts",
    href: "https://parks.qld.gov.au/park-alerts",
  },
  { label: "Translink — plan your journey", href: "https://translink.com.au/plan-your-journey" },
  { label: "Bureau of Meteorology — Queensland", href: "https://www.bom.gov.au/qld/" },
  {
    label: "Queensland Department of Education — future school dates",
    href: "https://education.qld.gov.au/about-us/calendar/future-dates",
  },
];

const WORTH_KNOWING = [
  {
    q: "The school holidays decide the crowd",
    a: "The Queensland Department of Education sets the dates, and they are the busiest weeks of the year here. Read the calendar before you book rather than after.",
  },
  {
    q: "The shire is bigger than Noosa Heads",
    a: "The river towns, the hinterland villages and the park bays are all inside it, and they are a drive apart. The walkable part is Noosa Heads itself.",
  },
  {
    q: "The authority is always someone else",
    a: "The council, the parks service, marine safety and the bureau each own a piece of the answer. We link them rather than paraphrase them.",
  },
];

function photo(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) throw new Error(`plan: unknown photograph key "${key}"`);
  return record;
}

export default function PlanIndexPage() {
  return (
    <PageShell
      head={
        <Hero
          photo={HERO}
          kicker="Practical"
          title="Plan"
          line="The practical questions, answered once and dated. Where a fare, a fee or a timetable would sit, we link the authority that publishes it."
          above={
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Plan" }]} />
          }
        />
      }
    >
      {/* ── What this section is ───────────────────────────────────── */}
      <section className="s-band">
        <p className="s-standfirst">
          These are the pages most likely to be wrong, and the ones nobody else maintains. Each one
          carries the date a person last checked it, the date the next check is due, and a link to
          the authority that owns the information.
        </p>
        <p className="s-lede" style={{ marginTop: "1rem" }}>
          We print no fares, no fees, no timetables and no opening hours. Those change, and the body
          that sets them publishes them. A page past its next-check date is flagged rather than
          quietly left to rot.
        </p>
      </section>

      {/* ── The nine pages ─────────────────────────────────────────── */}
      <section className="s-band s-band--rule">
        <SectionTitle
          title="Nine practical answers"
          intro={
            <p className="s-lede">
              Each page names the authority, quotes the rule rather than paraphrasing it, and
              carries the date a person last read it against its sources.
            </p>
          }
        />
        <div className="s-faq" style={{ marginTop: "1.5rem" }}>
          {PRACTICAL_SUMMARY.map((entry) => (
            <div className="s-faq__item" key={entry.slug}>
              <p className="s-faq__q">
                <Link href={`/plan/${entry.slug}`}>{entry.name}</Link>
              </p>
              <p className="s-faq__a">{entry.standfirst}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: "1.75rem" }}>
          <LocalNote plain>
            Safety and access are checked every ninety days, parking every six months, and the
            seasons page once a year.
          </LocalNote>
        </div>
      </section>

      {/* ── Three things worth knowing ─────────────────────────────── */}
      <section className="s-band s-band--wash">
        <div className="s-pair">
          <div>
            <SectionTitle title="Before you read on" />
            <div className="s-faq" style={{ marginTop: "1rem" }}>
              {WORTH_KNOWING.map((item) => (
                <div className="s-faq__item" key={item.q}>
                  <p className="s-faq__q">{item.q}</p>
                  <p className="s-faq__a">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
          <Photo photo={photo("townNoosaBusStation")} ratio="portrait" sizes="(max-width: 900px) 100vw, 34vw" />
        </div>
      </section>

      {/* ── Start ──────────────────────────────────────────────────── */}
      <section className="s-band s-band--rule">
        <SectionTitle title="The first decision is how you arrive" />
        <p className="s-lede" style={{ marginTop: "0.75rem" }}>
          The turn-off at Eumundi, the airport you fly into and the last leg from the station are
          the three things worth settling before anything else.
        </p>
        <p style={{ marginTop: "1.25rem" }}>
          <Link className="s-link" href="/plan/getting-here">
            Getting here
          </Link>
        </p>
      </section>

      {/* ── Who checked it, and against what ───────────────────────── */}
      <section className="s-band s-band--tight">
        <Byline
          author={SITE.editor.name}
          role={SITE.editor.role}
          written="5 December 2026"
          next="5 June 2027"
        />
        <div style={{ marginTop: "1rem" }}>
          <SourceList sources={SOURCES} />
        </div>
      </section>
    </PageShell>
  );
}
