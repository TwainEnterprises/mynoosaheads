import type { Metadata } from "next";
import { PhotoImage } from "@/components/ui/v3/PhotoImage";
import Link from "next/link";

import { AdSlot, AffiliateRail } from "@/components/monetisation";
import type { LibraryPhoto } from "@/data/photo-library";
import {
  Breadcrumbs,
  LocalNote,
  PhotoFrame,
  SectionTitle,
  TextBlock,
} from "@/components/ui/v3";
import {
  DESTINATIONS,
  DESTINATIONS_BAY_PHOTO,
  DESTINATIONS_COAST,
  DESTINATIONS_COAST_NOTE,
  DESTINATIONS_COUNTRY,
  DESTINATIONS_COUNTRY_NOTE,
  DESTINATIONS_COUNTRY_PHOTOS,
  DESTINATIONS_DUSK_NOTE,
  DESTINATIONS_DUSK_PHOTO,
  DESTINATIONS_HERO,
  DESTINATIONS_QUOTE,
  DESTINATIONS_RELATED,
  DESTINATIONS_RIVER,
  DESTINATIONS_RIVER_NOTE,
  DESTINATIONS_SOURCES,
  DESTINATIONS_STANDFIRST,
  DESTINATIONS_TOWN_PHOTOS,
} from "@/data/destinations";

export const metadata: Metadata = {
  title: "Noosa's villages, coast to hinterland",
  description:
    "Ten places in one shire: the headland and Hastings Street, the river towns, the beach villages to the south, and the hinterland half an hour inland.",
  alternates: { canonical: "/destinations" },
  openGraph: {
    title: "Noosa's villages · My Noosa Heads",
    description:
      "Noosa is a string of villages rather than a town. Here is what each one is, and who it suits.",
    url: "/destinations",
    type: "article",
  },
};

/* ---------------------------------------------------------------------- */
/* Page furniture                                                          */
/* ---------------------------------------------------------------------- */

function PageHero({
  photo,
  kicker,
  title,
  lede,
}: {
  photo: LibraryPhoto;
  kicker: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="v3-hero">
      <div className="v3-hero__media">
        <PhotoImage
          src={photo.url}
          alt={photo.caption}
          priority
          sizes="100vw"
          className="v3-hero__image"
          fallbackLabel={photo.caption}
        />
      </div>
      <div className="v3-hero__scrim" aria-hidden="true" />
      <div className="v3-hero__inner">
        <p
          className="v3-flourish v3-flourish--on-dark"
          style={{ fontSize: "clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem)" }}
        >
          {kicker}
        </p>
        <h1
          className="v3-hero__title"
          style={{
            fontFamily: "var(--v3-body)",
            fontWeight: 500,
            textTransform: "uppercase",
            letterSpacing: "0.18em",
            fontSize: "clamp(1.75rem, 1.2rem + 2.4vw, 3.25rem)",
            lineHeight: 1.14,
            maxWidth: "24ch",
          }}
        >
          {title}
        </h1>
        <p className="v3-hero__lede">{lede}</p>
        <p className="v3-hero__credit">
          {photo.caption} · Photo:{" "}
          <a href={photo.commonsPage} target="_blank" rel="noopener noreferrer">
            {photo.author} / Wikimedia Commons
          </a>{" "}
          · {photo.licence}
        </p>
      </div>
    </header>
  );
}

function PullQuote({ text, source }: { text: string; source: string }) {
  return (
    <figure
      style={{
        margin: 0,
        borderLeft: "2px solid var(--v3-brand-300)",
        paddingLeft: "clamp(1rem, 2.5vw, 2rem)",
      }}
    >
      <blockquote
        style={{
          margin: 0,
          fontFamily: "var(--v3-display)",
          fontSize: "clamp(1.25rem, 1.1rem + 0.9vw, 1.875rem)",
          lineHeight: 1.35,
          color: "var(--v3-ink-900)",
          maxWidth: "38ch",
        }}
      >
        {text}
      </blockquote>
      <figcaption className="v3-caption" style={{ marginTop: "0.875rem" }}>
        {source}
      </figcaption>
    </figure>
  );
}

function LinkIndex({
  items,
}: {
  items: { label: string; href: string; note: string; external?: boolean }[];
}) {
  return (
    <ul
      style={{
        listStyle: "none",
        margin: 0,
        padding: 0,
        display: "grid",
        gap: "1.5rem 2.5rem",
        gridTemplateColumns: "repeat(auto-fit, minmax(17rem, 1fr))",
      }}
    >
      {items.map((item) => (
        <li
          key={item.href + item.label}
          style={{ borderTop: "1px solid var(--v3-line)", paddingTop: "0.875rem" }}
        >
          {item.external ? (
            <a
              className="v3-link"
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.label}
            </a>
          ) : (
            <Link className="v3-link" href={item.href}>
              {item.label}
            </Link>
          )}
          <p className="v3-body-sm" style={{ marginTop: "0.4rem" }}>
            {item.note}
          </p>
        </li>
      ))}
    </ul>
  );
}

/** The ten places, as a plain index with the official page for each. */
function DestinationIndex() {
  return (
    <ul
      style={{
        listStyle: "none",
        margin: 0,
        padding: 0,
        display: "grid",
        gap: "1.75rem 2.5rem",
        gridTemplateColumns: "repeat(auto-fit, minmax(19rem, 1fr))",
      }}
    >
      {DESTINATIONS.map((destination) => (
        <li
          key={destination.id}
          style={{ borderTop: "1px solid var(--v3-line)", paddingTop: "1rem" }}
        >
          <p className="v3-eyebrow">{destination.eyebrow}</p>
          <h3 className="v3-display-sm" style={{ marginTop: "0.35rem" }}>
            {destination.name}
          </h3>
          <p className="v3-body-sm" style={{ marginTop: "0.5rem" }}>
            {destination.standfirst}
          </p>
          <p style={{ marginTop: "0.75rem" }}>
            <a
              className="v3-link"
              href={destination.check.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {destination.check.label}
            </a>
          </p>
        </li>
      ))}
    </ul>
  );
}

/* ---------------------------------------------------------------------- */
/* Page                                                                    */
/* ---------------------------------------------------------------------- */

export default function DestinationsPage() {
  return (
    <div className="v3-root">
      <PageHero
        photo={DESTINATIONS_HERO}
        kicker="Ten places, one shire"
        title="The villages of Noosa"
        lede="The headland and its beach, the river towns behind it, the beach villages to the south, and a hinterland half an hour inland."
      />

      <div className="v3-container" style={{ paddingBlock: "0.875rem" }}>
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Destinations" }]}
        />
      </div>

      {/* ── Standfirst ─────────────────────────────────────────────── */}
      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <TextBlock width="narrow">
            <p className="v3-lede">{DESTINATIONS_STANDFIRST[0]}</p>
            <p className="v3-body" style={{ marginTop: "1rem" }}>
              {DESTINATIONS_STANDFIRST[1]}
            </p>
          </TextBlock>
        </div>
      </section>

      {/* ── 1. The bay, one wide photograph ───────────────────────── */}
      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <SectionTitle kicker="The whole thing in one frame" title="THE BAY" />
          <div style={{ marginTop: "2rem" }}>
            <PhotoFrame photo={DESTINATIONS_BAY_PHOTO} ratio="wide" showCredit />
          </div>
        </div>
      </section>

      {/* ── 2. The coast ──────────────────────────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle kicker="Where the sea is" title="THE COAST" />
          <div className="v3-rail v3-rail--feature" style={{ marginTop: "2rem" }}>
            <TextBlock width="normal">
              <p className="v3-body">{DESTINATIONS_COAST[0]}</p>
              <p className="v3-body" style={{ marginTop: "1rem" }}>
                {DESTINATIONS_COAST[1]}
              </p>
            </TextBlock>
            <div>
              <LocalNote by={DESTINATIONS_COAST_NOTE.by}>
                {DESTINATIONS_COAST_NOTE.text}
              </LocalNote>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. The river towns, two-up ─────────────────────────────── */}
      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <SectionTitle kicker="Behind the beach" title="THE RIVER AND THE TOWN" />
          <TextBlock width="normal">
            <p className="v3-body" style={{ marginTop: "1.5rem" }}>
              {DESTINATIONS_RIVER[0]}
            </p>
            <p className="v3-body" style={{ marginTop: "1rem" }}>
              {DESTINATIONS_RIVER[1]}
            </p>
          </TextBlock>
          <div className="v3-grid v3-grid--2" style={{ marginTop: "2.5rem" }}>
            <PhotoFrame photo={DESTINATIONS_TOWN_PHOTOS[0]} ratio="photo" showCredit />
            <PhotoFrame photo={DESTINATIONS_TOWN_PHOTOS[1]} ratio="photo" showCredit />
          </div>
          <TextBlock width="narrow">
            <p className="v3-body" style={{ marginTop: "1.25rem" }}>
              {DESTINATIONS_RIVER_NOTE}
            </p>
          </TextBlock>
        </div>
      </section>

      {/* ── 4. The country ────────────────────────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle
            kicker="Half an hour inland"
            title="THE COUNTRY BEHIND THE COAST"
          />
          <TextBlock width="normal">
            <p className="v3-body" style={{ marginTop: "1.5rem" }}>
              {DESTINATIONS_COUNTRY[0]}
            </p>
            <p className="v3-body" style={{ marginTop: "1rem" }}>
              {DESTINATIONS_COUNTRY[1]}
            </p>
          </TextBlock>
          <div className="v3-grid v3-grid--2" style={{ marginTop: "2.5rem" }}>
            <PhotoFrame
              photo={DESTINATIONS_COUNTRY_PHOTOS[0]}
              ratio="photo"
              showCredit
            />
            <PhotoFrame
              photo={DESTINATIONS_COUNTRY_PHOTOS[1]}
              ratio="photo"
              showCredit
            />
          </div>
          <TextBlock width="narrow">
            <p className="v3-body" style={{ marginTop: "1.25rem" }}>
              {DESTINATIONS_COUNTRY_NOTE}
            </p>
          </TextBlock>
        </div>
      </section>

      {/* ── 5. Pull quote ──────────────────────────────────────────── */}
      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <PullQuote text={DESTINATIONS_QUOTE.text} source={DESTINATIONS_QUOTE.source} />
        </div>
      </section>

      {/* ── 6. The ten places, as a plain index ───────────────────── */}
      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <SectionTitle
            kicker="One by one"
            title="THE TEN PLACES"
            intro={
              <p className="v3-body">
                Each line links to the official page for that village, which is
                where the current detail lives.
              </p>
            }
          />
          <div style={{ marginTop: "2.5rem" }}>
            <DestinationIndex />
          </div>
        </div>
      </section>

      {/* ── 7. Closing photograph ──────────────────────────────────── */}
      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <PhotoFrame photo={DESTINATIONS_DUSK_PHOTO} ratio="wide" showCredit />
          <TextBlock width="narrow">
            <p className="v3-body" style={{ marginTop: "1.25rem" }}>
              {DESTINATIONS_DUSK_NOTE}
            </p>
          </TextBlock>
        </div>
      </section>

      {/* ── 8. Partner picks and the native slot ───────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle
            kicker="Partner picks"
            title="WHERE TO BASE YOURSELF"
            intro={
              <p className="v3-body">
                Once the village is chosen, these are the listings we send
                people to. We hold no rooms and set no prices.
              </p>
            }
          />
          <div style={{ marginTop: "2rem" }}>
            <AdSlot slot="destinations-inline" />
          </div>
          <div style={{ marginTop: "2.5rem" }}>
            <AffiliateRail category="stay" heading="Rooms, apartments and houses" />
          </div>
        </div>
      </section>

      {/* ── 9. Sources and further reading ─────────────────────────── */}
      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <SectionTitle kicker="Check it yourself" title="WHERE THESE FACTS COME FROM" />
          <div style={{ marginTop: "2rem" }}>
            <LinkIndex
              items={DESTINATIONS_SOURCES.map((source) => ({
                label: source.label,
                href: source.href,
                note: "Opens in a new tab.",
                external: true,
              }))}
            />
          </div>

          <div style={{ marginTop: "3.5rem" }}>
            <SectionTitle kicker="Keep reading" title="MORE FROM THE GUIDE" />
            <div style={{ marginTop: "1.75rem" }}>
              <LinkIndex
                items={DESTINATIONS_RELATED.map((item) => ({
                  label: item.label,
                  href: item.href,
                  note: item.description,
                }))}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
