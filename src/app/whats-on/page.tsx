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
  MARKETS,
  SIGNATURE_EVENTS,
  WHATS_ON_HERO,
  WHATS_ON_LOOK,
  WHATS_ON_NO_DATES,
  WHATS_ON_NO_DATES_NOTE,
  WHATS_ON_QUOTE,
  WHATS_ON_RELATED,
  WHATS_ON_STANDFIRST,
  WHATS_ON_VILLAGE_NOTE,
  WHATS_ON_VILLAGE_PHOTOS,
} from "@/data/whatsOn";

export const metadata: Metadata = {
  title: "What's on in Noosa",
  description:
    "The shape of the Noosa calendar — the surf festival, the food festival, the triathlon, the country show and the weekend markets — and the organisers who hold the real dates.",
  alternates: { canonical: "/whats-on" },
  openGraph: {
    title: "What's on in Noosa · My Noosa Heads",
    description:
      "Events, markets and school holidays. No dates on this page: the pattern, and the one link that has the real answer.",
    url: "/whats-on",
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

/** The year's fixtures: the pattern, never a date. */
function EventList() {
  return (
    <ol
      style={{
        listStyle: "none",
        margin: 0,
        padding: 0,
        display: "grid",
        gap: "2.25rem",
      }}
    >
      {SIGNATURE_EVENTS.map((event, index) => (
        <li
          key={event.name}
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
            <h3 className="v3-display-sm">{event.name}</h3>
            <p className="v3-caption" style={{ marginTop: "0.35rem" }}>
              Usually {event.usualTiming}
            </p>
            <p className="v3-body" style={{ marginTop: "0.5rem", maxWidth: "62ch" }}>
              {event.what}
            </p>
            <p style={{ marginTop: "0.625rem" }}>
              <a
                className="v3-link"
                href={event.verify.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {event.verify.label}
              </a>
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** The markets: recurrence and place, with the listing that holds the times. */
function MarketIndex() {
  return (
    <ul
      style={{
        listStyle: "none",
        margin: 0,
        padding: 0,
        display: "grid",
        gap: "1.5rem 2.5rem",
        gridTemplateColumns: "repeat(auto-fit, minmax(19rem, 1fr))",
      }}
    >
      {MARKETS.map((market) => (
        <li
          key={market.name}
          style={{ borderTop: "1px solid var(--v3-line)", paddingTop: "1rem" }}
        >
          <h3 className="v3-display-sm">{market.name}</h3>
          <p className="v3-caption" style={{ marginTop: "0.35rem" }}>
            {market.when}
          </p>
          <p className="v3-body-sm" style={{ marginTop: "0.5rem" }}>
            {market.where}
          </p>
          <p style={{ marginTop: "0.625rem" }}>
            <a
              className="v3-link"
              href={market.verify.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {market.verify.label}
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

export default function WhatsOnPage() {
  return (
    <div className="v3-root">
      <PageHero
        photo={WHATS_ON_HERO}
        kicker="A rhythm, not a schedule"
        title="What's on in Noosa"
        lede="A surf festival at the end of summer, a food festival in winter, a triathlon in spring, and markets every weekend of the year."
      />

      <div className="v3-container" style={{ paddingBlock: "0.875rem" }}>
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "What's on" }]} />
      </div>

      {/* ── Standfirst ─────────────────────────────────────────────── */}
      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <TextBlock width="narrow">
            <p className="v3-lede">{WHATS_ON_STANDFIRST[0]}</p>
            <p className="v3-body" style={{ marginTop: "1rem" }}>
              {WHATS_ON_STANDFIRST[1]}
            </p>
          </TextBlock>
        </div>
      </section>

      {/* ── 1. Why there are no dates ──────────────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle
            kicker="Read this first"
            title="WHY THERE ARE NO DATES HERE"
          />
          <div className="v3-rail v3-rail--feature" style={{ marginTop: "2rem" }}>
            <TextBlock width="normal">
              <p className="v3-body">{WHATS_ON_NO_DATES[0]}</p>
              <p className="v3-body" style={{ marginTop: "1rem" }}>
                {WHATS_ON_NO_DATES[1]}
              </p>
            </TextBlock>
            <div>
              <LocalNote by={WHATS_ON_NO_DATES_NOTE.by}>
                {WHATS_ON_NO_DATES_NOTE.text}
              </LocalNote>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. The year, roughly ──────────────────────────────────── */}
      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <SectionTitle
            kicker="The fixtures"
            title="THE YEAR, ROUGHLY"
            intro={
              <p className="v3-body">
                Seven events that shape the year. The timing is the pattern we
                have seen, not a promise — the organiser’s own page is the
                only date worth trusting.
              </p>
            }
          />
          <div style={{ marginTop: "2.5rem" }}>
            <EventList />
          </div>
        </div>
      </section>

      {/* ── 3. The market villages, two-up ─────────────────────────── */}
      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <SectionTitle
            kicker="Where the markets happen"
            title="THE MARKET VILLAGES"
            intro={<p className="v3-body">{WHATS_ON_VILLAGE_NOTE}</p>}
          />
          <div className="v3-grid v3-grid--2" style={{ marginTop: "2rem" }}>
            <PhotoFrame photo={WHATS_ON_VILLAGE_PHOTOS[0]} ratio="photo" showCredit />
            <PhotoFrame photo={WHATS_ON_VILLAGE_PHOTOS[1]} ratio="photo" showCredit />
          </div>
        </div>
      </section>

      {/* ── 4. The markets ─────────────────────────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle
            kicker="Every weekend, all year"
            title="MARKETS"
            intro={
              <p className="v3-body">
                Recurrence only. Start and finish times belong to each market,
                and they change.
              </p>
            }
          />
          <div style={{ marginTop: "2.5rem" }}>
            <MarketIndex />
          </div>
        </div>
      </section>

      {/* ── 5. Pull quote ──────────────────────────────────────────── */}
      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <PullQuote text={WHATS_ON_QUOTE.text} source={WHATS_ON_QUOTE.source} />
        </div>
      </section>

      {/* ── 6. Partner picks and the ad slot ───────────────────────── */}
      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <SectionTitle
            kicker="Partner picks"
            title="SOMETHING TO DO BETWEEN EVENTS"
            intro={
              <p className="v3-body">
                The listings we send people to for the days the calendar is
                quiet. We do not run them and we do not set their prices.
              </p>
            }
          />
          <div style={{ marginTop: "2rem" }}>
            <AdSlot slot="section-leaderboard" />
          </div>
          <div style={{ marginTop: "2.5rem" }}>
            <AffiliateRail category="activities" heading="Tours and water activities" />
          </div>
        </div>
      </section>

      {/* ── 7. Where to look, and what else to read ────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle kicker="The real dates" title="WHERE TO LOOK THIS WEEK" />
          <div style={{ marginTop: "2rem" }}>
            <LinkIndex
              items={WHATS_ON_LOOK.map((source) => ({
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
                items={WHATS_ON_RELATED.map((item) => ({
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
