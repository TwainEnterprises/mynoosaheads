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
  PLAN_ACCESS,
  PLAN_AROUND,
  PLAN_DUSK_NOTE,
  PLAN_DUSK_PHOTO,
  PLAN_FAQS,
  PLAN_HERE,
  PLAN_HERE_NOTE,
  PLAN_HERO,
  PLAN_LOOK,
  PLAN_QUOTE,
  PLAN_RELATED,
  PLAN_SEASONS,
  PLAN_SEASON_NOTE,
  PLAN_STANDFIRST,
  PLAN_WALK_NOTE,
  PLAN_WALK_PHOTOS,
} from "@/data/plan";

export const metadata: Metadata = {
  title: "Planning a trip to Noosa",
  description:
    "Getting here by air, road and rail, getting around by bus, ferry and foot, when to come, access, and the practical questions — with the authority for each answer.",
  alternates: { canonical: "/plan" },
  openGraph: {
    title: "Planning a trip to Noosa · My Noosa Heads",
    description:
      "Arrive, move around, and choose the week. Where a fare or a timetable would sit, we link the authority that publishes it.",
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

/** The practical questions, with the authority behind each answer. */
function FaqList() {
  return (
    <dl style={{ margin: 0, display: "grid", gap: "2rem" }}>
      {PLAN_FAQS.map((faq) => (
        <div
          key={faq.q}
          style={{ borderTop: "1px solid var(--v3-line)", paddingTop: "1rem" }}
        >
          <dt className="v3-display-sm">{faq.q}</dt>
          <dd style={{ margin: "0.5rem 0 0" }}>
            <p className="v3-body" style={{ maxWidth: "66ch" }}>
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
        lede="The highway and the airport do the arriving. Once you are here, the bus, the ferry and your own feet are usually faster than the car."
      />

      <div className="v3-container" style={{ paddingBlock: "0.875rem" }}>
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Plan" }]} />
      </div>

      {/* ── Standfirst ─────────────────────────────────────────────── */}
      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <TextBlock width="narrow">
            <p className="v3-lede">{PLAN_STANDFIRST[0]}</p>
            <p className="v3-body" style={{ marginTop: "1rem" }}>
              {PLAN_STANDFIRST[1]}
            </p>
          </TextBlock>
        </div>
      </section>

      {/* ── 1. Getting here ────────────────────────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle kicker="Arrive" title="GETTING HERE" />
          <div className="v3-rail v3-rail--feature" style={{ marginTop: "2rem" }}>
            <TextBlock width="normal">
              {PLAN_HERE.map((paragraph, index) => (
                <p
                  key={paragraph.slice(0, 32)}
                  className="v3-body"
                  style={{ marginTop: index === 0 ? 0 : "1rem" }}
                >
                  {paragraph}
                </p>
              ))}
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
          <TextBlock width="normal">
            {PLAN_AROUND.map((paragraph, index) => (
              <p
                key={paragraph.slice(0, 32)}
                className="v3-body"
                style={{ marginTop: index === 0 ? "1.5rem" : "1rem" }}
              >
                {paragraph}
              </p>
            ))}
          </TextBlock>
          <div className="v3-grid v3-grid--2" style={{ marginTop: "2.5rem" }}>
            <PhotoFrame photo={PLAN_WALK_PHOTOS[0]} ratio="photo" showCredit />
            <PhotoFrame photo={PLAN_WALK_PHOTOS[1]} ratio="photo" showCredit />
          </div>
          <TextBlock width="narrow">
            <p className="v3-body" style={{ marginTop: "1.25rem" }}>
              {PLAN_WALK_NOTE}
            </p>
          </TextBlock>
        </div>
      </section>

      {/* ── 3. When to come ────────────────────────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle kicker="When" title="WHEN TO COME" />
          <div className="v3-rail v3-rail--feature" style={{ marginTop: "2.5rem" }}>
            <NumberedList items={PLAN_SEASONS} />
            <div>
              <LocalNote by={PLAN_SEASON_NOTE.by}>{PLAN_SEASON_NOTE.text}</LocalNote>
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
          <SectionTitle
            kicker="The small print"
            title="THE PRACTICAL QUESTIONS"
            intro={
              <p className="v3-body">
                Eight things people ask before they book. Each one links to the
                authority behind the answer.
              </p>
            }
          />
          <div style={{ marginTop: "2.5rem" }}>
            <FaqList />
          </div>
        </div>
      </section>

      {/* ── 6. Pull quote ──────────────────────────────────────────── */}
      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <PullQuote text={PLAN_QUOTE.text} source={PLAN_QUOTE.source} />
        </div>
      </section>

      {/* ── 7. Partner picks and the ad slot ───────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle
            kicker="Partner picks"
            title="GETTING HERE AND AROUND"
            intro={
              <p className="v3-body">
                The listings we send people to for transfers, parking and
                getting about. We do not run them and we do not set their
                fares.
              </p>
            }
          />
          <div style={{ marginTop: "2rem" }}>
            <AdSlot slot="section-leaderboard" />
          </div>
          <div style={{ marginTop: "2.5rem" }}>
            <AffiliateRail category="transport" heading="Parking, transfers and coaches" />
          </div>
        </div>
      </section>

      {/* ── 8. Where to check, and what else to read ───────────────── */}
      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <SectionTitle kicker="Check it yourself" title="WHERE TO CHECK" />
          <div style={{ marginTop: "2rem" }}>
            <LinkIndex
              items={PLAN_LOOK.map((source) => ({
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
                items={PLAN_RELATED.map((item) => ({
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
