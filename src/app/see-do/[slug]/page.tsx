import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";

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
  ACTIVITIES,
  ACTIVITY_SLUGS,
  ACTIVITIES_CHECKED,
  getActivity,
  type Activity,
  type ActivityBand,
  type ActivitySection,
} from "@/data/seeDo";
import { SITE } from "@/data/site";

/**
 * /see-do/[slug] — one of the eight things to do.
 *
 * The page asks the same questions in the same order for all eight: what it
 * is, three or four things worth knowing, the operators we hold, where to eat,
 * where to stay, how to get there, and the note. The rhythm is not the same:
 * each section carries its photograph in a different shape, and the bands
 * alternate between a rule and a wash so no two neighbours look alike.
 *
 * The page's one script accent is the hero kicker, so the note is set plain.
 * There is no pull quote here, so the photographs carry the emphasis.
 */

export function generateStaticParams() {
  return ACTIVITY_SLUGS.map((slug) => ({ slug }));
}

/** Old URLs the navigation and the wider site still point at. */
const ALIASES: Record<string, string> = { boating: "water" };

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const slug = ALIASES[params.slug] ?? params.slug;
  const activity = getActivity(slug);
  if (!activity) return { title: "What to see and do" };
  return {
    title: activity.title,
    description: activity.standfirst,
    alternates: { canonical: `/see-do/${activity.slug}` },
    openGraph: {
      title: `${activity.title} · ${SITE.brand}`,
      description: activity.line,
      url: `/see-do/${activity.slug}`,
      type: "article",
    },
  };
}

function photo(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) {
    throw new Error(`See & Do: ${key} is not in the photograph library`);
  }
  return record;
}

function operator(slug: string): OperatorRecord {
  const record = OPERATORS.find((entry) => entry.slug === slug);
  if (!record) {
    throw new Error(`See & Do: no operator "${slug}"`);
  }
  return record;
}

/** The ground a section sits on. Neighbours never share one. */
const GROUNDS = ["", "s-band--rule", "s-band--wash", "s-band--rule"];

function Words({ section }: { section: ActivitySection }) {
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
function Editorial({ section, index }: { section: ActivitySection; index: number }) {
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

/** Where to eat, where to stay, how to get there: a line and the links. */
function Band({ band, wash = false }: { band: ActivityBand; wash?: boolean }) {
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

export default function ActivityPage({ params }: { params: { slug: string } }) {
  const alias = ALIASES[params.slug];
  if (alias) permanentRedirect(`/see-do/${alias}`);

  const activity: Activity | undefined = getActivity(params.slug);
  if (!activity) notFound();

  const operators = activity.operators?.slugs.map(operator) ?? [];

  return (
    <PageShell
      head={
        <Hero
          photo={photo(activity.heroKey)}
          kicker={activity.kicker}
          title={activity.title}
          line={activity.line}
          above={
            <Breadcrumbs
              items={[
                { label: "What to see and do", href: "/see-do" },
                { label: activity.navLabel },
              ]}
            />
          }
        />
      }
    >
      {/* ── The introduction ───────────────────────────────────────── */}
      <section className="s-band">
        <p className="s-standfirst">{activity.standfirst}</p>
      </section>

      {/* ── Three or four things worth knowing ─────────────────────── */}
      {activity.sections.map((section, index) => (
        <Editorial key={section.heading} section={section} index={index} />
      ))}

      {/* ── The note, in the margin ────────────────────────────────── */}
      <section className="s-band s-band--wash">
        <LocalNote plain>{activity.note}</LocalNote>
      </section>

      {/* ── Who runs it, where we hold a record ────────────────────── */}
      {activity.operators ? (
        <section className="s-band s-band--rule">
          <SectionTitle as="h2" title={activity.operators.heading} />
          <p className="s-lede" style={{ marginTop: "0.75rem" }}>
            {activity.operators.line}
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
      ) : null}

      {/* ── Eat, stay, get there ───────────────────────────────────── */}
      <Band band={activity.eat} wash={!activity.operators} />
      <Band band={activity.stay} />
      <Band band={activity.getting} wash />

      {/* ── What else is in the section ────────────────────────────── */}
      <section className="s-band s-band--rule">
        <SectionTitle as="h2" title="The rest of the eight" />
        <p className="s-lede" style={{ marginTop: "0.75rem" }}>
          The other seven, in the order a first visit needs them.
        </p>
        <div style={{ marginTop: "1.25rem" }}>
          <IndexList
            items={ACTIVITIES.filter((entry) => entry.slug !== activity.slug).map((entry) => ({
              label: entry.navLabel,
              href: `/see-do/${entry.slug}`,
            }))}
            columns={3}
          />
        </div>
      </section>

      {/* ── Who checked it, and against what ───────────────────────── */}
      {/* The rule above already separates this band, so it takes no rule of
          its own: a rule under a rule reads as a mistake. */}
      <section className="s-band s-band--tight">
        <Byline author={SITE.editor.name} role={SITE.editor.role} written={ACTIVITIES_CHECKED} />
        <div style={{ marginTop: "1rem" }}>
          <SourceList sources={activity.sources} />
        </div>
      </section>

      <SubscribeBand />
    </PageShell>
  );
}
