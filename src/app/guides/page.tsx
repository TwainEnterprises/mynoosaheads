import type { Metadata } from "next";
import Link from "next/link";

import {
  Byline,
  Figure,
  IndexList,
  LocalNote,
  PageShell,
  Photo,
  PhotoCredit,
  PhotoStrip,
  SectionTitle,
  SourceList,
} from "@/components/site";
import { GUIDES, GUIDES_CHECKED } from "@/data/guides";
import { ALL_PHOTOS, type LibraryPhoto } from "@/data/photo-index";
import { SITE } from "@/data/site";

/**
 * /guides — the index, on the T3c index template.
 *
 * Four long-form pieces, the photographs that go with them, and the rules the
 * guides are written under. Seven patterns, each used once.
 */

export const metadata: Metadata = {
  title: "The guides",
  description:
    "Four long-form guides to the Noosa Shire: the coastal walk, a first week, the river and the hinterland. Each one is dated, sourced and written from here.",
  alternates: { canonical: "/guides" },
};

function photo(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) {
    throw new Error(`Guides index: ${key} is not in the photograph library`);
  }
  return record;
}

const HERO = "noosaBeachWide";

/** One photograph per guide, in the order the guides are listed. */
const GUIDE_KEYS = [
  "wildNoosaNationalPark4",
  "hastingsLights",
  "townNoosaBoathouseNoosaville3",
  "wildCooroyPostOffice",
];

const GUIDE_LINES = [
  "What the last kilometre is like, and the two ways to finish the walk.",
  "Seven days, built around the water, and the three things worth booking early.",
  "From the bar to the lake, and the two authorities that hold the rules for it.",
  "Two towns, a mountain, a lake, and the point where the shire stops.",
];

const STRIP = [
  "beachNoosaHeadlandbeach",
  "wildCooroyWarMemorial",
  "waterNoosavillefromNoosa2",
  "beachWalkinNoosa",
  "wildQueenslandStateArchives6",
  "waterNoosaNorthShore4",
  "beachPebbledbeachon",
  "wildCooloolaRegionGreat4",
];

const SOURCES = [
  { label: "QPWS — Noosa National Park", href: "https://parks.qld.gov.au/parks/noosa" },
  { label: "QPWS — park alerts", href: "https://parks.qld.gov.au/park-alerts" },
  {
    label: "Noosa Council — beaches and beach safety",
    href: "https://www.noosa.qld.gov.au/Community/About-Noosa/Noosa-Beaches-Beach-Safety",
  },
  {
    label: "Noosa Council — parking and transport",
    href: "https://www.noosa.qld.gov.au/Services-and-Facilities/Parking-and-Transport",
  },
];

export default function GuidesPage() {
  return (
    <PageShell
      pattern="P01"
      kicker="Long-form, and dated"
      title="The guides"
      standfirst="Four pieces on the walk, the week, the river and the country, each one checked against the authority that publishes the rules."
      hero={
        <Photo photo={photo(HERO)} ratio="wide" priority caption={false} credit={false} sizes="100vw" />
      }
      heroCredit={<PhotoCredit photo={photo(HERO)} />}
      breadcrumbs={[{ label: "Guides" }]}
    >
      <section className="pat-intro">
        <div className="page">
          <div className="pat-intro__body copy stack-24">
            <p className="type-b2">
              The rest of the site answers a question. These four pages are the long version of
              it. What the coastal walk is actually like, how to spend a first week, what the river
              is from the bar to the lake, and what is behind the coast. They are the pages to read
              before you book anything.
            </p>
            <p className="type-b2">
              Each one carries the date a person last read it against its sources. Each one
              links the authority that publishes the rules, rather than repeating a number that
              will be wrong by summer. Where we hold no photograph or no verified figure, the page
              says so.
            </p>
            <p className="type-b2">
              The coastal walk is the one to read if you have a morning and a pair of shoes. A
              first week is the one to read if you are planning the whole trip. The river is the
              one to read if you are hiring a boat or crossing to the North Shore.
            </p>
            <p className="type-b2">
              The hinterland is the one to read if you have a car and a day to spare. None of them
              repeats what the place pages and the activity pages already say, and each of them
              links the authority that holds the rules.
            </p>
            <Byline author={SITE.editor.name} role={SITE.editor.role} checked={GUIDES_CHECKED} />
            <SourceList sources={SOURCES} retrieved={GUIDES_CHECKED} />
          </div>
        </div>
      </section>

      <section className="pat-grid">
        <div className="page">
          <SectionTitle
            kicker="The four"
            title="Four guides, and what each one is for"
            intro={
              <p>
                The order runs from the walk to the week to the water to the country. No guide is
                ranked, and none is paid for.
              </p>
            }
          />
          <ul className="collection">
            {GUIDES.map((guide, index) => (
              <li key={guide.slug} className="collection__cell">
                <p className="collection__label type-l1">
                  <span className="collection__num num">{String(index + 1).padStart(2, "0")}</span>
                  <Link href={`/guides/${guide.slug}`}>{guide.name}</Link>
                </p>
                <Figure photo={photo(GUIDE_KEYS[index])} ratio="card" zoom />
                <p className="collection__line type-b3">{GUIDE_LINES[index]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pat-strip">
        <div className="page">
          <PhotoStrip label="The subjects of the four guides" photos={STRIP.map(photo)} ratio="photo" />
        </div>
      </section>

      <section className="pat-pair">
        <div className="page">
          <SectionTitle
            kicker="How they are written"
            title="Three rules the guides keep"
            intro={<p>They are the same rules the rest of the site keeps, applied to longer copy.</p>}
          />
          <div className="pat-pair__grid">
            <div className="stack-12">
              <h3 className="type-h2">Every one carries a date</h3>
              <p className="type-b3">
                Each guide says when a person last read it against its sources. The park&apos;s rules,
                the council&apos;s rules and the operators&apos; terms all change, and the date is how you
                tell whether a page is current. A page with no date is a page you cannot trust.
              </p>
            </div>
            <div className="stack-12">
              <h3 className="type-h2">They link the authority, not the number</h3>
              <p className="type-b3">
                Where a distance, a fare or a limit would sit, the guide links the page that
                publishes it. A number that is out of date is worse than no number at all.
              </p>
            </div>
            <div className="stack-12">
              <h3 className="type-h2">They say what they do not know</h3>
              <p className="type-b3">
                Where we hold no photograph, no operator or no verified figure, the guide says so in
                a sentence. A gap that is named is a gap a reader can work around.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pat-index">
        <div className="page">
          <SectionTitle
            kicker="The whole guide"
            title="Every page these four sit among"
            tight
          />
          <IndexList
            groups={[
              {
                heading: "The guides",
                links: GUIDES.map((guide) => ({
                  label: guide.name,
                  href: `/guides/${guide.slug}`,
                })),
              },
              {
                heading: "See & Do",
                links: [
                  { label: "The beaches", href: "/see-do/beaches" },
                  { label: "Noosa National Park", href: "/see-do/national-park" },
                  { label: "Walks", href: "/see-do/walks" },
                  { label: "On the water", href: "/see-do/water" },
                  { label: "Surf", href: "/see-do/surf" },
                  { label: "Fishing", href: "/see-do/fishing" },
                  { label: "With kids", href: "/see-do/with-kids" },
                  { label: "When it rains", href: "/see-do/rainy-day" },
                ],
              },
              {
                heading: "Eat & Drink",
                links: [
                  { label: "Hastings Street", href: "/eat-drink/hastings-street" },
                  { label: "Noosa Junction", href: "/eat-drink/noosa-junction" },
                  { label: "Noosaville", href: "/eat-drink/noosaville" },
                  { label: "Coffee and breakfast", href: "/eat-drink/coffee-and-breakfast" },
                ],
              },
              {
                heading: "Places",
                links: [
                  { label: "Noosa Heads", href: "/destinations/noosa-heads" },
                  { label: "Hastings Street", href: "/destinations/hastings-street" },
                  { label: "Noosa Junction", href: "/destinations/noosa-junction" },
                  { label: "Noosaville", href: "/destinations/noosaville" },
                  { label: "Sunshine Beach", href: "/destinations/sunshine-beach" },
                  { label: "Peregian Beach", href: "/destinations/peregian-beach" },
                  { label: "The park bays and the Spit", href: "/destinations/other-beaches" },
                  { label: "Tewantin", href: "/destinations/tewantin" },
                  { label: "Noosa Country", href: "/destinations/noosa-country" },
                  { label: "Noosa Surrounds", href: "/destinations/noosa-surrounds" },
                ],
              },
            ]}
          />
        </div>
      </section>

      <section className="pat-note">
        <div className="page pat-note__grid">
          <LocalNote accent="Read the place before the plan.">
            <p>
              The guides are written for the week you are planning. The place pages say what each
              base is like, and the practical pages say how to get around it.
            </p>
          </LocalNote>
        </div>
      </section>

      <section className="pat-cta">
        <div className="page">
          <div className="stack-16" style={{ maxWidth: "var(--v4-wide)" }}>
            <p className="kicker type-l1">Before you plan</p>
            <h2 className="type-d2">The conditions are the one thing that changes by the hour</h2>
            <p className="type-b2">
              Swell, wind, tide and UV update through the day, and the fishing report is the local
              view of the water. Both are worth reading before you fix the plan.
            </p>
            <Link className="button button--primary" href="/surf-and-weather">
              See the surf and weather page
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
