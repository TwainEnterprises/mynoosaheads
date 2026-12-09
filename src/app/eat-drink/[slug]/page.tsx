import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  Breadcrumbs,
  Byline,
  Hero,
  IndexList,
  LocalNote,
  OperatorCard,
  PageShell,
  Photo,
  SectionTitle,
  SourceList,
  SubscribeBand,
} from "@/components/site";
import { ALL_PHOTOS, type LibraryPhoto } from "@/data/photo-index";
import { OPERATORS, type OperatorRecord } from "@/data/operators";
import {
  EATING,
  EATING_SLUGS,
  EATING_CHECKED,
  getEating,
  type Eating,
  type EatingBand,
  type EatingSection,
} from "@/data/eatDrink";
import { SITE } from "@/data/site";

/**
 * /eat-drink/[slug] — one of the four places to eat.
 *
 * The page asks the same questions in the same order for all four: what it
 * is, three or four things worth knowing, the operators we hold, where to
 * stay, how to get there, and the note. The rhythm is not the same: each
 * section carries its photograph in a different shape, and the bands alternate
 * between a rule and a wash so no two neighbours look alike.
 *
 * The page's one script accent is the hero kicker, so the note is set plain.
 * There is no pull quote here, so the photographs carry the emphasis.
 */

export function generateStaticParams() {
  return EATING_SLUGS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const entry = getEating(params.slug);
  if (!entry) return { title: "Where to eat and drink" };
  return {
    title: entry.title,
    description: entry.standfirst,
    alternates: { canonical: `/eat-drink/${entry.slug}` },
    openGraph: {
      title: `${entry.title} · ${SITE.brand}`,
      description: entry.line,
      url: `/eat-drink/${entry.slug}`,
      type: "article",
    },
  };
}

function photo(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) {
    throw new Error(`Eat & Drink: ${key} is not in the photograph library`);
  }
  return record;
}

function operator(slug: string): OperatorRecord {
  const record = OPERATORS.find((entry) => entry.slug === slug);
  if (!record) {
    throw new Error(`Eat & Drink: no operator "${slug}"`);
  }
  return record;
}

/** The ground a section sits on. Neighbours never share one. */
const GROUNDS = ["", "s-band--rule", "s-band--wash", "s-band--rule"];

function Words({ section }: { section: EatingSection }) {
  return (
    <>
      <SectionTitle as="h2" title={section.heading} />
      <div style={{ marginTop: "0.75rem" }}>
        {section.body.map((paragraph) => (
          <p className="s-lede" key={paragraph.slice(0, 48)}>
            {paragraph}
          </p>
        ))}
      </div>
    </>
  );
}

/**
 * One editorial section. The photograph's place in the flow comes from the
 * data, so a page can lead with a picture, sit one beside the words, or let
 * it land under them.
 */
function Editorial({ section, index }: { section: EatingSection; index: number }) {
  const picture = section.photoKey ? (
    <Photo
      photo={photo(section.photoKey)}
      ratio={section.ratio ?? "photo"}
      sizes={
        section.layout === "lead"
          ? "(max-width: 900px) 100vw, 62vw"
          : section.layout === "pair"
            ? "(max-width: 900px) 100vw, 40vw"
            : "(max-width: 900px) 100vw, 70vw"
      }
    />
  ) : null;

  return (
    <section className={`s-band ${GROUNDS[index % GROUNDS.length]}`}>
      {section.layout === "lead" && picture ? (
        <div className="s-lead">
          {picture}
          <div>
            <Words section={section} />
          </div>
        </div>
      ) : section.layout === "pair" && picture ? (
        <div className="s-pair">
          <div>
            <Words section={section} />
          </div>
          {picture}
        </div>
      ) : (
        <>
          <Words section={section} />
          {picture ? <div style={{ marginTop: "1.5rem" }}>{picture}</div> : null}
        </>
      )}
    </section>
  );
}

/** Where to stay, how to get there: a line and the links. */
function Band({ band, wash = false }: { band: EatingBand; wash?: boolean }) {
  return (
    <section className={`s-band ${wash ? "s-band--wash" : "s-band--rule"}`}>
      <SectionTitle as="h2" title={band.heading} />
      <p className="s-lede" style={{ marginTop: "0.75rem" }}>
        {band.line}
      </p>
      <div style={{ marginTop: "1.25rem" }}>
        <IndexList items={band.links} columns={3} />
      </div>
    </section>
  );
}

export default function EatingPage({ params }: { params: { slug: string } }) {
  const entry: Eating | undefined = getEating(params.slug);
  if (!entry) notFound();

  /* The slugs are the source of truth, not the category: the morning page
     holds two markets that sit in the "do" category of the directory. */
  const operators = entry.operators.slugs.map(operator);

  return (
    <PageShell
      head={
        <Hero
          photo={photo(entry.heroKey)}
          kicker={entry.kicker}
          title={entry.title}
          line={entry.line}
          above={
            <Breadcrumbs
              items={[
                { label: "Where to eat and drink", href: "/eat-drink" },
                { label: entry.navLabel },
              ]}
            />
          }
        />
      }
    >
      {/* ── The introduction ───────────────────────────────────────── */}
      <section className="s-band">
        <p className="s-standfirst">{entry.standfirst}</p>
      </section>

      {/* ── Three or four things worth knowing ─────────────────────── */}
      {entry.sections.map((section, index) => (
        <Editorial key={section.heading} section={section} index={index} />
      ))}

      {/* ── The note, in the margin ────────────────────────────────── */}
      <section className="s-band s-band--wash">
        <LocalNote plain>{entry.note}</LocalNote>
      </section>

      {/* ── The tables we hold a record for ────────────────────────── */}
      <section className="s-band s-band--rule">
        <SectionTitle as="h2" title={entry.operators.heading} />
        <p className="s-lede" style={{ marginTop: "0.75rem" }}>
          {entry.operators.line}
        </p>
        <div className="s-stay" style={{ marginTop: "1.5rem" }}>
          {operators.map((record) => (
            <OperatorCard
              key={record.slug}
              name={record.name}
              line={record.oneLine}
              place={record.place}
              href={record.href}
              note={record.disclosure}
            />
          ))}
        </div>
      </section>

      {/* ── Stay, get there ────────────────────────────────────────── */}
      <Band band={entry.stay} wash />
      <Band band={entry.getting} />

      {/* ── What else is in the section ────────────────────────────── */}
      <section className="s-band s-band--wash">
        <SectionTitle as="h2" title="The rest of the four" />
        <p className="s-lede" style={{ marginTop: "0.75rem" }}>
          The other three, in the order a first visit needs them.
        </p>
        <div style={{ marginTop: "1.25rem" }}>
          <IndexList
            items={EATING.filter((other) => other.slug !== entry.slug).map((other) => ({
              label: other.navLabel,
              href: `/eat-drink/${other.slug}`,
            }))}
            columns={3}
          />
        </div>
      </section>

      {/* ── Who checked it, and against what ───────────────────────── */}
      {/* The wash above already separates this band, so it takes no rule of
          its own: a rule under a wash reads as a mistake. */}
      <section className="s-band s-band--tight">
        <Byline author={SITE.editor.name} role={SITE.editor.role} written={EATING_CHECKED} />
        <div style={{ marginTop: "1rem" }}>
          <SourceList sources={entry.sources} />
        </div>
      </section>

      <SubscribeBand />
    </PageShell>
  );
}
