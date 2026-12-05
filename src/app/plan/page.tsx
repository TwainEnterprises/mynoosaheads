import { Fragment } from "react";
import type { Metadata } from "next";
import { PhotoImage } from "@/components/ui/v3/PhotoImage";
import Link from "next/link";

import { AdSlot, AffiliateRail } from "@/components/monetisation";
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
  PLAN_ACCESS,
  PLAN_AROUND,
  PLAN_DUSK_NOTE,
  PLAN_DUSK_PHOTO,
  PLAN_FAQS,
  PLAN_HERE,
  PLAN_HERE_NOTE,
  PLAN_HERO,
  PLAN_LOOK,
  PLAN_RELATED,
  PLAN_SEASONS,
  PLAN_SEASON_NOTE,
  PLAN_STANDFIRST,
  PLAN_WALK_PHOTOS,
} from "@/data/plan";

export const metadata: Metadata = {
  title: "Planning a trip to Noosa",
  description:
    "Getting here by air, road and rail, getting around by bus, ferry and foot, when to come, and the four questions people ask.",
  alternates: { canonical: "/plan" },
  openGraph: {
    title: "Planning a trip to Noosa · My Noosa Heads",
    description:
      "Arrive, move around, and choose the week. Where a fare would sit, we link the authority that publishes it.",
    url: "/plan",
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

/** One line of links — where to check, or the rest of the guide. */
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

/** The practical questions, with the authority behind each answer. */
function FaqList() {
  return (
    <dl style={{ margin: 0, display: "grid", gap: "1.75rem" }}>
      {PLAN_FAQS.map((faq) => (
        <div
          key={faq.q}
          style={{ borderTop: "1px solid var(--v3-line)", paddingTop: "1rem" }}
        >
          <dt className="v3-display-sm">{faq.q}</dt>
          <dd style={{ margin: "0.5rem 0 0" }}>
            <p className="v3-body-sm" style={{ maxWidth: "66ch" }}>
              {faq.a}
            </p>
            <p style={{ marginTop: "0.5rem" }}>
              <a
                className="v3-link"
                href={faq.source.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {faq.source.label}
              </a>
            </p>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/* ---------------------------------------------------------------------- */
/* Page                                                                    */
/* ---------------------------------------------------------------------- */

export default function PlanPage() {
  return (
    <div className="v3-root">
      <PageHero
        photo={PLAN_HERO}
        kicker="Arrive, then slow down"
        title="Planning the trip"
        lede="The highway and the airport do the arriving. The bus, the ferry and your feet do the rest."
      />

      <div className="v3-container" style={{ paddingBlock: "0.875rem" }}>
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Plan" }]} />
      </div>

      {/* ── Where the numbers live ─────────────────────────────────── */}
      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <TextBlock width="narrow">
            <p className="v3-lede">{PLAN_STANDFIRST}</p>
          </TextBlock>
        </div>
      </section>

      {/* ── 1. Getting here ────────────────────────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle kicker="Arrive" title="GETTING HERE" />
          <div className="v3-rail v3-rail--feature" style={{ marginTop: "2rem" }}>
            <TextBlock width="normal">
              <ul className="v3-cat__bullets">
                {PLAN_HERE.map((line) => (
                  <li key={line} className="v3-cat__bullet">
                    <span aria-hidden="true" style={{ color: "var(--v3-brand-600)" }}>
                      —
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </TextBlock>
            <div>
              <LocalNote by={PLAN_HERE_NOTE.by}>{PLAN_HERE_NOTE.text}</LocalNote>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Getting around ──────────────────────────────────────── */}
      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <SectionTitle kicker="Move" title="GETTING AROUND" />
          <div style={{ marginTop: "2rem" }}>
            <PhotoGallery photos={PLAN_WALK_PHOTOS} columns={3} ratio="photo" showCredit />
          </div>
          <TextBlock width="normal">
            <ul className="v3-cat__bullets" style={{ marginTop: "2.5rem" }}>
              {PLAN_AROUND.map((line) => (
                <li key={line} className="v3-cat__bullet">
                  <span aria-hidden="true" style={{ color: "var(--v3-brand-600)" }}>
                    —
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </TextBlock>
        </div>
      </section>

      {/* ── 3. When to come ────────────────────────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle kicker="When" title="WHEN TO COME" />
          <div className="v3-rail v3-rail--feature" style={{ marginTop: "2.5rem" }}>
            <NameIndex items={PLAN_SEASONS} />
            <div>
              <LocalNote by={PLAN_SEASON_NOTE.by}>
                {PLAN_SEASON_NOTE.text}
              </LocalNote>
            </div>
          </div>
          <div style={{ marginTop: "3rem" }}>
            <PhotoFrame photo={PLAN_DUSK_PHOTO} ratio="wide" showCredit />
          </div>
          <TextBlock width="narrow">
            <p className="v3-body" style={{ marginTop: "1.25rem" }}>
              {PLAN_DUSK_NOTE}
            </p>
          </TextBlock>
        </div>
      </section>

      {/* ── 4. Access ──────────────────────────────────────────────── */}
      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <SectionTitle kicker="Access" title="GETTING ONTO THE SAND" />
          <TextBlock width="normal">
            {PLAN_ACCESS.map((paragraph, index) => (
              <p
                key={paragraph.slice(0, 32)}
                className="v3-body"
                style={{ marginTop: index === 0 ? "1.5rem" : "1rem" }}
              >
                {paragraph}
              </p>
            ))}
          </TextBlock>
        </div>
      </section>

      {/* ── 5. The practical questions ─────────────────────────────── */}
      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <SectionTitle kicker="The small print" title="THE PRACTICAL QUESTIONS" />
          <div style={{ marginTop: "2.5rem" }}>
            <FaqList />
          </div>
        </div>
      </section>

      {/* ── 6. Partner picks and the ad slot ───────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle kicker="Partner picks" title="GETTING HERE AND AROUND" />
          <div style={{ marginTop: "2rem" }}>
            <AdSlot slot="section-leaderboard" />
          </div>
          <div style={{ marginTop: "2.5rem" }}>
            <AffiliateRail category="transport" heading="Parking, transfers and coaches" />
          </div>
        </div>
      </section>

      {/* ── 7. Where to check, and what else to read ───────────────── */}
      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <LinkLine label="Check it yourself:" items={PLAN_LOOK} external />
          <div style={{ marginTop: "1rem" }}>
            <LinkLine label="More from the guide:" items={PLAN_RELATED} />
          </div>
        </div>
      </section>
    </div>
  );
}
