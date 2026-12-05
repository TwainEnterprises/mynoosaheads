import { Fragment } from "react";
import type { Metadata } from "next";
import { PhotoImage } from "@/components/ui/v3/PhotoImage";
import Link from "next/link";

import { AdSlot, AffiliateRail } from "@/components/monetisation";
import type { LibraryPhoto } from "@/data/photo-library";
import {
  Breadcrumbs,
  LocalNote,
  PhotoGallery,
  SectionTitle,
  TextBlock,
} from "@/components/ui/v3";
import {
  SEE_DO_ASK,
  SEE_DO_BAY_NOTE,
  SEE_DO_BAY_PHOTOS,
  SEE_DO_BEACHES,
  SEE_DO_BEACH_NOTE,
  SEE_DO_BEACH_PHOTOS,
  SEE_DO_CHECKS,
  SEE_DO_DAYS,
  SEE_DO_DAY_NOTE,
  SEE_DO_DAY_PHOTOS,
  SEE_DO_HERO,
  SEE_DO_RELATED,
  SEE_DO_STANDFIRST,
} from "@/data/seeDo";

export const metadata: Metadata = {
  title: "Things to do in Noosa",
  description:
    "Three ways to spend a day, five beaches and their moods, and the questions worth asking an operator.",
  alternates: { canonical: "/see-do" },
  openGraph: {
    title: "Things to do in Noosa · My Noosa Heads",
    description:
      "The beach, the headland and the river all fit inside one day here.",
    url: "/see-do",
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

/** One line of links — the authorities, or the rest of the guide. */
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

export default function SeeDoPage() {
  return (
    <div className="v3-root">
      <PageHero
        photo={SEE_DO_HERO}
        kicker="The bay, the headland, the river"
        title="What to do with the days"
        lede="Most of it needs no ticket: a patrolled beach, a walk around the point, a river to paddle."
      />

      <div className="v3-container" style={{ paddingBlock: "0.875rem" }}>
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "See & do" }]} />
      </div>

      {/* ── The two rules ──────────────────────────────────────────── */}
      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <TextBlock width="narrow">
            <p className="v3-lede">{SEE_DO_STANDFIRST}</p>
          </TextBlock>
        </div>
      </section>

      {/* ── 1. Three shapes of day ─────────────────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle kicker="Pick a shape" title="THREE WAYS TO SPEND A DAY" />
          <div style={{ marginTop: "2rem" }}>
            <PhotoGallery photos={SEE_DO_DAY_PHOTOS} columns={4} ratio="photo" showCredit />
          </div>
          <div className="v3-rail v3-rail--feature" style={{ marginTop: "2.5rem" }}>
            <NameIndex items={SEE_DO_DAYS} />
            <div>
              <LocalNote by={SEE_DO_DAY_NOTE.by}>{SEE_DO_DAY_NOTE.text}</LocalNote>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. The bays ────────────────────────────────────────────── */}
      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <SectionTitle
            kicker="Foot access only"
            title="THE BAYS YOU CAN ONLY WALK TO"
            intro={<p className="v3-body">{SEE_DO_BAY_NOTE}</p>}
          />
          <div style={{ marginTop: "2rem" }}>
            <PhotoGallery photos={SEE_DO_BAY_PHOTOS} columns={4} ratio="photo" showCredit />
          </div>
        </div>
      </section>

      {/* ── 3. Five beaches ────────────────────────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle kicker="Which sand" title="FIVE BEACHES, FIVE MOODS" />
          <div style={{ marginTop: "2rem" }}>
            <PhotoGallery photos={SEE_DO_BEACH_PHOTOS} columns={3} ratio="photo" showCredit />
          </div>
          <div style={{ marginTop: "2.5rem" }}>
            <NameIndex items={SEE_DO_BEACHES} />
          </div>
          <TextBlock width="narrow">
            <p className="v3-body" style={{ marginTop: "2rem" }}>
              {SEE_DO_BEACH_NOTE}
            </p>
          </TextBlock>
        </div>
      </section>

      {/* ── 4. What to ask an operator ─────────────────────────────── */}
      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <SectionTitle
            kicker="Before you book anything"
            title="WHAT TO ASK AN OPERATOR"
          />
          <TextBlock width="normal">
            <ul className="v3-cat__bullets" style={{ marginTop: "2rem" }}>
              {SEE_DO_ASK.map((question) => (
                <li key={question} className="v3-cat__bullet">
                  <span aria-hidden="true" style={{ color: "var(--v3-brand-600)" }}>
                    —
                  </span>
                  <span>{question}</span>
                </li>
              ))}
            </ul>
          </TextBlock>
        </div>
      </section>

      {/* ── 5. Partner picks and the ad slot ───────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle kicker="Partner picks" title="TOURS, HIRE AND TABLES" />
          <div className="v3-stack-lg" style={{ marginTop: "2rem" }}>
            <AffiliateRail category="activities" heading="Tours and water activities" />
            <AffiliateRail category="dining" heading="Tables worth booking" />
          </div>
          <div style={{ marginTop: "2.5rem" }}>
            <AdSlot slot="see-do-rail" />
          </div>
        </div>
      </section>

      {/* ── 6. Check before you go, and what else to read ──────────── */}
      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <LinkLine label="Check before you go:" items={SEE_DO_CHECKS} external />
          <div style={{ marginTop: "1rem" }}>
            <LinkLine label="More from the guide:" items={SEE_DO_RELATED} />
          </div>
        </div>
      </section>
    </div>
  );
}
