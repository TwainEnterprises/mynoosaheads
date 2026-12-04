import type { Metadata } from "next";
import { PhotoImage } from "@/components/ui/v3/PhotoImage";
import Link from "next/link";

import { AdSlot, AffiliateRail, BookingBar } from "@/components/monetisation";
import type { LibraryPhoto } from "@/data/photo-library";
import {
  Breadcrumbs,
  LocalNote,
  PhotoFrame,
  SectionTitle,
  TextBlock,
} from "@/components/ui/v3";
import {
  STAY_BASES,
  STAY_BASE_NOTE,
  STAY_CHECKS,
  STAY_CHECK_NOTE,
  STAY_HERO,
  STAY_QUOTE,
  STAY_RELATED,
  STAY_RIVER_NOTE,
  STAY_RIVER_PHOTO,
  STAY_SOURCES,
  STAY_STANDFIRST,
  STAY_STYLES,
  STAY_VILLAGE_NOTE,
  STAY_VILLAGE_PHOTOS,
} from "@/data/stay";

export const metadata: Metadata = {
  title: "Where to stay in Noosa",
  description:
    "Nine ways to sleep in Noosa — resorts on Hastings Street, apartments on the river at Noosaville, holiday houses in the villages, and the questions worth asking before you pay.",
  alternates: { canonical: "/stay" },
  openGraph: {
    title: "Where to stay in Noosa · My Noosa Heads",
    description:
      "Pick the village first, then the bed. What each kind of stay suits, and what to ask before a deposit goes anywhere.",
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

export default function StayPage() {
  return (
    <div className="v3-root">
      <PageHero
        photo={STAY_HERO}
        kicker="By the headland, by the bar"
        title="Where to stay in Noosa"
        lede="Nine ways to sleep, from a Hastings Street resort with a reception desk to a houseboat on the river — and what to ask before you pay."
      />

      <div className="v3-container" style={{ paddingBlock: "0.875rem" }}>
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Stay" }]} />
      </div>

      {/* ── Standfirst ─────────────────────────────────────────────── */}
      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <TextBlock width="narrow">
            <p className="v3-lede">{STAY_STANDFIRST[0]}</p>
            <p className="v3-body" style={{ marginTop: "1rem" }}>
              {STAY_STANDFIRST[1]}
            </p>
          </TextBlock>
        </div>
      </section>

      {/* ── 1. The bases ───────────────────────────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle
            kicker="Where to wake up"
            title="PICK THE VILLAGE FIRST"
            intro={
              <p className="v3-body">
                Five bases, five different weeks. The bed matters less than the
                street it is on.
              </p>
            }
          />
          <div style={{ marginTop: "2.5rem" }}>
            <NumberedList items={STAY_BASES} />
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

      {/* ── 3. The beach villages, two-up ──────────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle
            kicker="South of the headland"
            title="THE BEACH VILLAGES"
            intro={
              <p className="v3-body">
                {STAY_VILLAGE_NOTE}
              </p>
            }
          />
          <div className="v3-grid v3-grid--2" style={{ marginTop: "2rem" }}>
            <PhotoFrame photo={STAY_VILLAGE_PHOTOS[0]} ratio="photo" showCredit />
            <PhotoFrame photo={STAY_VILLAGE_PHOTOS[1]} ratio="photo" showCredit />
          </div>
        </div>
      </section>

      {/* ── 4. The nine styles, as a plain index ───────────────────── */}
      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <SectionTitle
            kicker="What kind of bed"
            title="NINE WAYS TO SLEEP"
            intro={
              <p className="v3-body">
                We hold no rooms and publish no rates. Each line links to the
                official listing, which is where the price, the minimum stay
                and the cancellation terms actually live.
              </p>
            }
          />
          <div style={{ marginTop: "2rem" }}>
            <LinkIndex
              items={STAY_STYLES.map((style) => ({
                label: style.name,
                href: style.check.href,
                note: style.note,
                external: true,
              }))}
            />
          </div>
        </div>
      </section>

      {/* ── 5. Before you pay ──────────────────────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle
            kicker="Before you pay"
            title="THE FIVE MINUTES THAT MATTER"
          />
          <div className="v3-rail v3-rail--feature" style={{ marginTop: "2rem" }}>
            <TextBlock width="normal">
              <ul className="v3-cat__bullets">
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
            <div>
              <LocalNote by={STAY_CHECK_NOTE.by}>{STAY_CHECK_NOTE.text}</LocalNote>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. Pull quote ──────────────────────────────────────────── */}
      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <PullQuote text={STAY_QUOTE.text} source={STAY_QUOTE.source} />
        </div>
      </section>

      {/* ── 7. Booking, partner picks and the ad slot ──────────────── */}
      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <SectionTitle
            kicker="Partner picks"
            title="WHERE TO LOOK FOR A ROOM"
            intro={
              <p className="v3-body">
                We hold no inventory, we quote no rates and we do not rank
                properties. The search below hands your dates to a booking
                partner, and the partner shows you live availability and the
                real price.
              </p>
            }
          />
          <div className="v3-stack-lg" style={{ marginTop: "2rem" }}>
            <BookingBar />
            <AffiliateRail category="stay" heading="Rooms, apartments and houses" />
          </div>
          <div style={{ marginTop: "2.5rem" }}>
            <AdSlot slot="section-leaderboard" />
          </div>
        </div>
      </section>

      {/* ── 8. Where the facts come from, and what else to read ────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle kicker="Check it yourself" title="WHERE THESE FACTS COME FROM" />
          <div style={{ marginTop: "2rem" }}>
            <LinkIndex
              items={STAY_SOURCES.map((source) => ({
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
                items={STAY_RELATED.map((item) => ({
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
