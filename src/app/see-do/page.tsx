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
  SectionTitle,
  SourceList,
} from "@/components/site";
import { ALL_PHOTOS, type LibraryPhoto } from "@/data/photo-index";
import { SITE } from "@/data/site";

/**
 * /see-do — the hub, on the T3c index template.
 *
 * Eight children, in the order a first visit needs them, then four days that
 * show how the section is used. Seven patterns, each used once. Nothing here
 * is ranked and nothing here is paid for.
 */

export const metadata: Metadata = {
  title: "What to see and do in the shire",
  description:
    "Eight pages on the things the Noosa Shire is actually good at: the beaches, the national park, the walks, the water, the surf, the fishing, the kids and the rain.",
  alternates: { canonical: "/see-do" },
};

/** The date a person last read this page against its sources. */
const CHECKED = "7 December 2026";

function photo(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) {
    throw new Error(`See & Do hub: ${key} is not in the photograph library`);
  }
  return record;
}

const HERO = "wildNoosaNationalPark2";

/** The eight children, in the order the section uses them. */
const CHILDREN = [
  {
    href: "/see-do/beaches",
    label: "The beaches",
    key: "beachNoosaHeadsbeach4",
    line: "Which sand is patrolled, which bay needs a walk, and where the flags are.",
  },
  {
    href: "/see-do/national-park",
    label: "Noosa National Park",
    key: "wildFlickrbrewbooksBanksia2",
    line: "The tracks that start at the end of the street, and the alerts that close them.",
  },
  {
    href: "/see-do/walks",
    label: "Walks",
    key: "walkway",
    line: "Four walks, the distances the park publishes, and the one that needs water.",
  },
  {
    href: "/see-do/water",
    label: "On the water",
    key: "waterNoosawaters",
    line: "The river, the ferry, the hire, and the bar that catches people out.",
  },
  {
    href: "/see-do/surf",
    label: "Surf",
    key: "longboards",
    line: "The point, the beach breaks, and what the wind does to both.",
  },
  {
    href: "/see-do/fishing",
    label: "Fishing",
    key: "waterBeachfishingat2",
    line: "The river, the rocks and the beach, with the rules that apply to each.",
  },
  {
    href: "/see-do/with-kids",
    label: "With kids",
    key: "beachSandcastleat",
    line: "The calm water, the short walks, and the ferry ride that buys an hour.",
  },
  {
    href: "/see-do/rainy-day",
    label: "When it rains",
    key: "beachNoosaNo",
    line: "What still works in a downpour, and what closes.",
  },
];

/** Four shapes of day, each with the page that goes with it. */
const DAYS = [
  {
    href: "/see-do/beaches",
    section: "The beaches",
    title: "A day on the sand",
    key: "beachNoosaHeadsbeach5",
    line: "Main Beach in the morning, the boardwalk for lunch, and Little Cove before the light goes.",
  },
  {
    href: "/see-do/walks",
    section: "Walks",
    title: "A day on foot",
    key: "beachCaterpillartrain",
    line: "The coastal track out to the bays, with the bus back from the far end.",
  },
  {
    href: "/see-do/water",
    section: "On the water",
    title: "A day on the river",
    key: "waterNoosavillefromNoosa2",
    line: "A paddle from the foreshore, the ferry across, and the light on the Terrace at the end of it.",
  },
  {
    href: "/see-do/rainy-day",
    section: "When it rains",
    title: "A day in the rain",
    key: "beachNoosaRUCField",
    line: "The drive through the country towns, and the surf club window when it clears.",
  },
];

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
      pattern="P01"
      kicker="Eight ways to spend a day"
      title="What to see and do in the shire"
      standfirst="Eight pages, one for each thing the shire is genuinely good at, and the honest version of every one of them."
      hero={
        <Photo photo={photo(HERO)} ratio="wide" priority caption={false} credit={false} sizes="100vw" />
      }
      heroCredit={<PhotoCredit photo={photo(HERO)} />}
      breadcrumbs={[{ label: "See & Do" }]}
    >
      <section className="pat-intro">
        <div className="page">
          <div className="pat-intro__body copy stack-24">
            <p className="type-b2">
              The list of things to do here is shorter than the brochures suggest, and that is the
              point. A day in the shire is a beach, a walk, a paddle, a drive or a table, and the
              eight pages below are the ones worth planning around. Most of what they describe needs
              no ticket, and most of it starts from the same few car parks.
            </p>
            <p className="type-b2">
              Eating has its own section and the markets have their own calendar, so neither is
              repeated here. Where a rule, a fee or a patrol hour applies, the page links the
              authority that publishes it. We do not print a number that will be wrong by summer.
            </p>
            <Byline author={SITE.editor.name} role={SITE.editor.role} checked={CHECKED} />
            <SourceList sources={SOURCES} retrieved={CHECKED} />
          </div>
        </div>
      </section>

      <section className="pat-grid">
        <div className="page">
          <SectionTitle
            kicker="The eight"
            title="Eight pages, in the order a first visit needs them"
            intro={
              <p>
                The order runs from the sand to the river to the weather. Nothing here is ranked,
                and nothing here is paid for.
              </p>
            }
          />
          <ul className="collection">
            {CHILDREN.map((child, index) => (
              <li key={child.href} className="collection__cell">
                <p className="collection__label type-l1">
                  <span className="collection__num num">{String(index + 1).padStart(2, "0")}</span>
                  <Link href={child.href}>{child.label}</Link>
                </p>
                <Figure photo={photo(child.key)} ratio="card" zoom />
                <p className="collection__line type-b3">{child.line}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pat-list">
        <div className="page">
          <SectionTitle
            kicker="Where to start"
            title="Four days, and the page that goes with each"
            intro={<p>If you have one day, one of these is the right shape for it.</p>}
          />
          <ul className="guide-list">
            {DAYS.map((day) => (
              <li key={day.title} className="guide-item">
                <div>
                  <Figure photo={photo(day.key)} ratio="card" zoom sizes="(max-width: 639px) 100vw, 200px" />
                </div>
                <div className="guide-item__text">
                  <p className="type-l2">{day.section}</p>
                  <h3 className="type-h1">
                    <Link href={day.href}>{day.title}</Link>
                  </h3>
                  <p className="type-b3">{day.line}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pat-pair">
        <div className="page">
          <SectionTitle
            kicker="Before you plan"
            title="Three things that decide the day"
            intro={<p>None of these is a rule. All of them change what the day looks like.</p>}
          />
          <div className="pat-pair__grid">
            <div className="stack-12">
              <h3 className="type-h2">The car park is the constraint</h3>
              <p className="type-b3">
                The headland car park and the bays along Hastings Street fill early in summer and
                are time-limited. The bus interchange at Noosa Junction is the shire&apos;s hub, and the
                council publishes both the parking rules and the routes.
              </p>
            </div>
            <div className="stack-12">
              <h3 className="type-h2">The flags are the authority</h3>
              <p className="type-b3">
                Main Beach, Sunshine Beach and Peregian are patrolled in a marked section, and the
                sign at the top of the sand lists the warnings for the day. The bays inside the
                national park are not watched at all.
              </p>
            </div>
            <div className="stack-12">
              <h3 className="type-h2">The rain is short and heavy</h3>
              <p className="type-b3">
                The subtropics do not drizzle. A downpour can close a track and flood a road for an
                afternoon. The park posts alerts, the bureau posts the forecast, and both are worth
                reading before you set out.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pat-index">
        <div className="page">
          <SectionTitle
            kicker="Not on this page"
            title="The things people look for that live elsewhere"
            tight
          />
          <IndexList
            groups={[
              {
                heading: "Eating and drinking",
                links: [
                  { label: "Eat & Drink", href: "/eat-drink" },
                  { label: "Coffee and breakfast", href: "/eat-drink/coffee-and-breakfast" },
                ],
              },
              {
                heading: "Shopping",
                links: [
                  { label: "Hastings Street", href: "/destinations/hastings-street" },
                  { label: "Noosa Junction", href: "/destinations/noosa-junction" },
                ],
              },
              {
                heading: "Arts and culture",
                links: [
                  { label: "What's on", href: "/whats-on" },
                  { label: "Noosa Regional Gallery", href: "https://www.noosaregionalgallery.com.au/" },
                ],
              },
              {
                heading: "Today",
                links: [
                  { label: "Surf & weather", href: "/surf-and-weather" },
                  { label: "Fishing report", href: "/fishing" },
                ],
              },
            ]}
          />
        </div>
      </section>

      <section className="pat-note">
        <div className="page pat-note__grid">
          <LocalNote accent="Two things a day.">
            <p>
              The distances are short and the light is good for ten hours. Two things a day is a
              full day here. Three is a week in three days, and you will remember none of it.
            </p>
          </LocalNote>
        </div>
      </section>

      <section className="pat-cta">
        <div className="page">
          <div className="stack-16" style={{ maxWidth: "var(--v4-wide)" }}>
            <p className="kicker type-l1">Before you go</p>
            <h2 className="type-d2">The water changes by the hour, and one page says so</h2>
            <p className="type-b2">
              Swell, wind, tide and UV are pulled from the bureau and the marine forecast through
              the day. Read them before you choose between the point and the beach.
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
