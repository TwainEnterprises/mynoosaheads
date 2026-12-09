import type { Metadata } from "next";
import Link from "next/link";

import {
  Byline,
  Hero,
  IndexList,
  PageShell,
  PlacesRow,
  SectionTitle,
  SourceList,
  type PlaceCard,
} from "@/components/site";
import { ALL_PHOTOS, type LibraryPhoto } from "@/data/photo-index";
import { PLACES, PLACES_CHECKED } from "@/data/places";
import { SITE } from "@/data/site";

/**
 * /destinations — the ten places, as a row and as an index.
 *
 * A hub is edited, not chronological: the places appear in the order a reader
 * needs them, and the order changes only when the content model does. The
 * photograph row is for choosing; the plain index under it is for reading the
 * page the way a list is read.
 *
 * The page's one script accent is the hero kicker, so it carries no newsletter
 * band: the band's own note is set in the script face and would make two.
 * Nothing here is ranked and nothing here is paid for.
 */

export const metadata: Metadata = {
  title: "Destinations",
  description:
    "The ten places of the Noosa Shire: the headland, the strip, the Junction, the river, the southern beaches, the park bays, Tewantin, the country and the coast beyond.",
  alternates: { canonical: "/destinations" },
  openGraph: {
    title: `Destinations · ${SITE.brand}`,
    description:
      "The ten places of the Noosa Shire, what each one is for, and which base suits the trip you are planning.",
    url: "/destinations",
    type: "website",
  },
};

function photo(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) {
    throw new Error(`Destinations hub: ${key} is not in the photograph library`);
  }
  return record;
}

const HERO = "riverTown";

/**
 * One photograph per place, none of them used twice on this page. The keys
 * are the library's; the caption and the credit come with them.
 */
const PLACE_KEYS = [
  "beachNoosaHeadsMain",
  "townHastingsStreetNoosa",
  "townNoosaBusStation",
  "townGympieTerraceNoosaville",
  "sunshineClub",
  "peregianShops",
  "graniteBay",
  "townMainstreetTewantin",
  "cooroyTown",
  "wildCooloolaRegionGreat2",
];

/** One line under each place in the row, in the order the places are listed. */
const PLACE_LINES = [
  "The patrolled beach, the park over the point and the river mouth.",
  "One street, with the sand on one side and the shops on the other.",
  "The bus interchange, the bars and the coffee, ten minutes up the hill.",
  "The river, the marina and most of the apartments.",
  "An exposed surf beach at the end of the coastal walk.",
  "A patrolled beach, a square of shops, and a market twice a month.",
  "The bays you can only reach on foot, and the Spit.",
  "The marina, the main street and the ferry to the North Shore.",
  "Cooroy, Pomona and the hills behind the coast.",
  "Teewah, the Cooloola coast and K'Gari.",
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

if (PLACE_KEYS.length !== PLACES.length || PLACE_LINES.length !== PLACES.length) {
  throw new Error(
    `Destinations hub: ${PLACES.length} places, ${PLACE_KEYS.length} photographs, ${PLACE_LINES.length} lines`,
  );
}

const ROW: PlaceCard[] = PLACES.map((place, index) => ({
  slug: place.slug,
  name: place.name,
  line: PLACE_LINES[index],
  photo: photo(PLACE_KEYS[index]),
}));

/** The plain index: every place on the page, and the line its hero carries. */
const INDEX = PLACES.map((place) => ({
  label: place.name,
  href: `/destinations/${place.slug}`,
  meta: place.kicker,
}));

export default function DestinationsPage() {
  return (
    <PageShell
      head={
        <Hero
          photo={photo(HERO)}
          kicker="The shire, in ten places"
          title="Destinations"
          line="Ten places, and they are not interchangeable."
        />
      }
    >
      {/* ── The introduction ───────────────────────────────────────── */}
      <section className="s-band">
        <p className="s-standfirst">
          Noosa is a shire, not a town. The headland, the strip, the Junction, the river and the
          country are different places with different shops, different beaches and different
          traffic, and the drive between two of them can be twenty minutes or five. I would pick
          the base first, then work out what is within reach of it. These are the ten.
        </p>
      </section>

      {/* ── The ten, as a row ──────────────────────────────────────── */}
      <section className="s-band s-band--rule">
        <SectionTitle title="The ten places, and what each one is for" />
        <p className="s-lede" style={{ marginTop: "0.75rem" }}>
          The order is deliberate: the coast first, then the river, then the towns behind it.
          Nothing here is ranked, and nothing here is paid for.
        </p>
        <div style={{ marginTop: "1.5rem" }}>
          <PlacesRow places={ROW} />
        </div>
      </section>

      {/* ── The same ten, as a plain index ─────────────────────────── */}
      <section className="s-band s-band--wash">
        <SectionTitle title="The same ten, as a plain list" />
        <p className="s-lede" style={{ marginTop: "0.75rem" }}>
          No photographs here, only the names and the line each place opens with. Every place page
          answers the same questions in the same order: what it is, four things worth knowing, where
          to eat, where to stay and how to get there. Read the place before the room; it is the
          cheapest part of the booking.
        </p>
        <div style={{ marginTop: "1.25rem" }}>
          <IndexList items={INDEX} columns={3} />
        </div>
        <p style={{ marginTop: "1.5rem" }}>
          <Link className="s-link" href="/stay">
            Where to stay, by place and by type
          </Link>
        </p>
      </section>

      {/* ── Who checked it, and against what ───────────────────────── */}
      <section className="s-band s-band--tight s-band--rule">
        <Byline author={SITE.editor.name} role={SITE.editor.role} written={PLACES_CHECKED} />
        <div style={{ marginTop: "1rem" }}>
          <SourceList sources={SOURCES} />
        </div>
      </section>
    </PageShell>
  );
}
