import type { Metadata } from "next";
import Link from "next/link";

import {
  Byline,
  Figure,
  LocalNote,
  PageShell,
  Photo,
  PhotoCredit,
  SectionTitle,
  SourceList,
} from "@/components/site";
import { ALL_PHOTOS, type LibraryPhoto } from "@/data/photo-index";
import { PLACES, PLACES_CHECKED } from "@/data/places";
import { SITE } from "@/data/site";

/**
 * /destinations — the hub, on the T3c index template.
 *
 * A hub is edited, not chronological: the ten places appear in the order a
 * reader needs them, and the order changes only when the content model does.
 * Six patterns, each used once.
 */

export const metadata: Metadata = {
  title: "Destinations",
  description:
    "The ten places of the Noosa Shire: the headland, the strip, the Junction, the river, the southern beaches, the park bays, Tewantin, the country and the coast beyond.",
  alternates: { canonical: "/destinations" },
};

function photo(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) {
    throw new Error(`Destinations hub: ${key} is not in the photograph library`);
  }
  return record;
}

const HERO = "riverTown";

/** One photograph per place, in the order the places are listed. */
const PLACE_KEYS = [
  "beachNoosaHeadsbeach2",
  "townHastingsStreetNoosa",
  "townTransLinkbusNo",
  "waterNoosaRiverdownstream",
  "sunshineClub",
  "beachPeregianBeach2",
  "beachLittleCoveNoosa2",
  "tewahant",
  "cooroyTown",
  "beachCherryVentureTeewah",
];

/** The line under each place in the collection. */
const PLACE_LINES = [
  "The bay, the beach and the park, all within a walk.",
  "One street, the sand on one side and the shops on the other.",
  "The bus interchange, the bars and the coffee.",
  "The river, the marina and most of the apartments.",
  "An exposed surf beach at the end of the coastal walk.",
  "A patrolled beach and a market twice a month.",
  "The bays you can only reach on foot, and the Spit.",
  "The marina, the main street and the ferry.",
  "Cooroy, Pomona and the hills behind the coast.",
  "Teewah, the Cooloola coast and K'Gari.",
];

const FEATURED = [
  {
    href: "/destinations/noosa-heads",
    key: "beachNoosaHeadsMain2",
    title: "Noosa Heads",
    line: "Start here if you have three days: the patrolled beach, the park on the point and the river mouth at the end of the street.",
  },
  {
    href: "/destinations/noosaville",
    key: "waterTheBoathouseFloating",
    title: "Noosaville",
    line: "Start here if you want the water rather than the sand, and an apartment that costs less than the beachfront.",
  },
  {
    href: "/destinations/other-beaches",
    key: "beachAlexandriaBay",
    title: "The park bays and the Spit",
    line: "Start here if you want the coast without a road behind it. Bring water, and check the park's alerts.",
  },
  {
    href: "/destinations/noosa-country",
    key: "wildCooroyHotel",
    title: "Noosa Country",
    line: "Start here if you have a car and a day to spare: two small towns, the hills, and the lake at the end of the river.",
  },
];

const SOURCES = [
  { label: "Visit Noosa — destinations", href: "https://www.visitnoosa.com.au/destinations" },
  {
    label: "Noosa Council — beaches and beach safety",
    href: "https://www.noosa.qld.gov.au/Community/About-Noosa/Noosa-Beaches-Beach-Safety",
  },
  { label: "QPWS — Noosa National Park", href: "https://parks.qld.gov.au/parks/noosa" },
  { label: "QPWS — Cooloola Recreation Area", href: "https://parks.qld.gov.au/parks/cooloola" },
];

export default function DestinationsPage() {
  return (
    <PageShell
      pattern="P01"
      kicker="The shire, in ten places"
      title="Destinations"
      standfirst="The common mistake is treating the shire as one place. These are the ten, and they are not interchangeable."
      hero={
        <Photo photo={photo(HERO)} ratio="wide" priority caption={false} credit={false} sizes="100vw" />
      }
      heroCredit={<PhotoCredit photo={photo(HERO)} />}
      breadcrumbs={[{ label: "Destinations" }]}
    >
      <section className="pat-intro">
        <div className="page">
          <div className="pat-intro__body copy stack-24">
            <p className="type-b2">
              Noosa is a shire, not a town. The headland, the strip, the Junction, the river and the
              country are different places with different shops, different beaches and different
              traffic, and the drive between two of them can be twenty minutes or five. Pick the
              base first, then work out what is within reach of it.
            </p>
            <p className="type-b2">
              Each place below answers the same questions in the same order: what it is, why people
              come, what it is actually like, where to eat, where to stay and how to get there.
              Where a figure would normally sit, the page links the authority that publishes it.
            </p>
            <Byline author={SITE.editor.name} role={SITE.editor.role} checked={PLACES_CHECKED} />
            <SourceList sources={SOURCES} retrieved={PLACES_CHECKED} />
          </div>
        </div>
      </section>

      <section className="pat-grid">
        <div className="page">
          <SectionTitle
            kicker="The ten"
            title="Ten places, and the one that suits the trip you are planning"
            intro={
              <p>
                The order is deliberate: the coast first, then the river, then the towns behind it.
                Nothing here is ranked, and nothing here is paid for.
              </p>
            }
          />
          <ul className="collection">
            {PLACES.map((place, index) => (
              <li key={place.slug} className="collection__cell">
                <p className="collection__label type-l1">
                  <span className="collection__num num">{String(index + 1).padStart(2, "0")}</span>
                  <Link href={`/destinations/${place.slug}`}>{place.name}</Link>
                </p>
                <Figure photo={photo(PLACE_KEYS[index])} ratio="card" zoom />
                <p className="collection__line type-b3">{PLACE_LINES[index]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pat-list">
        <div className="page">
          <SectionTitle
            kicker="Where to start"
            title="Four places, for four different trips"
            intro={<p>If you have not been before, one of these is the right first base.</p>}
          />
          <ul className="guide-list">
            {FEATURED.map((item) => (
              <li key={item.href} className="guide-item">
                <div>
                  <Figure photo={photo(item.key)} ratio="card" zoom sizes="(max-width: 639px) 100vw, 200px" />
                </div>
                <div className="guide-item__text">
                  <p className="type-l2">Place</p>
                  <h3 className="type-h1">
                    <Link href={item.href}>{item.title}</Link>
                  </h3>
                  <p className="type-b3">{item.line}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pat-pair">
        <div className="page">
          <SectionTitle
            kicker="Before you choose"
            title="Three things worth knowing about the shire"
            intro={<p>These are the three that change where you should stay.</p>}
          />
          <div className="pat-pair__grid">
            <div className="stack-12">
              <h3 className="type-h2">The names are local</h3>
              <p className="type-b3">
                Nobody here calls the whole place Noosa. There is the Heads, the Junction, the Ville,
                Tewantin and the country, and each has its own shops and its own traffic. Get the
                name wrong and the drive doubles.
              </p>
            </div>
            <div className="stack-12">
              <h3 className="type-h2">The beach is not the only water</h3>
              <p className="type-b3">
                The river runs from the bar past Noosaville and Tewantin to the lake at Cootharaba,
                and a ferry crosses it. On a still evening the water at Gympie Terrace is worth the
                drive, and it is a different day out from the sand.
              </p>
            </div>
            <div className="stack-12">
              <h3 className="type-h2">The car is the constraint</h3>
              <p className="type-b3">
                Parking at the headland and on Hastings Street is scarce and time-limited, and the
                bus interchange at Noosa Junction is the shire&apos;s hub. Choose the base that lets you
                leave the car where it is.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pat-note">
        <div className="page pat-note__grid">
          <LocalNote accent="Pick the base, not the beach.">
            <p>
              Most of the disappointment in Noosa comes from booking a room and then discovering
              what the place is like. Read the place page before the room, and the week works.
            </p>
          </LocalNote>
        </div>
      </section>

      <section className="pat-cta">
        <div className="page">
          <div className="stack-16" style={{ maxWidth: "var(--v4-wide)" }}>
            <p className="kicker type-l1">Next</p>
            <h2 className="type-d2">Where to stay, and what each base is good for</h2>
            <p className="type-b2">
              The stay directory lists the operators we hold, by place and by type, with no price
              and no rating, because we cannot verify either.
            </p>
            <Link className="button button--primary" href="/stay">
              Where to stay
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
