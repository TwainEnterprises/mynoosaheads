import { Fragment } from "react";
import type { Metadata } from "next";
import { PhotoImage } from "@/components/ui/v3/PhotoImage";
import Link from "next/link";

import { AdSlot, AffiliateRail, BookingBar } from "@/components/monetisation";
import type { LibraryPhoto } from "@/data/photo-library";
import {
  Breadcrumbs,
  LocalNote,
  PhotoFrame,
  PhotoGallery,
  SectionTitle,
  TextBlock,
} from "@/components/ui/v3";
import {
  STAY_BASES,
  STAY_BASE_NOTE,
  STAY_BASE_PHOTOS,
  STAY_CHECKS,
  STAY_HERO,
  STAY_RELATED,
  STAY_RIVER_NOTE,
  STAY_RIVER_PHOTO,
  STAY_SOURCES,
  STAY_STYLES,
} from "@/data/stay";

export const metadata: Metadata = {
  title: "Where to stay in Noosa",
  description:
    "Nine ways to sleep in Noosa — resorts on Hastings Street, apartments on the river at Noosaville, holiday houses in the villages.",
  alternates: { canonical: "/stay" },
  openGraph: {
    title: "Where to stay in Noosa · My Noosa Heads",
    description: "Pick the village first, then the bed.",
    url: "/stay",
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

/** A short text index: a name and one line, nothing else. */
function NameIndex({ items }: { items: { name: string; body: string }[] }) {
  return (
    <ul
      style={{
        listStyle: "none",
        margin: 0,
        padding: 0,
        display: "grid",
        gap: "1.25rem 2.5rem",
        gridTemplateColumns: "repeat(auto-fit, minmax(19rem, 1fr))",
      }}
    >
      {items.map((item) => (
        <li
          key={item.name}
          style={{ borderTop: "1px solid var(--v3-line)", paddingTop: "0.875rem" }}
        >
          <h3 className="v3-display-sm">{item.name}</h3>
          <p className="v3-body-sm" style={{ marginTop: "0.4rem" }}>
            {item.body}
          </p>
        </li>
      ))}
    </ul>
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

/* ---------------------------------------------------------------------- */
/* Page                                                                    */
/* ---------------------------------------------------------------------- */

export default function StayPage() {
  return (
    <div className="v3-root">
      <PageHero
        photo={STAY_HERO}
        kicker="By the headland, by the bar"
        title="Where to stay in Noosa"
        lede="Nine ways to sleep, from a Hastings Street resort to a houseboat on the river."
      />

      <div className="v3-container" style={{ paddingBlock: "0.875rem" }}>
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Stay" }]} />
      </div>

      {/* ── 1. The bases ───────────────────────────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle
            kicker="Where to wake up"
            title="PICK THE VILLAGE FIRST"
            intro={
              <p className="v3-body">
                The bed matters less than the street it is on.
              </p>
            }
          />
          <div style={{ marginTop: "2rem" }}>
            <PhotoGallery photos={STAY_BASE_PHOTOS} columns={4} ratio="photo" showCredit />
          </div>
          <div style={{ marginTop: "2.5rem" }}>
            <NameIndex items={STAY_BASES} />
          </div>
          <div style={{ marginTop: "2.5rem", maxWidth: "34rem" }}>
            <LocalNote by={STAY_BASE_NOTE.by}>{STAY_BASE_NOTE.text}</LocalNote>
          </div>
        </div>
      </section>

      {/* ── 2. The river, one wide photograph ──────────────────────── */}
      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <SectionTitle kicker="The river side" title="THE OTHER HALF OF NOOSA" />
          <div style={{ marginTop: "2rem" }}>
            <PhotoFrame photo={STAY_RIVER_PHOTO} ratio="wide" showCredit />
          </div>
          <TextBlock width="narrow">
            <p className="v3-body" style={{ marginTop: "1.25rem" }}>
              {STAY_RIVER_NOTE}
            </p>
          </TextBlock>
        </div>
      </section>

      {/* ── 3. The nine styles, as a plain index ───────────────────── */}
      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <SectionTitle
            kicker="What kind of bed"
            title="NINE WAYS TO SLEEP"
            intro={
              <p className="v3-body">
                Each line opens the official Visit Noosa listing.
              </p>
            }
          />
          <TextBlock width="normal">
            <ul className="v3-cat__bullets" style={{ marginTop: "2rem" }}>
              {STAY_STYLES.map((style) => (
                <li key={style.name} className="v3-cat__bullet">
                  <span aria-hidden="true" style={{ color: "var(--v3-brand-600)" }}>
                    —
                  </span>
                  <span>
                    <a
                      className="v3-link"
                      href={style.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {style.name}
                    </a>
                  </span>
                </li>
              ))}
            </ul>
          </TextBlock>
        </div>
      </section>

      {/* ── 4. Before you pay ──────────────────────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle
            kicker="Before you pay"
            title="THE FIVE MINUTES THAT MATTER"
          />
          <TextBlock width="normal">
            <ul className="v3-cat__bullets" style={{ marginTop: "2rem" }}>
              {STAY_CHECKS.map((check) => (
                <li key={check} className="v3-cat__bullet">
                  <span aria-hidden="true" style={{ color: "var(--v3-brand-600)" }}>
                    —
                  </span>
                  <span>{check}</span>
                </li>
              ))}
            </ul>
          </TextBlock>
        </div>
      </section>

      {/* ── 5. Booking, partner picks and the ad slot ──────────────── */}
      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <SectionTitle kicker="Partner picks" title="WHERE TO LOOK FOR A ROOM" />
          <div className="v3-stack-lg" style={{ marginTop: "2rem" }}>
            <BookingBar />
            <AffiliateRail category="stay" heading="Rooms, apartments and houses" />
          </div>
          <div style={{ marginTop: "2.5rem" }}>
            <AdSlot slot="section-leaderboard" />
          </div>
        </div>
      </section>

      {/* ── 6. Sources, and what else to read ──────────────────────── */}
      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <LinkLine label="Check it yourself:" items={STAY_SOURCES} external />
          <div style={{ marginTop: "1rem" }}>
            <LinkLine label="More from the guide:" items={STAY_RELATED} />
          </div>
        </div>
      </section>
    </div>
  );
}
