import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  Breadcrumbs,
  Byline,
  Hero,
  IndexList,
  PageShell,
  Photo,
  SectionTitle,
  SourceList,
  SubscribeBand,
} from "@/components/site";
import { PLACE_SLUGS, getPlace, type PlaceBand, type PlaceSection } from "@/data/places";
import { SITE } from "@/data/site";

/**
 * /destinations/[slug] — one place.
 *
 * The page is the same set of questions in the same order for all ten places:
 * what it is, four things worth knowing, where to eat, where to stay, how to
 * get there, and what to read next. The rhythm is not the same: each section
 * carries its photograph in a different shape, and the bands alternate between
 * a rule and a wash so no two neighbours look alike.
 *
 * The page's one script accent is the hero kicker. The only serif is nowhere:
 * there is no pull quote here, so the photographs carry the emphasis.
 */

export function generateStaticParams() {
  return PLACE_SLUGS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const place = getPlace(params.slug);
  if (!place) return { title: "Destinations" };
  return {
    title: place.name,
    description: place.line,
    alternates: { canonical: `/destinations/${place.slug}` },
    openGraph: {
      title: `${place.name} · ${SITE.brand}`,
      description: place.line,
      url: `/destinations/${place.slug}`,
      type: "article",
    },
  };
}

/** The ground a section sits on. Neighbours never share one. */
const GROUNDS = ["", "s-band--rule", "s-band--wash", "s-band--rule"];

function Words({ section }: { section: PlaceSection }) {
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
 * data, so a place can lead with a picture, sit one beside the words, or let
 * it land under them.
 */
function Editorial({ section, index }: { section: PlaceSection; index: number }) {
  const picture = section.photo ? (
    <Photo
      photo={section.photo}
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

/** Where to eat, where to stay, how to get there: a line and the links. */
function Band({ band, wash = false }: { band: PlaceBand; wash?: boolean }) {
  const links = band.links.flatMap((link) =>
    link.href ? [{ label: link.label, href: link.href }] : [],
  );
  return (
    <section className={`s-band ${wash ? "s-band--wash" : "s-band--rule"}`}>
      <SectionTitle as="h2" title={band.heading} />
      <p className="s-lede" style={{ marginTop: "0.75rem" }}>
        {band.line}
      </p>
      {links.length ? (
        <div style={{ marginTop: "1.25rem" }}>
          <IndexList items={links} columns={3} />
        </div>
      ) : null}
    </section>
  );
}

export default function PlacePage({ params }: { params: { slug: string } }) {
  const place = getPlace(params.slug);
  if (!place) notFound();

  const guideLinks = place.guides.links.flatMap((link) =>
    link.href ? [{ label: link.label, href: link.href }] : [],
  );

  return (
    <PageShell
      head={
        <Hero
          photo={place.heroPhoto}
          kicker={place.kicker}
          title={place.name}
          line={place.line}
          above={
            <Breadcrumbs
              items={[{ label: "Destinations", href: "/destinations" }, { label: place.name }]}
            />
          }
        />
      }
    >
      {/* ── The introduction ───────────────────────────────────────── */}
      <section className="s-band">
        <p className="s-standfirst">{place.intro}</p>
      </section>

      {/* ── Four things worth knowing ──────────────────────────────── */}
      {place.sections.map((section, index) => (
        <Editorial key={section.heading} section={section} index={index} />
      ))}

      {/* ── Eat, stay, get there ───────────────────────────────────── */}
      <Band band={place.eat} wash />
      <Band band={place.stay} />
      <Band band={place.getting} wash />

      {/* ── What to read next ──────────────────────────────────────── */}
      <section className="s-band s-band--rule">
        <SectionTitle as="h2" title={place.guides.heading} />
        <p className="s-lede" style={{ marginTop: "0.75rem" }}>
          {place.guides.line}
        </p>
        <div style={{ marginTop: "1.25rem" }}>
          <IndexList items={guideLinks} columns={3} />
        </div>
      </section>

      {/* ── Who checked it, and against what ───────────────────────── */}
      {/* The rule above already separates this band, so it takes no rule of
          its own: a rule under a rule reads as a mistake. */}
      <section className="s-band s-band--tight">
        <Byline author={SITE.editor.name} role={SITE.editor.role} written={place.checked} />
        <div style={{ marginTop: "1rem" }}>
          <SourceList sources={place.sources} />
        </div>
      </section>

      <SubscribeBand />
    </PageShell>
  );
}
