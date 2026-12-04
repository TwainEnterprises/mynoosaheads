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
  SEE_DO_ASK,
  SEE_DO_BAY_NOTE,
  SEE_DO_BAY_PHOTOS,
  SEE_DO_BEACHES,
  SEE_DO_BEACH_NOTE,
  SEE_DO_BEACH_PHOTO,
  SEE_DO_CHECKS,
  SEE_DO_DAYS,
  SEE_DO_DAY_NOTE,
  SEE_DO_HEADLAND_NOTE,
  SEE_DO_HEADLAND_PHOTO,
  SEE_DO_HERO,
  SEE_DO_QUOTE,
  SEE_DO_RELATED,
  SEE_DO_STANDFIRST,
} from "@/data/seeDo";

export const metadata: Metadata = {
  title: "Things to do in Noosa",
  description:
    "Three ways to spend a day, five beaches and their moods, the headland walk, and the questions worth asking an operator before you book.",
  alternates: { canonical: "/see-do" },
  openGraph: {
    title: "Things to do in Noosa · My Noosa Heads",
    description:
      "The beach, the headland and the river all fit inside one day here, and none of them needs a ticket.",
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

function NumberedList({ items }: { items: { name: string; body: string }[] }) {
  return (
    <ol
      style={{
        listStyle: "none",
        margin: 0,
        padding: 0,
        display: "grid",
        gap: "2rem",
      }}
    >
      {items.map((item, index) => (
        <li
          key={item.name}
          style={{
            display: "grid",
            gridTemplateColumns: "auto minmax(0, 1fr)",
            gap: "1.25rem",
            alignItems: "start",
          }}
        >
          <span
            aria-hidden="true"
            style={{
              fontFamily: "var(--v3-display)",
              fontSize: "1.5rem",
              lineHeight: 1.1,
              color: "var(--v3-brand-600)",
              minWidth: "2.25rem",
            }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="v3-display-sm">{item.name}</h3>
            <p className="v3-body" style={{ marginTop: "0.5rem", maxWidth: "62ch" }}>
              {item.body}
            </p>
          </div>
        </li>
      ))}
    </ol>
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
        lede="Most of it needs no ticket: a patrolled beach, a walk around the point, and a river to paddle on when the surf is not cooperating."
      />

      <div className="v3-container" style={{ paddingBlock: "0.875rem" }}>
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "See & do" }]} />
      </div>

      {/* ── Standfirst ─────────────────────────────────────────────── */}
      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <TextBlock width="narrow">
            <p className="v3-lede">{SEE_DO_STANDFIRST[0]}</p>
            <p className="v3-body" style={{ marginTop: "1rem" }}>
              {SEE_DO_STANDFIRST[1]}
            </p>
          </TextBlock>
        </div>
      </section>

      {/* ── 1. Three shapes of day ─────────────────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle
            kicker="Pick a shape"
            title="THREE WAYS TO SPEND A DAY"
          />
          <div className="v3-rail v3-rail--feature" style={{ marginTop: "2.5rem" }}>
            <NumberedList items={SEE_DO_DAYS} />
            <div>
              <LocalNote by={SEE_DO_DAY_NOTE.by}>{SEE_DO_DAY_NOTE.text}</LocalNote>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. The headland, one wide photograph ──────────────────── */}
      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <SectionTitle kicker="On foot" title="THE HEADLAND" />
          <div style={{ marginTop: "2rem" }}>
            <PhotoFrame photo={SEE_DO_HEADLAND_PHOTO} ratio="wide" showCredit />
          </div>
          <TextBlock width="narrow">
            <p className="v3-body" style={{ marginTop: "1.25rem" }}>
              {SEE_DO_HEADLAND_NOTE}
            </p>
          </TextBlock>
        </div>
      </section>

      {/* ── 3. The bays, two-up ────────────────────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle
            kicker="Foot access only"
            title="THE BAYS YOU CAN ONLY WALK TO"
            intro={<p className="v3-body">{SEE_DO_BAY_NOTE}</p>}
          />
          <div className="v3-grid v3-grid--2" style={{ marginTop: "2rem" }}>
            <PhotoFrame photo={SEE_DO_BAY_PHOTOS[0]} ratio="photo" showCredit />
            <PhotoFrame photo={SEE_DO_BAY_PHOTOS[1]} ratio="photo" showCredit />
          </div>
        </div>
      </section>

      {/* ── 4. Five beaches ────────────────────────────────────────── */}
      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <SectionTitle
            kicker="Which sand"
            title="FIVE BEACHES, FIVE MOODS"
            intro={
              <p className="v3-body">
                They are all within twenty minutes of each other, and they are
                not interchangeable.
              </p>
            }
          />
          <div style={{ marginTop: "2.5rem" }}>
            <NumberedList items={SEE_DO_BEACHES} />
          </div>
          <div style={{ marginTop: "3rem" }}>
            <PhotoFrame photo={SEE_DO_BEACH_PHOTO} ratio="wide" showCredit />
          </div>
          <TextBlock width="narrow">
            <p className="v3-body" style={{ marginTop: "1.25rem" }}>
              {SEE_DO_BEACH_NOTE}
            </p>
          </TextBlock>
        </div>
      </section>

      {/* ── 5. What to ask an operator ─────────────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle
            kicker="Before you book anything"
            title="WHAT TO ASK AN OPERATOR"
            intro={
              <p className="v3-body">
                The lessons, the cruises and the hire are all run by operators
                who set their own terms. These are the questions that decide
                whether the day works.
              </p>
            }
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

      {/* ── 6. Pull quote ──────────────────────────────────────────── */}
      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <PullQuote text={SEE_DO_QUOTE.text} source={SEE_DO_QUOTE.source} />
        </div>
      </section>

      {/* ── 7. Partner picks and the ad slot ───────────────────────── */}
      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <SectionTitle
            kicker="Partner picks"
            title="TOURS, HIRE AND TABLES"
            intro={
              <p className="v3-body">
                These are the listings we send people to. We do not run them,
                we do not set their prices, and we do not take a booking fee.
              </p>
            }
          />
          <div className="v3-stack-lg" style={{ marginTop: "2rem" }}>
            <AffiliateRail category="activities" heading="Tours and water activities" />
            <AffiliateRail category="dining" heading="Tables worth booking" />
          </div>
          <div style={{ marginTop: "2.5rem" }}>
            <AdSlot slot="see-do-rail" />
          </div>
        </div>
      </section>

      {/* ── 8. Check before you go, and what else to read ──────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle kicker="Check before you go" title="THE AUTHORITIES" />
          <div style={{ marginTop: "2rem" }}>
            <LinkIndex
              items={SEE_DO_CHECKS.map((source) => ({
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
                items={SEE_DO_RELATED.map((item) => ({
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
