import type { Metadata } from "next";
import Link from "next/link";

import {
  Byline,
  Hero,
  IndexList,
  LocalNote,
  PageShell,
  Photo,
  PhotoStrip,
  SectionTitle,
  SourceList,
} from "@/components/site";
import { ALL_PHOTOS, type LibraryPhoto } from "@/data/photo-index";
import { GUIDES, GUIDES_CHECKED, GUIDES_NEXT } from "@/data/guides";
import { SITE } from "@/data/site";

/**
 * /guides — the hub.
 *
 * A hero, a short introduction, the four guides each with its own photograph,
 * a row of photographs, an index of what is inside, and two short sections.
 *
 * The page's one script accent is the hero kicker, so the note is set plain and
 * there is no newsletter band: the band's own note is in the script face and
 * would make two.
 */

export const metadata: Metadata = {
  title: "The guides",
  description:
    "Four long-form guides to the Noosa Shire: the coastal walk, a first week, the river and the hinterland. Each one is dated, sourced and written from here.",
  alternates: { canonical: "/guides" },
  openGraph: {
    title: `The guides · ${SITE.brand}`,
    description:
      "The long version of the walk, the week, the river and the country. Each one dated and sourced.",
    url: "/guides",
    type: "website",
  },
};

function photo(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) {
    throw new Error(`Guides hub: ${key} is not in the photograph library`);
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

/** What each guide is for, in the order the section lists them. */
const GUIDE_LINES = [
  "What the last kilometre is like, and the two ways to finish the walk.",
  "Seven days, built around the water, and the three things worth booking early.",
  "From the bar to the lake, and the two authorities that hold the rules for it.",
  "Two towns, a mountain, a lake, and the point where the shire stops.",
];

if (GUIDE_KEYS.length !== GUIDES.length || GUIDE_LINES.length !== GUIDES.length) {
  throw new Error(`Guides hub: ${GUIDES.length} guides and ${GUIDE_LINES.length} lines`);
}

/** A run of the subjects, none of them the hero and none a guide's own picture. */
const STRIP = [
  "beachNoosaHeadlandbeach",
  "wildCooroyWarMemorial",
  "waterNoosavillefromNoosa2",
  "beachWalkinNoosa",
  "wildQueenslandStateArchives6",
  "waterNoosaNorthShore4",
];

/** One credit line for the run, each author named with their licence. */
function credits(photos: LibraryPhoto[]): string {
  const seen = new Set<string>();
  for (const p of photos) seen.add(`${p.author} / Wikimedia Commons — ${p.licence}`);
  return `Photographs: ${[...seen].join("; ")}`;
}

const INDEX = GUIDES.map((guide) => ({
  label: guide.name,
  href: `/guides/${guide.slug}`,
}));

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
      head={
        <Hero
          photo={photo(HERO)}
          kicker="Long-form, and dated"
          title="The guides"
          line="Four pieces on the walk, the week, the river and the country, each one checked against the authority that publishes the rules."
        />
      }
    >
      {/* ── The introduction ───────────────────────────────────────── */}
      <section className="s-band">
        <p className="s-standfirst">
          The rest of the site answers a question. These four pages are the long version of it.
          What the coastal walk is actually like, how to spend a first week, what the river is
          from the bar to the lake, and what is behind the coast. They are the pages to read
          before you book anything.
        </p>
        <p className="s-lede" style={{ marginTop: "1rem" }}>
          Each one carries the date it was last read against its sources, and the date to read it
          again. Where we hold no verified figure, the page says so.
        </p>
      </section>

      {/* ── The four, each with its own picture ────────────────────── */}
      {GUIDES.map((guide, index) => (
        <section
          key={guide.slug}
          className={`s-band ${index % 2 === 0 ? "s-band--rule" : "s-band--wash"}`}
        >
          <div className={index % 2 === 0 ? "s-lead" : "s-pair"}>
            <Photo
              photo={photo(GUIDE_KEYS[index])}
              ratio={index % 2 === 0 ? "wide" : "photo"}
              sizes={index % 2 === 0 ? "(max-width: 900px) 100vw, 62vw" : "(max-width: 900px) 100vw, 40vw"}
            />
            <div>
              <SectionTitle as="h2" title={guide.name} />
              <p className="s-lede" style={{ marginTop: "0.75rem" }}>
                {GUIDE_LINES[index]}
              </p>
              <p style={{ marginTop: "1.25rem" }}>
                <Link className="s-link" href={`/guides/${guide.slug}`}>
                  Read the guide
                </Link>
              </p>
            </div>
          </div>
        </section>
      ))}

      {/* ── The row ────────────────────────────────────────────────── */}
      <section className="s-band s-band--tight s-band--rule">
        <PhotoStrip photos={STRIP.map(photo)} />
        <p className="s-shot__cap">
          <span className="s-shot__credit">{credits(STRIP.map(photo))}</span>
        </p>
      </section>

      {/* ── What is inside ─────────────────────────────────────────── */}
      <section className="s-band s-band--wash">
        <SectionTitle title="How the four are written" />
        <p className="s-lede" style={{ marginTop: "0.75rem" }}>
          Every one carries a date, links the authority instead of the number, and says what it
          does not know.
        </p>
        <div style={{ marginTop: "1.25rem" }}>
          <IndexList items={INDEX} columns={2} />
        </div>
      </section>

      {/* ── Before you plan ────────────────────────────────────────── */}
      <section className="s-band s-band--rule">
        <SectionTitle title="Read the place before the plan" />
        <p className="s-lede" style={{ marginTop: "0.75rem" }}>
          The place pages say what each base is like. Swell, wind and tide change through the day,
          so read the conditions page on the morning.
        </p>
        <div style={{ marginTop: "1.5rem" }}>
          <LocalNote plain>
            The coastal walk for a morning and a pair of shoes. A first week for the whole trip.
          </LocalNote>
        </div>
        <p style={{ marginTop: "1.5rem" }}>
          <Link className="s-link" href="/surf-and-weather">
            What the water is doing today
          </Link>
        </p>
      </section>

      {/* ── Who checked it, and against what ───────────────────────── */}
      <section className="s-band s-band--tight s-band--wash">
        <Byline
          author={SITE.editor.name}
          role={SITE.editor.role}
          written={GUIDES_CHECKED}
          next={GUIDES_NEXT}
        />
        <div style={{ marginTop: "1rem" }}>
          <SourceList sources={SOURCES} />
        </div>
      </section>
    </PageShell>
  );
}
