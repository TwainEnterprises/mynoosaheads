import type { Metadata } from "next";
import Link from "next/link";

import { Byline } from "@/components/site/Byline";
import { ConditionsTable } from "@/components/site/ConditionsTable";
import { PageShell } from "@/components/site/PageShell";
import { Photo } from "@/components/site/Photo";
import { SectionTitle } from "@/components/site/SectionTitle";
import { SourceList } from "@/components/site/SourceList";
import { LocalNote, RuledRow } from "@/components/practical/blocks";
import { fetchLiveBundle } from "@/lib/live-data";
import { ALL_PHOTOS, type LibraryPhoto } from "@/data/photo-index";
import { SITE } from "@/data/site";
import type { Source } from "@/components/site/types";

/**
 * /fishing — the fishing page.
 *
 * The live data is unchanged: the same fetch, the same sources, the same
 * fallback. What the page refuses to do is publish a catch report, a size
 * limit or a bag limit, because those belong to the Queensland Government and
 * they change.
 */

export const metadata: Metadata = {
  title: "Fishing",
  description:
    "Fishing in Noosa: the Queensland rules, the live tide and conditions, where to cast, and why this page carries no catch report.",
  alternates: { canonical: "/fishing" },
  openGraph: {
    title: `Fishing · ${SITE.brand}`,
    description: "The rules, the tide and the places worth a cast.",
    url: "/fishing",
    type: "article",
  },
};

const SOURCES: Source[] = [
  {
    label: "Queensland Government — recreational fishing rules",
    href: "https://www.qld.gov.au/recreation/activities/boating-fishing/rec-fishing",
  },
  { label: "BOM — Tewantin tide", href: "https://www.bom.gov.au/australia/tides/#!/qld-tewantin" },
  {
    label: "Marine Safety Queensland — bar crossings",
    href: "https://www.msq.qld.gov.au/Safety/Bar-crossings-and-coastal-conditions",
  },
  { label: "BOM — coastal forecast", href: "https://www.bom.gov.au/qld/forecasts/coastal.shtml" },
];

const THREE_THINGS = [
  {
    heading: "The rules are the government's",
    body: "Size and possession limits are set by Queensland, and they change. We link the page that publishes them rather than copy a table that goes stale.",
  },
  {
    heading: "The tide decides the window",
    body: "The tide figure here is a modelled sea level. The Tewantin tide table is the one to read before you plan a session or cross the bar.",
  },
  {
    heading: "The bar is a separate decision",
    body: "Marine Safety Queensland publishes the bar-crossing conditions. A tide figure on a guide is not a clearance to go out.",
  },
];

function resolvePhoto(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) throw new Error(`fishing: unknown photograph key "${key}"`);
  return record;
}

export default async function FishingPage() {
  const live = await fetchLiveBundle();
  const hero = resolvePhoto("waterBeachfishingat");

  return (
    <PageShell
      pattern="P01"
      kicker="The river, the beach and the bar"
      title="Fishing"
      standfirst="Queensland sets the size and possession limits. The tide decides the window. We link both rather than copy them."
      hero={<Photo photo={hero} ratio="wide" priority caption={false} credit={false} />}
      heroCredit={
        <p className="type-c2">
          {hero.caption} Photograph:{" "}
          <a href={hero.commonsPage} target="_blank" rel="noopener noreferrer">
            {hero.author}
          </a>
          , {hero.licence}
        </p>
      }
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Fishing" }]}
    >
      <section className="pat-data">
        <div className="page">
          <div className="stack-24">
            <ConditionsTable
              data={live}
              caption="Tide, swell, wind and UV at Noosa Heads, with the source of each"
            />
            <p className="type-b3">{live.sourceNote}</p>
            <p className="type-b3">
              The tide row is a modelled sea level rather than a harmonic prediction. Read the
              Tewantin tide table before you plan a session, and the bar bulletin before you take a
              boat out.
            </p>
          </div>
        </div>
      </section>

      <section className="pat-intro">
        <div className="page">
          <div className="pat-intro__body copy stack-24">
            <p className="type-b1">
              Recreational fishing in Queensland runs on a size-and-possession-limit framework, and
              the Queensland Government publishes the current rules. We do not copy the limits,
              because a limit copied into a guide is a limit you cannot trust.
            </p>
            <p className="type-b2">
              The rules differ by species and by location, which is the second reason to read the
              government page rather than a summary of it. A screenshot of the table is worth more
              than a paragraph about it.
            </p>
            <RuledRow heading="Where to cast">
              <p>
                The river flats, the beach gutters and the North Shore are three different
                fisheries, and the tide treats each of them differently. The live table above is
                the starting point for the day, not the answer.
              </p>
            </RuledRow>
            <RuledRow heading="Fishing from a boat">
              <p>
                The Noosa River bar is a sea crossing with its own bulletin. Marine Safety
                Queensland publishes the conditions, and the forecast for the district comes from
                the Bureau of Meteorology.
              </p>
            </RuledRow>
            <RuledRow heading="Why there is no catch report">
              <p>
                A weekly feed of what was caught would be useful, and we do not have one we can
                stand behind. What we can stand behind is the tide, the rules and the sources, and
                they are all on this page.
              </p>
            </RuledRow>
            <Byline author={SITE.editor.name} checked="5 December 2026" />
            <SourceList sources={SOURCES} retrieved="5 December 2026" />
          </div>
          <div style={{ marginTop: "40px", maxWidth: "var(--v4-wide)" }}>
            <LocalNote accent="Read the rules">
              <p className="type-b2">
                The limits are the government&rsquo;s to set and to change. Our job is to point at
                the page that holds them.
              </p>
            </LocalNote>
          </div>
        </div>
      </section>

      <section className="pat-pair">
        <div className="page">
          <SectionTitle kicker="Before you cast" title="Three things worth knowing" />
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
            <p className="kicker type-l1">On the water</p>
            <h2 className="type-d2">A boat needs more than a tide figure</h2>
            <p className="type-b2">
              The bar bulletin, the coastal forecast and the park alerts each belong to a different
              authority. The safety page names them and links them.
            </p>
            <Link className="button button--primary" href="/plan/safety">
              Safety
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
