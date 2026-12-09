import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  Breadcrumbs,
  Byline,
  Hero,
  IndexList,
  LocalNote,
  PageShell,
  Photo,
  Quote,
  SectionTitle,
  SourceList,
  SubscribeBand,
} from "@/components/site";
import {
  GUIDES,
  GUIDE_SLUGS,
  getGuide,
  type Guide,
  type GuideChapter,
} from "@/data/guides";
import { ALL_PHOTOS, type LibraryPhoto } from "@/data/photo-index";
import { SITE } from "@/data/site";

/**
 * /guides/[slug] — one long-form guide.
 *
 * The long read: a hero with a script kicker, the opening, then the chapters,
 * each with its own heading and its own photograph in its own shape, then the
 * band that says what to check on the morning, the pages worth reading next,
 * the byline and the sources.
 *
 * The page's one script accent is the hero kicker, so the note is set plain.
 * The only serif is the pull quote.
 */

export function generateStaticParams() {
  return GUIDE_SLUGS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const guide = getGuide(params.slug);
  if (!guide) return { title: "The guides" };
  return {
    title: guide.title,
    description: guide.standfirst,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      title: `${guide.title} · ${SITE.brand}`,
      description: guide.line,
      url: `/guides/${guide.slug}`,
      type: "article",
    },
  };
}

function photo(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) {
    throw new Error(`Guides: ${key} is not in the photograph library`);
  }
  return record;
}

/** The ground a chapter sits on. Neighbours never share one. */
const GROUNDS = ["", "s-band--rule", "s-band--wash", "s-band--rule"];

function Words({ chapter }: { chapter: GuideChapter }) {
  return (
    <>
      <SectionTitle as="h2" title={chapter.heading} />
      <div style={{ marginTop: "0.75rem" }}>
        {chapter.body.map((paragraph) => (
          <p className="s-lede" key={paragraph.slice(0, 48)}>
            {paragraph}
          </p>
        ))}
      </div>
    </>
  );
}

/**
 * One chapter. The photograph's place in the flow comes from the data, so a
 * guide can lead with a picture, sit one beside the words, or let it land
 * under them. A chapter with no photograph simply has none.
 */
function Chapter({ chapter, index }: { chapter: GuideChapter; index: number }) {
  const picture = chapter.photoKey ? (
    <Photo
      photo={photo(chapter.photoKey)}
      ratio={chapter.ratio ?? "photo"}
      sizes={
        chapter.layout === "lead"
          ? "(max-width: 900px) 100vw, 62vw"
          : chapter.layout === "pair"
            ? "(max-width: 900px) 100vw, 40vw"
            : "(max-width: 900px) 100vw, 70vw"
      }
    />
  ) : null;

  return (
    <section className={`s-band ${GROUNDS[index % GROUNDS.length]}`}>
      {chapter.layout === "lead" && picture ? (
        <div className="s-lead">
          {picture}
          <div>
            <Words chapter={chapter} />
          </div>
        </div>
      ) : chapter.layout === "pair" && picture ? (
        <div className="s-pair">
          <div>
            <Words chapter={chapter} />
          </div>
          {picture}
        </div>
      ) : (
        <>
          <Words chapter={chapter} />
          {picture ? <div style={{ marginTop: "1.5rem" }}>{picture}</div> : null}
        </>
      )}
    </section>
  );
}

/** The one serif on the page, taken from the guide's own last chapter. */
const QUOTES: Record<string, string> = {
  "coastal-walk":
    "The bays are the reward and the climb is the price. Nobody tells you about the last kilometre because nobody who has done it wants to talk about it.",
  "first-week":
    "The shire is small enough to learn in a week and large enough that a week is not enough. Both are true, and the second one is the reason people come back.",
  "noosa-river":
    "Everyone comes for the bay. The people who come back come for the river, and they cannot always say why.",
  hinterland:
    "The coast is the shire's front room and the hinterland is the house behind it. Most visitors never open the door.",
};

export default function GuidePage({ params }: { params: { slug: string } }) {
  const guide: Guide | undefined = getGuide(params.slug);
  if (!guide) notFound();

  const quote = QUOTES[guide.slug];

  return (
    <PageShell
      head={
        <Hero
          photo={photo(guide.heroKey)}
          kicker={guide.kicker}
          title={guide.title}
          line={guide.line}
          above={
            <Breadcrumbs items={[{ label: "The guides", href: "/guides" }, { label: guide.name }]} />
          }
        />
      }
    >
      {/* ── The opening ────────────────────────────────────────────── */}
      <section className="s-band">
        <p className="s-standfirst">{guide.standfirst}</p>
        <div style={{ marginTop: "1rem" }}>
          {guide.opening.map((paragraph) => (
            <p className="s-lede" key={paragraph.slice(0, 48)}>
              {paragraph}
            </p>
          ))}
        </div>
        <div style={{ marginTop: "1.25rem" }}>
          <Byline
            author={SITE.editor.name}
            role={SITE.editor.role}
            written={guide.written}
            next={guide.nextCheck}
          />
        </div>
      </section>

      {/* ── The chapters, up to the pull quote ─────────────────────── */}
      {guide.chapters.map((chapter, index) => (
        <Chapter key={chapter.heading} chapter={chapter} index={index} />
      ))}

      {/* ── The pull quote ─────────────────────────────────────────── */}
      {quote ? (
        <section className="s-band s-band--wash">
          <Quote>{quote}</Quote>
        </section>
      ) : null}

      {/* ── What to check on the morning ───────────────────────────── */}
      <section className="s-band s-band--rule">
        <SectionTitle as="h2" title={guide.check.heading} />
        <p className="s-lede" style={{ marginTop: "0.75rem" }}>
          {guide.check.line}
        </p>
        <ul className="s-list" style={{ marginTop: "1.25rem" }}>
          {guide.check.items.map((item) => (
            <li className="s-list__row" key={item}>
              {item}
            </li>
          ))}
        </ul>
        <p style={{ marginTop: "1.25rem" }}>
          <a className="s-link" href={guide.check.action.href} target="_blank" rel="noopener noreferrer">
            {guide.check.action.label}
          </a>
        </p>
      </section>

      {/* ── The note, in the margin ────────────────────────────────── */}
      <section className="s-band s-band--wash">
        <LocalNote plain>
          Read the authority on the morning you go. The park, the council and the operators each
          publish their own current version, and theirs is the one that is right.
        </LocalNote>
      </section>

      {/* ── What to read next ──────────────────────────────────────── */}
      <section className="s-band s-band--rule">
        <SectionTitle as="h2" title="Three pages that go with this one" />
        <div style={{ marginTop: "1.25rem" }}>
          <IndexList items={guide.next} columns={3} />
        </div>
        <div style={{ marginTop: "1.5rem" }}>
          <IndexList
            items={GUIDES.filter((other) => other.slug !== guide.slug).map((other) => ({
              label: other.name,
              href: `/guides/${other.slug}`,
            }))}
            columns={3}
          />
        </div>
      </section>

      {/* ── Who checked it, and against what ───────────────────────── */}
      {/* The rule above already separates this band, so it takes no rule of
          its own: a rule under a rule reads as a mistake. */}
      <section className="s-band s-band--tight">
        <Byline
          author={SITE.editor.name}
          role={SITE.editor.role}
          written={guide.written}
          next={guide.nextCheck}
        />
        <div style={{ marginTop: "1rem" }}>
          <SourceList sources={guide.sources} />
        </div>
      </section>

      <SubscribeBand />
    </PageShell>
  );
}
