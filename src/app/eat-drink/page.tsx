import type { Metadata } from "next";
import Link from "next/link";

import {
  Byline,
  Hero,
  IndexList,
  LocalNote,
  PageShell,
  PhotoStrip,
  SectionTitle,
  SourceList,
} from "@/components/site";
import { ALL_PHOTOS, type LibraryPhoto } from "@/data/photo-index";
import { EATING, EATING_CHECKED } from "@/data/eatDrink";
import { SITE } from "@/data/site";

/**
 * /eat-drink — the hub.
 *
 * A hero, a short introduction, a row of photographs, the index of what is
 * inside, and two short sections. Nothing here is ranked and nothing here is
 * paid for.
 *
 * The page's one script accent is the hero kicker, so the note is set plain and
 * there is no newsletter band: the band's own note is in the script face and
 * would make two.
 */

export const metadata: Metadata = {
  title: "Where to eat and drink",
  description:
    "Four pages on the shire's tables: Hastings Street, Noosa Junction, Noosaville and the morning trade. Where we have checked, and where we have not.",
  alternates: { canonical: "/eat-drink" },
  openGraph: {
    title: `Where to eat and drink · ${SITE.brand}`,
    description:
      "The strip, the Junction, the river and breakfast. Four pages, and the honest version of each.",
    url: "/eat-drink",
    type: "website",
  },
};

function photo(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) {
    throw new Error(`Eat & Drink hub: ${key} is not in the photograph library`);
  }
  return record;
}

const HERO = "townHastingsStreetNoosa";

/** Six photographs, none of them the hero, each from a different part of the section. */
const STRIP = [
  "townBarLocaleRestaurant",
  "townNoosaBoathouseNoosaville",
  "townMobilecoffeevan",
  "townInteriorofPiccolino",
  "townNoosafarmersmarket",
  "townGrilledfishat",
];

/** One credit line for the run, each author named with their licence. */
function credits(photos: LibraryPhoto[]): string {
  const seen = new Set<string>();
  for (const p of photos) seen.add(`${p.author} / Wikimedia Commons — ${p.licence}`);
  return `Photographs: ${[...seen].join("; ")}`;
}

/** What each page is for, in the order the section lists them. */
const LINES = [
  "The strip, and the sand at the end",
  "The everyday centre, up the hill",
  "The river, and the tables on it",
  "The one meal nobody books",
];

if (LINES.length !== EATING.length) {
  throw new Error(`Eat & Drink hub: ${EATING.length} pages and ${LINES.length} lines`);
}

const INDEX = EATING.map((entry, index) => ({
  label: entry.navLabel,
  href: `/eat-drink/${entry.slug}`,
  meta: LINES[index],
}));

const SOURCES = [
  { label: "Visit Noosa — destinations", href: "https://www.visitnoosa.com.au/destinations" },
  {
    label: "Noosa Council — parking and transport",
    href: "https://www.noosa.qld.gov.au/Services-and-Facilities/Parking-and-Transport",
  },
  { label: "Noosa Farmers Market", href: "https://noosafarmersmarket.com.au/" },
  { label: "The Original Eumundi Markets", href: "https://eumundimarkets.com.au/" },
];

export default function EatDrinkPage() {
  return (
    <PageShell
      head={
        <Hero
          photo={photo(HERO)}
          kicker="Four places to sit down"
          title="Where to eat and drink"
          line="The strip, the Junction, the river and the morning van. Four pages, and none of them a list of the best."
        />
      }
    >
      {/* ── The introduction ───────────────────────────────────────── */}
      <section className="s-band">
        <p className="s-standfirst">
          I do not keep a list of the best restaurants in the shire, because the best one depends
          on the day you are having. What I can tell you is which street suits which meal, when
          the tables fill, and which of the places we have actually checked. Each page below holds
          the handful of operators we hold a record for, with a link to their own site, because
          the menu and the hours change and theirs is the version that is right.
        </p>
      </section>

      {/* ── The row ────────────────────────────────────────────────── */}
      <section className="s-band s-band--tight s-band--rule">
        <PhotoStrip photos={STRIP.map(photo)} />
        <p className="s-shot__cap">
          <span className="s-shot__credit">{credits(STRIP.map(photo))}</span>
        </p>
      </section>

      {/* ── What is inside ─────────────────────────────────────────── */}
      <section className="s-band s-band--rule">
        <SectionTitle title="The four, in the order a first visit needs them" />
        <p className="s-lede" style={{ marginTop: "0.75rem" }}>
          Three of them are places and the fourth is a meal. Together they cover most of what
          anybody eats here in a week.
        </p>
        <div style={{ marginTop: "1.25rem" }}>
          <IndexList items={INDEX} columns={2} />
        </div>
      </section>

      {/* ── Before you book ────────────────────────────────────────── */}
      <section className="s-band s-band--wash">
        <SectionTitle title="Two things that decide the table" />
        <p className="s-lede" style={{ marginTop: "0.75rem" }}>
          The school holidays and the weekends between Christmas and the end of January are when
          the shire is full, and a booking is the difference between a table and a wait. The rest
          of the year you can usually walk in. We do not print prices, hours or phone numbers: they
          change, and the operator&apos;s own page is the one that is right on the day.
        </p>
        <div style={{ marginTop: "1.5rem" }}>
          <LocalNote plain>
            Book the lunch rather than the dinner. The light is better and the beach is still open
            when you finish.
          </LocalNote>
        </div>
        <p style={{ marginTop: "1.5rem" }}>
          <Link className="s-link" href="/whats-on">
            What&apos;s on while you are here
          </Link>
        </p>
      </section>

      {/* ── Who checked it, and against what ───────────────────────── */}
      <section className="s-band s-band--tight s-band--rule">
        <Byline author={SITE.editor.name} role={SITE.editor.role} written={EATING_CHECKED} />
        <div style={{ marginTop: "1rem" }}>
          <SourceList sources={SOURCES} />
        </div>
      </section>
    </PageShell>
  );
}
