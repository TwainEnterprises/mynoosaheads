import type { Metadata } from "next";
import Link from "next/link";

import { Byline } from "@/components/site/Byline";
import { ConditionsTable } from "@/components/site/ConditionsTable";
import { PageShell } from "@/components/site/PageShell";
import { Photo } from "@/components/site/Photo";
import { SectionTitle } from "@/components/site/SectionTitle";
import { SourceList } from "@/components/site/SourceList";
import { RuledRow } from "@/components/practical/blocks";
import { fetchLiveBundle } from "@/lib/live-data";
import { ALL_PHOTOS, type LibraryPhoto } from "@/data/photo-index";
import { SITE } from "@/data/site";
import type { Source } from "@/components/site/types";

/**
 * /surf-and-weather — the live conditions.
 *
 * The live data module is unchanged: the same fetch, the same sources, the
 * same fallback. What is new is the presentation: a data table that names the
 * source of every row, a plain statement that the flags on the beach are the
 * authority, and no dashboard.
 */

export const metadata: Metadata = {
  title: "Surf and weather",
  description:
    "Swell, wind, tide and UV for Noosa Heads, read from public feeds, with the source and the time of the fetch beside each number.",
  alternates: { canonical: "/surf-and-weather" },
  openGraph: {
    title: `Surf and weather · ${SITE.brand}`,
    description: "What the coast is doing right now, and where the numbers come from.",
    url: "/surf-and-weather",
    type: "article",
  },
};

const SOURCES: Source[] = [
  { label: "BOM — coastal forecast", href: "https://www.bom.gov.au/qld/forecasts/coastal.shtml" },
  { label: "BOM — Tewantin tide", href: "https://www.bom.gov.au/australia/tides/#!/qld-tewantin" },
  { label: "Open-Meteo — marine weather API", href: "https://open-meteo.com/en/docs/marine-weather-api" },
  { label: "Beachsafe", href: "https://beachsafe.org.au/" },
];

const NUMBERS = [
  {
    heading: "Swell",
    body: "The height and the period describe the open water off Noosa Heads, not the sandbar in front of you. A long period carries more energy than a short one at the same height.",
  },
  {
    heading: "Wind",
    body: "The wind is the ten-metre forecast in kilometres an hour, with the gusts beside it. The direction matters as much as the speed when you are choosing where to paddle.",
  },
  {
    heading: "Tide",
    body: "The tide figure is a modelled sea level, and the row says so. Cross-check the Tewantin tide table before you cross the bar.",
  },
];

function resolvePhoto(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) throw new Error(`surf-and-weather: unknown photograph key "${key}"`);
  return record;
}

const VIEWS = ["beachLittleCoveNoosa", "beachNoosaHeadsbeach3", "wildNoosaNationalPark3", "beachNoosaHeadsSLSC4"];

export default async function SurfAndWeatherPage() {
  const live = await fetchLiveBundle();
  const hero = resolvePhoto("surfers");
  const views = VIEWS.map(resolvePhoto);

  return (
    <PageShell
      pattern="P01"
      kicker="Live conditions"
      title="Surf and weather"
      standfirst="The most recent observation rather than a forecast, from public feeds, with the source beside every number."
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
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Surf and weather" }]}
    >
      <section className="pat-data">
        <div className="page">
          <div className="stack-24">
            <ConditionsTable data={live} />
            <p className="type-b3">{live.sourceNote}</p>
            <p className="type-b3">
              Conditions change through the day. The flags on the beach are the authority, not this
              page, and the patrol standing on the sand is the one to ask.
            </p>
          </div>
        </div>
      </section>

      <section className="pat-grid">
        <div className="page">
          <SectionTitle
            kicker="The coast in four frames"
            title="What the water looks like from the shore"
            intro={
              <p>
                A number describes the open water. These four photographs are the shoreline it
                arrives at.
              </p>
            }
          />
          <ul className="image-grid image-grid--4">
            {views.map((photo) => (
              <li key={photo.commonsPage}>
                <Photo photo={photo} ratio="card" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pat-pair">
        <div className="page">
          <SectionTitle kicker="Reading the table" title="What the numbers mean" />
          <div className="pat-pair__grid">
            {NUMBERS.map((item) => (
              <div key={item.heading} className="stack-12">
                <h3 className="type-h2">{item.heading}</h3>
                <p className="type-b3">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pat-intro">
        <div className="page">
          <div className="pat-intro__body copy stack-24">
            <p className="type-b1">
              The figures are read from public feeds at the time of your visit, and each row names
              the feed it came from. Where a source is not answering, the row says so instead of
              showing a number.
            </p>
            <p className="type-b2">
              We publish no forecast of our own. The Bureau of Meteorology publishes the coastal
              forecast for this district, and that is the one to read for the week ahead.
            </p>
            <p className="type-b2">
              The point of the table is the source beside each row. A swell height with no source is
              a number you cannot check, and a number you cannot check is not worth printing.
            </p>
            <RuledRow heading="Why does the swell here differ from the beach?">
              <p>
                The figure describes the open water off Noosa Heads. What reaches the sand depends
                on the sandbar, the tide and the wind, and none of those are in the model.
              </p>
            </RuledRow>
            <RuledRow heading="Why is there no forecast here?">
              <p>
                A forecast is the Bureau of Meteorology&rsquo;s job, and it does it better than a
                guide can. We show the observation and link the forecast.
              </p>
            </RuledRow>
            <RuledRow heading="Why does the tide read as a mean?">
              <p>
                The figure is a modelled sea level rather than a harmonic prediction. The Tewantin
                tide table is the one to use for a bar crossing.
              </p>
            </RuledRow>
            <RuledRow heading="Is this safe to swim on?">
              <p>
                No page can answer that. The flags, the patrol and the signs at the beach access are
                the authority on the day.
              </p>
            </RuledRow>
            <Byline author={SITE.editor.name} checked="5 December 2026" />
            <SourceList sources={SOURCES} retrieved="5 December 2026" />
          </div>
        </div>
      </section>

      <section className="pat-cta">
        <div className="page">
          <div className="stack-16" style={{ maxWidth: "var(--v4-wide)" }}>
            <p className="kicker type-l1">Before you go</p>
            <h2 className="type-d2">The flags decide, and the safety page says who sets them</h2>
            <p className="type-b2">
              Patrol status, beach hazards, the bar bulletin and the park alerts each belong to a
              different authority. The safety page names all four.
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
