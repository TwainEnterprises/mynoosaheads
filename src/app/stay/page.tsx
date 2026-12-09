import type { Metadata } from "next";
import Link from "next/link";

import {
  Byline,
  Hero,
  OperatorCard,
  PageShell,
  PhotoStrip,
  SectionTitle,
  SourceList,
} from "@/components/site";
import {
  OPERATORS_CHECKED,
  filterOperators,
  operatorsInCategory,
  placeFacets,
  typeFacets,
  type Facet,
} from "@/data/operators";
import { ALL_PHOTOS, type LibraryPhoto } from "@/data/photo-index";
import { SITE } from "@/data/site";

/**
 * /stay — where to stay, as a directory.
 *
 * The filters are plain GET forms, so they work with no script at all:
 * `/stay?type=apartments`, `/stay?place=hastings-street`, or both. The
 * navigation and the place pages already link here that way, so the page
 * answers those URLs rather than inventing its own.
 *
 * The cards carry a photograph, the name, the place and one honest line.
 * Nothing here shows a price, a rating or availability, because we cannot
 * verify any of them and a wrong number is worse than no number. Nothing is
 * paid for, so nothing is flagged Sponsored, and the page says so in its last
 * line.
 *
 * The page's one script accent is the hero kicker.
 */

export const metadata: Metadata = {
  title: "Where to stay",
  description:
    "Every place to stay we hold in the Noosa Shire, by place and by type. No prices, no ratings, no availability, and no booking agreements yet.",
  alternates: { canonical: "/stay" },
  openGraph: {
    title: `Where to stay · ${SITE.brand}`,
    description:
      "The places to stay we hold in the Noosa Shire, by place and by type, with no price and no rating.",
    url: "/stay",
    type: "website",
  },
};

function photo(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) throw new Error(`Stay page: ${key} is not in the photograph library`);
  return record;
}

const HERO = "townBeachfronthotelHastings3";

/**
 * The photo row. It shows the kinds of place people sleep in and names no
 * business: we hold no photograph of any operator's premises, so none is
 * printed under a business name.
 */
const STRIP = [
  "townBeachfronthotelHastings",
  "townOceanfronthotel",
  "townNoosaQuays",
  "waterHousesinNoosa",
  "townBoardwalkinNoosa",
  "waterNoosaHarbourResort",
];

/**
 * One photograph per operator, and each is a photograph of the place the
 * operator sits in — the street, the beach or the river — never a picture of
 * somebody else's building under this operator's name. No key is used twice,
 * so no two cards carry the same picture, and none is used in the row above.
 */
const OPERATOR_PHOTOS: Record<string, string> = {
  "netanya-noosa": "townHastingsStreetNoosa",
  "tingirana-noosa": "townHastingsStreetNoosa2",
  "seahaven-noosa": "hastings2",
  "peppers-noosa": "beachNoosaHeadsMain2",
  "noosa-luxury-holidays": "townNoosaHeadsMain2",
  "noosa-lakes-resort": "townGympieTerraceNoosaville",
  "noosa-river-holiday-park": "waterNoosawaters",
  "big4-park-lane-noosa-north-shore": "waterNoosaNorthShore2",
};

/**
 * The six ways to stay, as the navigation names them. Two of them we hold
 * nothing in yet, and the rail shows them with a zero rather than hiding
 * them, so a link from the navigation lands on an answer instead of a
 * different list.
 */
const TYPE_LABELS: Array<[string, string]> = [
  ["hotels-resorts", "Hotels and resorts"],
  ["apartments", "Apartments"],
  ["houses", "Houses and holiday letting"],
  ["caravan-camping", "Caravan and camping"],
  ["retreats-bed-breakfast", "Retreats and bed and breakfast"],
  ["unique-stays", "Unique stays"],
];

const SOURCES = [
  { label: "Visit Noosa — where to stay", href: "https://www.visitnoosa.com.au/stay" },
  {
    label: "Noosa Council — parking and transport",
    href: "https://www.noosa.qld.gov.au/Services-and-Facilities/Parking-and-Transport",
  },
];

/* Every place to stay carries a photograph. An operator added to the data
   without one fails here rather than rendering a card with a hole in it. */
for (const operator of operatorsInCategory("stay")) {
  if (!OPERATOR_PHOTOS[operator.slug]) {
    throw new Error(`Stay page: no photograph for "${operator.slug}"`);
  }
}

/* No key is used twice on this page: not between two cards, and not between
   a card and the photo row above it. */
{
  const used = [HERO, ...STRIP, ...Object.values(OPERATOR_PHOTOS)];
  const twice = used.filter((key, index) => used.indexOf(key) !== index);
  if (twice.length) {
    throw new Error(`Stay page: photograph used twice — ${[...new Set(twice)].join(", ")}`);
  }
}

/** The credit for a run of photographs, each author named with their licence. */
function credits(keys: string[]): string {
  const seen = new Set<string>();
  for (const key of keys) {
    const p = photo(key);
    seen.add(`${p.author} / Wikimedia Commons — ${p.licence}`);
  }
  return `Photographs: ${[...seen].join("; ")}`;
}

/**
 * One rail of filters. Each chip is a submit button in a GET form, so a
 * reader with no script still gets a filtered page, and the other rail's
 * choice rides along in a hidden field.
 */
function FilterRail({
  param,
  facets,
  active,
  other,
  label,
  clearLabel,
}: {
  param: "type" | "place";
  facets: Facet[];
  active?: string;
  other?: string;
  label: string;
  clearLabel: string;
}) {
  const otherParam = param === "type" ? "place" : "type";
  const clearHref = other ? `/stay?${otherParam}=${other}` : "/stay";
  return (
    <>
      {/* The stylesheet's one small-caps label rule, reused rather than added to. */}
      <p className="s-foot__head">{label}</p>
      <form className="s-filters" method="get" action="/stay" aria-label={label}>
        {other ? <input type="hidden" name={otherParam} value={other} /> : null}
        {facets.map((facet) => (
          <button
            key={facet.key}
            className="s-filter"
            type="submit"
            name={param}
            value={facet.key}
            aria-pressed={active === facet.key}
          >
            {facet.label} · {facet.count}
          </button>
        ))}
        {active ? (
          <Link className="s-filter" href={clearHref} scroll={false}>
            {clearLabel}
          </Link>
        ) : null}
      </form>
    </>
  );
}

export default function StayPage({
  searchParams,
}: {
  searchParams?: { place?: string; type?: string };
}) {
  const all = operatorsInCategory("stay");
  const held = typeFacets(all);
  const places = placeFacets(all);

  /* The rail shows the six types the navigation links, counted from what we
     hold. A type with no operator is shown with a zero, not hidden. */
  const types: Facet[] = TYPE_LABELS.map(([key, label]) => ({
    key,
    label,
    count: held.find((facet) => facet.key === key)?.count ?? 0,
  }));

  const asked = {
    place: typeof searchParams?.place === "string" ? searchParams.place : undefined,
    type: typeof searchParams?.type === "string" ? searchParams.type : undefined,
  };

  /* A place we hold nothing in falls back to every place, so a stale link or
     a hand-typed URL never lands on an empty page with no way out. A type is
     always answered, because the navigation links all six. */
  const known = {
    place: places.some((facet) => facet.key === asked.place) ? asked.place : undefined,
    type: types.some((facet) => facet.key === asked.type) ? asked.type : undefined,
  };

  const shown = filterOperators(all, known);
  const filtered = Boolean(known.place || known.type);
  const noun = shown.length === 1 ? "place to stay" : "places to stay";
  const where = [
    known.place ? places.find((facet) => facet.key === known.place)?.label : null,
    known.type ? types.find((facet) => facet.key === known.type)?.label : null,
  ].filter(Boolean);

  /* The card photographs are place photographs, so the page names whoever
     took each one. The kit's card prints the picture and no credit. */
  const cardKeys = shown
    .map((operator) => OPERATOR_PHOTOS[operator.slug])
    .filter((key): key is string => Boolean(key));

  return (
    <PageShell
      head={
        <Hero
          photo={photo(HERO)}
          kicker="Where to stay"
          title="Where to stay"
          line="Pick the base before the room."
        />
      }
    >
      {/* ── The introduction, and what it rests on ─────────────────── */}
      <section className="s-band">
        <p className="s-standfirst">
          The shire is not one place to sleep. Hastings Street is the beachfront strip, Noosa
          Junction is the bus hub and the bars, Noosaville is the river, and Tewantin is the ferry
          and the marina. The base decides the week: how far the sand is, whether you need a car,
          and what the street sounds like at eleven at night.
        </p>
        <div style={{ marginTop: "1.5rem" }}>
          <Byline author={SITE.editor.name} role={SITE.editor.role} written={OPERATORS_CHECKED} />
        </div>
        <div style={{ marginTop: "1rem" }}>
          <SourceList sources={SOURCES} />
        </div>
      </section>

      {/* ── The photo row ──────────────────────────────────────────── */}
      <section className="s-band s-band--tight">
        <PhotoStrip photos={STRIP.map(photo)} columns={6} ratio="portrait" />
        <p className="s-shot__cap">
          <span className="s-shot__credit">{credits(STRIP)}</span>
        </p>
      </section>

      {/* ── The directory ──────────────────────────────────────────── */}
      <section className="s-band s-band--rule">
        <SectionTitle title="The places to stay we hold" />
        <p className="s-lede" style={{ marginTop: "0.75rem" }}>
          Every operator below was checked against its own site on the date above, and every link
          goes to that site. We print no price, no rating and no availability. The photograph on a
          card is the place the operator sits in, not the premises.
        </p>

        <div style={{ marginTop: "1.75rem" }}>
          <FilterRail
            param="type"
            facets={types}
            active={known.type}
            other={known.place}
            label="By type"
            clearLabel="All types"
          />
          <FilterRail
            param="place"
            facets={places}
            active={known.place}
            other={known.type}
            label="By place"
            clearLabel="All places"
          />
        </div>

        <p className="s-list__meta" style={{ marginBottom: "1.25rem" }}>
          {filtered
            ? `${shown.length} ${noun} in ${where.join(", ")}.`
            : `${shown.length} ${noun}, in ${places.length} places and ${
                held.length
              } of the six types.`}
        </p>

        {shown.length ? (
          <div className="s-stay">
            {shown.map((operator) => {
              const key = OPERATOR_PHOTOS[operator.slug];
              return (
                <OperatorCard
                  key={operator.slug}
                  name={operator.name}
                  line={operator.oneLine}
                  place={operator.place}
                  photo={key ? photo(key) : undefined}
                  href={operator.href}
                  note={operator.disclosure}
                />
              );
            })}
          </div>
        ) : (
          <p className="s-lede">
            We hold nothing in that combination yet. Clear a filter above, or{" "}
            <Link href="/destinations">read the ten places</Link> for what each base is actually
            like.
          </p>
        )}

        {cardKeys.length ? (
          <p className="s-shot__cap" style={{ marginTop: "1.25rem" }}>
            <span className="s-shot__credit">{credits(cardKeys)}</span>
          </p>
        ) : null}

        {/* The one plain line the page ends on. */}
        <p className="s-lede" style={{ marginTop: "1.75rem" }}>
          We have no booking agreements yet, so nothing here earns us a commission. The price you
          pay is the price the operator shows you.
        </p>
      </section>
    </PageShell>
  );
}
