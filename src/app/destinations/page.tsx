import { Fragment } from "react";
import type { Metadata } from "next";
import { PhotoImage } from "@/components/ui/v3/PhotoImage";
import Link from "next/link";

import { AdSlot, AffiliateRail } from "@/components/monetisation";
import type { LibraryPhoto } from "@/data/photo-library";
import {
  Breadcrumbs,
  PhotoFrame,
  PhotoGallery,
  SectionTitle,
  TextBlock,
} from "@/components/ui/v3";
import {
  DESTINATIONS,
  DESTINATIONS_BAY_PHOTO,
  DESTINATIONS_COAST_NOTE,
  DESTINATIONS_COAST_PHOTOS,
  DESTINATIONS_COUNTRY_NOTE,
  DESTINATIONS_COUNTRY_PHOTOS,
  DESTINATIONS_DUSK_NOTE,
  DESTINATIONS_DUSK_PHOTO,
  DESTINATIONS_HERO,
  DESTINATIONS_RELATED,
  DESTINATIONS_RIVER_NOTE,
  DESTINATIONS_RIVER_PHOTOS,
  DESTINATIONS_SOURCES,
  DESTINATIONS_STANDFIRST,
} from "@/data/destinations";

export const metadata: Metadata = {
  title: "Noosa's villages, coast to hinterland",
  description:
    "Ten places in one shire: the headland and Hastings Street, the river towns, the beach villages, and the hinterland.",
  alternates: { canonical: "/destinations" },
  openGraph: {
    title: "Noosa's villages · My Noosa Heads",
    description: "Noosa is a string of villages rather than a town.",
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

/** One line of links — the sources, or the rest of the guide. */
function LinkLine({
  label,
  items,
  external = false,
}: {
  label: string;
  items: { label: string; href: string }[];
  external?: boolean;
}) {
  return (
    <p className="v3-body-sm">
      {label}{" "}
      {items.map((item, index) => (
        <Fragment key={item.href}>
          {index > 0 ? " · " : null}
          {external ? (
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
        </Fragment>
      ))}
    </p>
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
        lede="The headland and its beach, the river towns, the beach villages, and a hinterland half an hour inland."
      />

      <div className="v3-container" style={{ paddingBlock: "0.875rem" }}>
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Destinations" }]}
        />
      </div>

      {/* ── The one mistake ────────────────────────────────────────── */}
      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <TextBlock width="narrow">
            <p className="v3-lede">{DESTINATIONS_STANDFIRST}</p>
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
          <SectionTitle
            kicker="Where the sea is"
            title="THE COAST"
            intro={<p className="v3-body">{DESTINATIONS_COAST_NOTE}</p>}
          />
          <div style={{ marginTop: "2rem" }}>
            <PhotoGallery
              photos={DESTINATIONS_COAST_PHOTOS}
              columns={3}
              ratio="photo"
              showCredit
            />
          </div>
        </div>
      </section>

      {/* ── 3. The river and the town ──────────────────────────────── */}
      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <SectionTitle
            kicker="Behind the beach"
            title="THE RIVER AND THE TOWN"
            intro={<p className="v3-body">{DESTINATIONS_RIVER_NOTE}</p>}
          />
          <div style={{ marginTop: "2rem" }}>
            <PhotoGallery
              photos={DESTINATIONS_RIVER_PHOTOS}
              columns={3}
              ratio="photo"
              showCredit
            />
          </div>
        </div>
      </section>

      {/* ── 4. The country ────────────────────────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle
            kicker="Half an hour inland"
            title="THE COUNTRY BEHIND THE COAST"
            intro={<p className="v3-body">{DESTINATIONS_COUNTRY_NOTE}</p>}
          />
          <div style={{ marginTop: "2rem" }}>
            <PhotoGallery
              photos={DESTINATIONS_COUNTRY_PHOTOS}
              columns={3}
              ratio="photo"
              showCredit
            />
          </div>
        </div>
      </section>

      {/* ── 5. The ten places, as a plain index ───────────────────── */}
      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <SectionTitle
            kicker="One by one"
            title="THE TEN PLACES"
            intro={
              <p className="v3-body">
                Each line opens the official page for that village.
              </p>
            }
          />
          <div style={{ marginTop: "2.5rem" }}>
            <DestinationIndex />
          </div>
        </div>
      </section>

      {/* ── 6. Closing photograph ──────────────────────────────────── */}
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

      {/* ── 7. Partner picks and the native slot ───────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle kicker="Partner picks" title="WHERE TO BASE YOURSELF" />
          <div style={{ marginTop: "2rem" }}>
            <AdSlot slot="destinations-inline" />
          </div>
          <div style={{ marginTop: "2.5rem" }}>
            <AffiliateRail category="stay" heading="Rooms, apartments and houses" />
          </div>
        </div>
      </section>

      {/* ── 8. Sources and further reading ─────────────────────────── */}
      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <LinkLine label="Check it yourself:" items={DESTINATIONS_SOURCES} external />
          <div style={{ marginTop: "1rem" }}>
            <LinkLine label="More from the guide:" items={DESTINATIONS_RELATED} />
          </div>
        </div>
      </section>
    </div>
  );
}
