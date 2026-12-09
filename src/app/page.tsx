import type { Metadata } from "next";
import Link from "next/link";

import {
  ConditionsStrip,
  DatesList,
  Hero,
  LocalNote,
  OperatorCard,
  PageShell,
  Photo,
  PhotoStrip,
  PlacesRow,
  Quote,
  SectionTitle,
  SubscribeBand,
  type ConditionsCell,
  type DateItem,
  type PlaceCard,
} from "@/components/site";
import { EVENTS } from "@/data/events";
import { OPERATORS } from "@/data/operators";
import { ALL_PHOTOS, type LibraryPhoto } from "@/data/photo-index";
import { getPlace } from "@/data/places";
import { SITE } from "@/data/site";
import { fetchLiveBundle } from "@/lib/live-data";

/**
 * MSN-3400 — the front page, on the site kit.
 *
 * White ground, a sans for everything, capitals for the headings, one script
 * accent (the margin note), a serif only in the pull quote. The photographs
 * carry the page and the words are few.
 *
 * Every photograph is a key from ALL_PHOTOS, so the caption and the credit
 * come from the library and a corrected library corrects this page. No
 * photograph appears twice.
 */

export const metadata: Metadata = {
  title: "The bay, the point and the river",
  description:
    "A guide to Noosa Heads and the shire around it: the surf and weather today, the national park on the point, the river towns, the hinterland, and where to stay.",
  alternates: { canonical: "/" },
  openGraph: {
    title: `${SITE.brand} — ${SITE.tagline}`,
    description:
      "What the water is doing today, where to walk, where to eat and which part of the shire to sleep in.",
    url: "/",
    type: "website",
  },
};

/* ────────────────────────────────────────────────────────────────
 * The photographs. Keys only.
 * ──────────────────────────────────────────────────────────────── */

const HERO = "sunset";
const LEAD = "beachNoosaNationalPark";
const EAT = "townGympieTerraceNoosaville";

/** Six of the shire's places, each with its own photograph. */
const PLACES_SHOWN = [
  { slug: "noosa-heads", key: "headlandView", line: "The bay, the point and the park, all on foot." },
  { slug: "hastings-street", key: "hastings", line: "One street, with the sand on one side." },
  { slug: "noosa-junction", key: "townNoosaBusStation", line: "The buses, the bars and the coffee." },
  { slug: "noosaville", key: "waterNoosaRiverupstream", line: "The river, and most of the apartments." },
  { slug: "sunshine-beach", key: "sunshine", line: "A surf club, a village, and a long walk home." },
  { slug: "peregian-beach", key: "beachPeregianBeach", line: "Ten minutes north, and a slower morning." },
];

/** The coast and the country, with no two neighbours from the same family. */
const STRIP = [
  "beachNoosaHeadsMain3",
  "waterNoosaNorthShore2",
  "wildFlickrbrewbooksBanksia",
  "beachPeregianBeach3",
  "wildMountTinbeerwah",
  "beachGraniteBayBeach",
];

/** One base each: the beachfront strip, the hill by the park, the river. */
const STAY_SLUGS = ["netanya-noosa", "peppers-noosa", "noosa-lakes-resort"];

function photo(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) {
    throw new Error(`Front page: ${key} is not in the photograph library`);
  }
  return record;
}

/** The credit, in the words the kit uses under a single photograph. */
function creditLine(p: LibraryPhoto): string {
  return `Photo: ${p.author} / Wikimedia Commons — ${p.licence}`;
}

/** One credit line for a run of photographs, each author named with their licence. */
function credits(photos: LibraryPhoto[]): string {
  const seen = new Set<string>();
  for (const p of photos) seen.add(`${p.author} / Wikimedia Commons — ${p.licence}`);
  return `Photographs: ${[...seen].join("; ")}`;
}

const PLACES: PlaceCard[] = PLACES_SHOWN.map((entry) => {
  const place = getPlace(entry.slug);
  if (!place) {
    throw new Error(`Front page: no place "${entry.slug}"`);
  }
  return {
    slug: place.slug,
    name: place.name,
    line: entry.line,
    photo: photo(entry.key),
  };
});

const STAY = STAY_SLUGS.map((slug) => {
  const operator = OPERATORS.find((record) => record.slug === slug);
  if (!operator) {
    throw new Error(`Front page: no operator "${slug}"`);
  }
  return operator;
});

/* ────────────────────────────────────────────────────────────────
 * The dates. Absolute, with a year, in the order they fall.
 * ──────────────────────────────────────────────────────────────── */

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** Read an ISO date without a Date, so no timezone can move the day. */
function dayOf(iso: string): { day: number; month: string; year: number } {
  const [year, month, day] = iso.split("-").map(Number);
  return { day, month: MONTHS[month - 1], year };
}

function whenLabel(date: string, endDate?: string): string {
  const start = dayOf(date);
  if (!endDate) return `${start.day} ${start.month} ${start.year}`;
  const end = dayOf(endDate);
  if (end.year === start.year && end.month === start.month) {
    return `${start.day}–${end.day} ${start.month} ${start.year}`;
  }
  if (end.year === start.year) {
    return `${start.day} ${start.month} – ${end.day} ${end.month} ${end.year}`;
  }
  return `${start.day} ${start.month} ${start.year} – ${end.day} ${end.month} ${end.year}`;
}

/** The next dates in the calendar. The markets keep their own page. */
const DATES: DateItem[] = [...EVENTS]
  .sort((a, b) => a.date.localeCompare(b.date))
  .slice(0, 5)
  .map((event) => ({
    when: whenLabel(event.date, event.endDate),
    name: event.name,
    meta: event.place,
  }));

/* ────────────────────────────────────────────────────────────────
 * The page
 * ──────────────────────────────────────────────────────────────── */

export default async function HomePage() {
  const live = await fetchLiveBundle();

  /* The live values, straight from lib/live-data.ts. Nothing is typed in. */
  const conditions: ConditionsCell[] = [
    {
      label: "Swell",
      value: [live.surf.value, live.surf.secondary].filter(Boolean).join(" · "),
      source: live.surf.source,
    },
    { label: "Wind", value: live.wind.value, source: live.wind.source },
    { label: "Tide", value: live.tide.value, source: live.tide.source },
    { label: "UV", value: live.uv.value, source: live.uv.source },
  ];

  return (
    <PageShell
      head={
        <Hero
          photo={photo(HERO)}
          kicker="The bay, the park and the river"
          title="Noosa Heads"
          line="The bay, the park over the point, and the river at the end of the street."
        />
      }
    >

      {/* ── Standfirst ─────────────────────────────────────────────── */}
      <section className="s-band">
        <p className="s-standfirst">
          I live up the hill from the bay, and I still read the sign at the top
          of the beach before I swim. Noosa Heads is small enough to learn in a
          weekend: a patrolled beach, a national park over the point, and the
          river towns just inland. This is what the water is doing today, where
          I would walk, and which part of the shire to sleep in.
        </p>
      </section>

      {/* ── Today ──────────────────────────────────────────────────── */}
      <section className="s-band s-band--tight">
        <SectionTitle title="Today at Noosa" />
        <div style={{ marginTop: "1rem" }}>
          <ConditionsStrip cells={conditions} />
        </div>
      </section>

      {/* ── Lead story ─────────────────────────────────────────────── */}
      <section className="s-band s-band--rule">
        <div className="s-lead">
          <Photo
            photo={photo(LEAD)}
            ratio="wide"
            sizes="(max-width: 900px) 100vw, 62vw"
          />
          <div>
            <SectionTitle title="The walk around the point" />
            <p className="s-lede" style={{ marginTop: "0.75rem" }}>
              The track leaves the car park at the top of the hill and follows
              the coast south, past Hell&apos;s Gates, to bays you can only
              reach on foot. Turn back whenever you like; the park publishes
              the alerts before you set out.
            </p>
            <div style={{ marginTop: "1.25rem" }}>
              <LocalNote plain>
                Leave the car where you sleep. The headland car park fills
                early in summer.
              </LocalNote>
            </div>
          </div>
        </div>
      </section>

      {/* ── Six places ─────────────────────────────────────────────── */}
      <section className="s-band">
        <SectionTitle title="Six places, and what each one is for" />
        <div style={{ marginTop: "1.5rem" }}>
          <PlacesRow places={PLACES} />
        </div>
      </section>

      {/* ── Eat and drink ──────────────────────────────────────────── */}
      <section className="s-band s-band--wash">
        <div className="s-pair">
          <Photo
            photo={photo(EAT)}
            ratio="photo"
            sizes="(max-width: 900px) 100vw, 56vw"
          />
          <div>
            <SectionTitle title="Where to eat" />
            <p className="s-lede" style={{ marginTop: "0.75rem" }}>
              Hastings Street for dinner, the river for a long lunch, and the
              Junction when I do not want to queue. The tables on the strip
              fill in the school holidays; the rest of the year they are easy.
            </p>
            <div style={{ marginTop: "1.5rem" }}>
              <Quote>
                In December you queue for a table. In May you get the one by
                the window.
              </Quote>
            </div>
            <p style={{ marginTop: "1.5rem" }}>
              <Link className="s-link" href="/eat-drink">
                The eating guide
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* ── The coast in pictures ──────────────────────────────────── */}
      <section className="s-band s-band--tight">
        <PhotoStrip photos={STRIP.map(photo)} />
        <p className="s-shot__cap">
          <span className="s-shot__credit">{credits(STRIP.map(photo))}</span>
        </p>
      </section>

      {/* ── Where to stay ──────────────────────────────────────────── */}
      <section className="s-band s-band--rule">
        <SectionTitle title="Where to stay" />
        <p className="s-lede" style={{ marginTop: "0.75rem" }}>
          The shire is not one place to sleep. The strip is the expensive
          base; the river has most of the apartments. I would pick the base
          before the restaurant.
        </p>
        <div className="s-stay" style={{ marginTop: "1.5rem" }}>
          {STAY.map((operator) => (
            <OperatorCard
              key={operator.slug}
              name={operator.name}
              line={operator.oneLine}
              place={operator.place}
              href={operator.href}
              note={operator.disclosure}
            />
          ))}
        </div>
      </section>

      {/* ── What is on ─────────────────────────────────────────────── */}
      <section className="s-band">
        <SectionTitle title="What&apos;s on" />
        <p className="s-lede" style={{ marginTop: "0.75rem" }}>
          The next dates, in the order they fall. Each one has its own page,
          with the organiser and the day it was last checked.
        </p>
        <div style={{ marginTop: "1.25rem" }}>
          <DatesList items={DATES} />
        </div>
        <p style={{ marginTop: "1.25rem" }}>
          <Link className="s-link" href="/whats-on">
            All the dates
          </Link>
        </p>
      </section>

      {/* ── The monthly note ───────────────────────────────────────── */}
      <SubscribeBand />
    </PageShell>
  );
}
