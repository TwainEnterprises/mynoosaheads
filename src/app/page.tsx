import type { Metadata } from "next";
import Link from "next/link";

import {
  Byline,
  ConditionsTable,
  Figure,
  IndexList,
  LocalNote,
  PageShell,
  Photo,
  PhotoCredit,
  PhotoStrip,
  SectionTitle,
} from "@/components/site";
import { NAV } from "@/data/nav";
import { ALL_PHOTOS } from "@/data/photo-index";
import { SITE } from "@/data/site";
import { fetchLiveBundle } from "@/lib/live-data";

export const metadata: Metadata = {
  title: `${SITE.brand} — the bay, the point and the river`,
  description:
    "A guide to Noosa Heads and the shire around it: the surf and weather today, the national park on the point, the river towns, the hinterland, and where to stay.",
  alternates: { canonical: "/" },
};

/* ────────────────────────────────────────────────────────────────
 * The photographs.
 *
 * Keys only. Captions and credits come from the library record, so when the
 * library is corrected the page is corrected with it. No photograph appears
 * twice on this page.
 * ──────────────────────────────────────────────────────────────── */

const HERO = "beachNoosaHeadsbeach2";
const LEAD = "waterNoosaHeadsseen";

/** The coast in pictures. No two adjacent slides come from the same family. */
const STRIP = [
  "wildNoosaNationalPark3",
  "beachNoosaHeadsMain2",
  "waterNoosaRiverupstream",
  "townHastingsStreetNoosa",
  "beachLittleCoveNoosa2",
  "wildFlickrbrewbooksBanksia",
  "waterSunsetsoverNoosa",
  "townNoosafarmersmarket",
  "beachPeregianBeach",
  "wildNoosaNationalPark4",
  "waterNoosaRiverdownstream",
  "townGympieTerraceNoosaville",
];

const STAY = [
  {
    slug: "hotels-resorts",
    label: "Hotels and resorts",
    key: "townBeachfronthotelHastings",
    line: "The beachfront strip, bay at the end of the street.",
  },
  {
    slug: "apartments",
    label: "Apartments",
    key: "townNoosaQuays",
    line: "Self-contained, and the usual choice for a week.",
  },
  {
    slug: "houses",
    label: "Houses and holiday letting",
    key: "waterHousesinNoosa",
    line: "A street back from the sand, with a kitchen.",
  },
  {
    slug: "caravan-camping",
    label: "Caravan and camping",
    key: "townBoardwalkinNoosa",
    line: "The North Shore and the coast north of the river.",
  },
  {
    slug: "retreats-bed-breakfast",
    label: "Retreats and bed and breakfast",
    key: "beachCastawaystoLake",
    line: "The quiet water and the hinterland towns.",
  },
  {
    slug: "unique-stays",
    label: "Unique stays",
    key: "waterNoosaHarbourResort",
    line: "Waterfront, hinterland, and a few hard to categorise.",
  },
];

const PLACE = ["townHastingsStreetNoosa4", "townHastingsStreetNoosa5"];

const GUIDES = [
  {
    href: "/see-do/national-park",
    key: "beachNoosaHeadlandbeach",
    section: "See & Do",
    title: "The park on the point, and the alerts to check first",
    line: "Where the tracks start, how long they take, and what to carry.",
  },
  {
    href: "/see-do/walks",
    key: "beachWalkinNoosa",
    section: "See & Do",
    title: "The walks, from the boardwalk to the wild coast",
    line: "The coastal track, the inland loops, and the bays between them.",
  },
  {
    href: "/see-do/beaches",
    key: "beachNoosaHeadsMain3",
    section: "See & Do",
    title: "The beaches, bay by bay",
    line: "Main Beach, Little Cove, Granite Bay and the sand past the point.",
  },
  {
    href: "/see-do/water",
    key: "townNoosaFerryon",
    section: "See & Do",
    title: "Getting on the water without a boat",
    line: "The ferry, the hire operators, and where the ramps are.",
  },
  {
    href: "/see-do/surf",
    key: "surfers",
    section: "See & Do",
    title: "Surf, from the point to the beach break",
    line: "Where the swell wraps around the headland, and what the wind does.",
  },
  {
    href: "/see-do/fishing",
    key: "waterBoatfishingat",
    section: "See & Do",
    title: "Fishing the river, the beach and the bar",
    line: "The rules, the tides, and the water worth the walk.",
  },
];

const CTA_PHOTO = "beachSunsetoverNoosa2";

/**
 * Declared focal points, 0–1. Nothing on this page is centre-cropped by
 * accident: a photograph that needs a different crop says so here.
 */
const FOCAL: Record<string, [number, number]> = {
  beachNoosaHeadsbeach2: [0.5, 0.5],
  waterNoosaHeadsseen: [0.5, 0.45],
  wildNoosaNationalPark3: [0.5, 0.5],
  beachNoosaHeadsMain2: [0.5, 0.5],
  waterNoosaRiverupstream: [0.5, 0.5],
  townHastingsStreetNoosa: [0.5, 0.5],
  beachLittleCoveNoosa2: [0.5, 0.5],
  wildFlickrbrewbooksBanksia: [0.5, 0.5],
  waterSunsetsoverNoosa: [0.5, 0.5],
  townNoosafarmersmarket: [0.5, 0.5],
  beachPeregianBeach: [0.5, 0.5],
  wildNoosaNationalPark4: [0.5, 0.5],
  waterNoosaRiverdownstream: [0.5, 0.5],
  townGympieTerraceNoosaville: [0.5, 0.5],
  townBeachfronthotelHastings: [0.5, 0.5],
  townNoosaQuays: [0.5, 0.5],
  waterHousesinNoosa: [0.5, 0.5],
  townBoardwalkinNoosa: [0.5, 0.5],
  beachCastawaystoLake: [0.5, 0.5],
  waterNoosaHarbourResort: [0.5, 0.5],
  townHastingsStreetNoosa4: [0.5, 0.4],
  townHastingsStreetNoosa5: [0.5, 0.4],
  beachNoosaHeadlandbeach: [0.5, 0.5],
  beachWalkinNoosa: [0.5, 0.5],
  beachNoosaHeadsMain3: [0.5, 0.5],
  townNoosaFerryon: [0.5, 0.5],
  surfers: [0.5, 0.5],
  waterBoatfishingat: [0.5, 0.5],
  beachSunsetoverNoosa2: [0.5, 0.5],
};

function photo(key: string) {
  const found = ALL_PHOTOS[key];
  if (!found) {
    throw new Error(`Front page: ${key} is not in the photograph library`);
  }
  return found;
}

function focal(key: string): { focalX: number; focalY: number } {
  const [focalX, focalY] = FOCAL[key] ?? [0.5, 0.5];
  return { focalX, focalY };
}

export default async function HomePage() {
  const live = await fetchLiveBundle();

  return (
    <PageShell
      pattern="P01"
      kicker="Sunshine Coast, Queensland"
      title="Noosa Heads"
      standfirst="The bay, the point, the river and the hills behind them."
      hero={
        <Photo
          photo={photo(HERO)}
          ratio="wide"
          priority
          caption={false}
          credit={false}
          sizes="100vw"
          {...focal(HERO)}
        />
      }
      heroCredit={<PhotoCredit photo={photo(HERO)} />}
    >
      {/* ── Standfirst ─────────────────────────────────────────────── */}
      <section className="pat-intro">
        <div className="page">
          <div className="pat-intro__body">
            <p className="type-b1">
              A patrolled beach runs along the bay, a national park covers the
              headland behind it, and the river towns sit just inland. This is
              a guide to all of it: what the water is doing today, where to
              walk, and which part of the shire to sleep in. We write it from
              here, and we say so when we do not know something.
            </p>
          </div>
        </div>
      </section>

      {/* ── Live conditions ────────────────────────────────────────── */}
      <section className="pat-data">
        <div className="page">
          <div className="stack-24">
            <ConditionsTable data={live} />
            <div className="conditions-strip">
              <p className="type-b3">
                Surf, tide and wind update through the day. The full table,
                with its sources and the time it was fetched, is on the
                conditions page.
              </p>
              <Link className="link type-b3" href="/surf-and-weather">
                See the surf and weather page
              </Link>
            </div>
            <p className="type-c2">{live.sourceNote}</p>
          </div>
        </div>
      </section>

      {/* ── Lead story ─────────────────────────────────────────────── */}
      <section className="pat-lead">
        <div className="page pat-lead__grid">
          <div>
            <Figure
              photo={photo(LEAD)}
              ratio="wide"
              sizes="(max-width: 1023px) 100vw, 856px"
              {...focal(LEAD)}
            />
          </div>
          <div className="pat-lead__text">
            <p className="kicker type-l1">The river</p>
            <h2 className="type-d3">
              The river is the half of Noosa nobody plans for
            </h2>
            <p className="type-b1">
              Behind the beach, the Noosa River runs from the bar past
              Noosaville and Tewantin to the lake at Cootharaba. A ferry
              crosses it. Houseboats and canoes hire along it. On a still
              evening the water at Gympie Terrace is worth the drive, and the
              walk back along the river is the part people remember.
            </p>
            <Byline author={SITE.editor.name} role={SITE.editor.role} />
            <Link className="link type-b3" href="/destinations/noosaville">
              Read the Noosaville guide
            </Link>
          </div>
        </div>
      </section>

      {/* ── The coast in pictures ──────────────────────────────────── */}
      <section className="pat-strip">
        <div className="page">
          <PhotoStrip
            label="The coast in pictures"
            photos={STRIP.map(photo)}
            ratio="photo"
          />
        </div>
      </section>

      {/* ── Where to stay ──────────────────────────────────────────── */}
      <section className="pat-grid">
        <div className="page">
          <SectionTitle
            kicker="Where to stay"
            title="Six ways to stay, and what each one is good for"
            intro={
              <p>
                The shire is not one place to sleep. Hastings Street is the
                beachfront strip, Noosaville is the river, and the hinterland
                is quiet. Pick the base first, then work out how to get around
                it.
              </p>
            }
          />
          <ul className="collection">
            {STAY.map((stay, index) => (
              <li key={stay.slug} className="collection__cell">
                <p className="collection__label type-l1">
                  <span className="collection__num num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <Link href={`/stay?type=${stay.slug}`}>{stay.label}</Link>
                </p>
                <Figure
                  photo={photo(stay.key)}
                  ratio="card"
                  zoom
                  {...focal(stay.key)}
                />
                <p className="collection__line type-b3">{stay.line}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── The place ──────────────────────────────────────────────── */}
      <section className="pat-pair">
        <div className="page">
          <div className="pat-pair__grid">
            <div className="pat-pair__text stack-16">
              <p className="kicker type-l1">Hastings Street</p>
              <h2 className="type-d3">
                The one street in the shire that everyone walks
              </h2>
              <p className="type-b2">
                Hastings Street runs from the river end of Noosa Heads to the
                surf club at the far end of Main Beach. The shops are on one
                side and the sand is on the other. It is busy in December and
                quiet in May, and tables are hard to get in the school
                holidays. Everything else in the shire is a drive from here.
              </p>
              <Link className="link type-b3" href="/destinations/hastings-street">
                Read the Hastings Street guide
              </Link>
            </div>
            {PLACE.map((key) => (
              <div key={key}>
                <Figure
                  photo={photo(key)}
                  ratio="portrait"
                  zoom
                  {...focal(key)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Guides ─────────────────────────────────────────────────── */}
      <section className="pat-list">
        <div className="page">
          <SectionTitle
            kicker="Guides"
            title="Six things to read before you arrive"
            intro={
              <p>
                Long-form pieces on the park, the walks, the beaches, the
                water, the surf and the fishing. Each one links to the
                authority that publishes the rules, and each one says when it
                was last checked.
              </p>
            }
          />
          <ul className="guide-list">
            {GUIDES.map((guide) => (
              <li key={guide.href} className="guide-item">
                <div>
                  <Figure
                    photo={photo(guide.key)}
                    ratio="card"
                    zoom
                    sizes="(max-width: 639px) 100vw, 200px"
                    {...focal(guide.key)}
                  />
                </div>
                <div className="guide-item__text">
                  <p className="type-l2">{guide.section}</p>
                  <h3 className="type-h1">
                    <Link href={guide.href}>{guide.title}</Link>
                  </h3>
                  <p className="type-b3">{guide.line}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── A local note ───────────────────────────────────────────── */}
      <section className="pat-note">
        <div className="page pat-note__grid">
          <LocalNote accent="The names matter here.">
            <p>
              Nobody here calls the whole place Noosa. There is the Heads, the
              Junction, the Ville, Tewantin and the country. Each has its own
              shops, its own beach and its own traffic. Get it wrong and the
              drive doubles.
            </p>
          </LocalNote>
        </div>
      </section>

      {/* ── The monthly note ───────────────────────────────────────── */}
      <section className="pat-cta">
        <div className="page">
          <div className="cta-grid">
            <div className="stack-24">
              <p className="kicker type-l1">The monthly note</p>
              <h2 className="type-d0">One email a month.</h2>
              <p className="type-b1">
                Once a month we send the tide tables for the month ahead, the
                school-holiday weeks, and the one thing worth booking early.
                It goes out on the first Sunday of the month. The list is not
                open yet, so write to us and we will add the address.
              </p>
              <div>
                <Link className="button button--primary" href="/contact">
                  Write to us
                </Link>
              </div>
            </div>
            <div>
              <Figure
                photo={photo(CTA_PHOTO)}
                ratio="square"
                sizes="(max-width: 1023px) 100vw, 416px"
                {...focal(CTA_PHOTO)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── The whole guide ────────────────────────────────────────── */}
      <section className="pat-index">
        <div className="page">
          <SectionTitle
            kicker="The whole guide"
            title="Every page, in one place"
            tight
          />
          <IndexList
            groups={NAV.map((item) => ({
              heading: item.label,
              links: [
                { label: `All ${item.label.toLowerCase()}`, href: item.href },
                ...item.children.map((child) => ({
                  label: child.label,
                  href: child.href,
                })),
              ],
            }))}
          />
        </div>
      </section>
    </PageShell>
  );
}
