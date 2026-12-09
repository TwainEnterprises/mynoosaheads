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
import { ACTIVITIES, ACTIVITIES_CHECKED } from "@/data/seeDo";
import { SITE } from "@/data/site";

/**
 * /see-do — the hub.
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
  title: "What to see and do",
  description:
    "Eight pages on the things the Noosa Shire is actually good at: the beaches, the national park, the walks, the water, the surf, the fishing, the kids and the rain.",
  alternates: { canonical: "/see-do" },
  openGraph: {
    title: `What to see and do · ${SITE.brand}`,
    description:
      "A beach, a walk, a paddle, a drive or a table. Eight pages, and the honest version of each one.",
    url: "/see-do",
    type: "website",
  },
};

function photo(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) {
    throw new Error(`See & Do hub: ${key} is not in the photograph library`);
  }
  return record;
}

const HERO = "wildNoosaNationalPark2";

/** Six photographs, none of them the hero, each from a different part of the section. */
const STRIP = [
  "beachNoosaHeadsMain5",
  "parkWalk",
  "waterNoosawaters",
  "longboards",
  "waterBeachfishingat2",
  "beachSandcastleat",
];

/** One credit line for the run, each author named with their licence. */
function credits(photos: LibraryPhoto[]): string {
  const seen = new Set<string>();
  for (const p of photos) seen.add(`${p.author} / Wikimedia Commons — ${p.licence}`);
  return `Photographs: ${[...seen].join("; ")}`;
}

/** What each page is for, in the order the section lists them. */
const LINES = [
  "Which sand is patrolled",
  "The tracks, and the alerts",
  "Four walks, and the water",
  "The river, the ferry, the bar",
  "The point and the beach breaks",
  "Three waters, three sets of rules",
  "Calm water, short walks",
  "What still works in a downpour",
];

if (LINES.length !== ACTIVITIES.length) {
  throw new Error(`See & Do hub: ${ACTIVITIES.length} pages and ${LINES.length} lines`);
}

const INDEX = ACTIVITIES.map((activity, index) => ({
  label: activity.navLabel,
  href: `/see-do/${activity.slug}`,
  meta: LINES[index],
}));

const SOURCES = [
  { label: "Visit Noosa — destinations", href: "https://www.visitnoosa.com.au/destinations" },
  {
    label: "Noosa Council — beaches and beach safety",
    href: "https://www.noosa.qld.gov.au/Community/About-Noosa/Noosa-Beaches-Beach-Safety",
  },
  { label: "QPWS — Noosa National Park", href: "https://parks.qld.gov.au/parks/noosa" },
  { label: "QPWS — park alerts", href: "https://parks.qld.gov.au/park-alerts" },
];

export default function SeeDoPage() {
  return (
    <PageShell
      head={
        <Hero
          photo={photo(HERO)}
          kicker="Eight ways to spend a day"
          title="What to see and do"
          line="A beach, a walk, a paddle, a drive or a table. Two things a day is a full day here."
        />
      }
    >
      {/* ── The introduction ───────────────────────────────────────── */}
      <section className="s-band">
        <p className="s-standfirst">
          The list of things to do here is shorter than the brochures say, and that is the point.
          Most of it needs no ticket, and most of it starts from the same few car parks. These
          eight pages are the ones worth planning around. Where a rule, a fee or a patrol hour
          applies, the page links the authority that publishes it, because I would rather send you
          to the sign than print a number that will be wrong by summer.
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
        <SectionTitle title="The eight, in the order a first visit needs them" />
        <p className="s-lede" style={{ marginTop: "0.75rem" }}>
          The order runs from the sand to the river to the weather. Eating has its own section.
        </p>
        <div style={{ marginTop: "1.25rem" }}>
          <IndexList items={INDEX} columns={3} />
        </div>
      </section>

      {/* ── Before you plan ────────────────────────────────────────── */}
      <section className="s-band s-band--wash">
        <SectionTitle title="Three things that decide the day" />
        <p className="s-lede" style={{ marginTop: "0.75rem" }}>
          The car park fills early in summer and the bus is easier than the car. The flags are the
          authority on the sand, and the bays inside the park are not watched at all. The rain here
          is short and heavy, and it can close a track for an afternoon.
        </p>
        <div style={{ marginTop: "1.5rem" }}>
          <LocalNote plain>
            Read the park alerts and the forecast on the morning, not the week before.
          </LocalNote>
        </div>
        <p style={{ marginTop: "1.5rem" }}>
          <Link className="s-link" href="/surf-and-weather">
            What the water is doing today
          </Link>
        </p>
      </section>

      {/* ── Who checked it, and against what ───────────────────────── */}
      <section className="s-band s-band--tight s-band--rule">
        <Byline author={SITE.editor.name} role={SITE.editor.role} written={ACTIVITIES_CHECKED} />
        <div style={{ marginTop: "1rem" }}>
          <SourceList sources={SOURCES} />
        </div>
      </section>
    </PageShell>
  );
}
