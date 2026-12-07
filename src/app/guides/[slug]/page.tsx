import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  Byline,
  Figure,
  PageShell,
  Photo,
  PhotoCredit,
  PhotoStrip,
  Quote,
  SectionTitle,
  SourceList,
} from "@/components/site";
import {
  GUIDES,
  GUIDE_SLUGS,
  getGuide,
  type GuideSection,
} from "@/data/guides";
import { ALL_PHOTOS, type LibraryPhoto } from "@/data/photo-index";
import { SITE } from "@/data/site";

/**
 * /guides/[slug] — one long-form guide, on the T5 template.
 *
 * The body is one section: the opening, then the chapters, each with its own
 * heading and photograph, then the sources. Around it sit the pull quote, the
 * checklist band, the photographs, the three pages worth reading next and the
 * closing call. Six patterns, each used once.
 *
 * The slug set is the one the ten place pages already link to, so every one of
 * those links resolves.
 */

function photo(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) {
    throw new Error(`guides: ${key} is not in the photograph library`);
  }
  return record;
}

export function generateStaticParams() {
  return GUIDE_SLUGS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const guide = getGuide(params.slug);
  if (!guide) return { title: "Guides" };
  return {
    title: guide.title,
    description: guide.standfirst,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      title: `${guide.title} · ${SITE.brand}`,
      description: guide.standfirst,
      url: `/guides/${guide.slug}`,
      type: "article",
    },
  };
}

function sectionOf<K extends GuideSection["kind"]>(
  sections: GuideSection[],
  kind: K,
): Extract<GuideSection, { kind: K }> | undefined {
  return sections.find((section) => section.kind === kind) as
    | Extract<GuideSection, { kind: K }>
    | undefined;
}

export default function GuidePage({ params }: { params: { slug: string } }) {
  const guide = getGuide(params.slug);
  if (!guide) notFound();

  const intro = sectionOf(guide.sections, "intro");
  const chapters = guide.sections.filter(
    (section): section is Extract<GuideSection, { kind: "chapter" }> =>
      section.kind === "chapter",
  );
  const quote = sectionOf(guide.sections, "quote");
  const checklist = sectionOf(guide.sections, "checklist");
  const strip = sectionOf(guide.sections, "strip");
  const readNext = sectionOf(guide.sections, "read-next");
  const close = sectionOf(guide.sections, "close");
  const [focalX = 0.5, focalY = 0.5] = guide.heroFocal ?? [];

  return (
    <PageShell
      pattern="P01"
      kicker={guide.eyebrow}
      title={guide.title}
      standfirst={guide.standfirst}
      hero={
        <Photo
          photo={photo(guide.heroKey)}
          ratio="wide"
          priority
          caption={false}
          credit={false}
          sizes="100vw"
          focalX={focalX}
          focalY={focalY}
        />
      }
      heroCredit={<PhotoCredit photo={photo(guide.heroKey)} />}
      breadcrumbs={[{ label: "Guides", href: "/guides" }, { label: guide.name }]}
    >
      <section className="pat-intro">
        <div className="page">
          <div className="pat-intro__body copy stack-24">
            {intro?.paragraphs.map((paragraph) => (
              <p className="type-b2" key={paragraph.slice(0, 32)}>
                {paragraph}
              </p>
            ))}
            <Byline author={SITE.editor.name} role={SITE.editor.role} checked={guide.checked} />

            {chapters.map((chapter) => (
              <div key={chapter.heading} className="stack-24">
                <h2 className="type-d3">{chapter.heading}</h2>
                {chapter.paragraphs.map((paragraph) => (
                  <p className="type-b2" key={paragraph.slice(0, 32)}>
                    {paragraph}
                  </p>
                ))}
                {chapter.figure ? (
                  <Figure
                    photo={photo(chapter.figure)}
                    ratio="wide"
                    sizes="(max-width: 1023px) 100vw, 640px"
                  />
                ) : null}
              </div>
            ))}

            <SourceList sources={guide.sources} retrieved={guide.checked} />
          </div>
        </div>
      </section>

      {quote ? (
        <section className="pat-quote">
          <div className="page">
            <Quote attribution={quote.attribution}>{quote.text}</Quote>
          </div>
        </section>
      ) : null}

      {checklist ? (
        <section className="pat-data">
          <div className="page">
            <div className="stack-16" style={{ maxWidth: "var(--v4-text)" }}>
              <p className="kicker type-l1">{checklist.kicker}</p>
              <h2 className="type-d3">{checklist.title}</h2>
              <p className="type-b2">{checklist.body}</p>
              <ul className="index-list__items">
                {checklist.items.map((item) => (
                  <li key={item} className="type-b3">
                    {item}
                  </li>
                ))}
              </ul>
              <a
                className="link type-b3"
                href={checklist.action.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {checklist.action.label}
              </a>
            </div>
          </div>
        </section>
      ) : null}

      {strip ? (
        <section className="pat-strip">
          <div className="page">
            <PhotoStrip label={strip.label} photos={strip.keys.map(photo)} ratio="photo" />
          </div>
        </section>
      ) : null}

      {readNext ? (
        <section className="pat-list">
          <div className="page">
            <SectionTitle kicker={readNext.kicker} title={readNext.title} />
            <ul className="guide-list">
              {readNext.items.map((item) => (
                <li key={item.href} className="guide-item">
                  <div>
                    <Figure
                      photo={photo(item.key)}
                      ratio="portrait"
                      zoom
                      sizes="(max-width: 639px) 100vw, 200px"
                    />
                  </div>
                  <div className="guide-item__text">
                    <p className="type-l2">Guide</p>
                    <h3 className="type-h1">
                      <Link href={item.href}>{item.label}</Link>
                    </h3>
                    <p className="type-b3">{item.line}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {close ? (
        <section className="pat-cta">
          <div className="page">
            <div className="stack-24" style={{ maxWidth: "var(--v4-wide)" }}>
              <p className="kicker type-l1">{close.kicker}</p>
              <h2 className="type-d2">{close.title}</h2>
              <p className="type-b2">{close.body}</p>
              <div>
                {close.action.href.startsWith("http") ? (
                  <a
                    className="button button--primary"
                    href={close.action.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {close.action.label}
                  </a>
                ) : (
                  <Link className="button button--primary" href={close.action.href}>
                    {close.action.label}
                  </Link>
                )}
              </div>
              <nav aria-label="The other guides" className="stack-12">
                <p className="kicker type-l1">The other three</p>
                <ul
                  className="index-list__items"
                  style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}
                >
                  {GUIDES.filter((other) => other.slug !== guide.slug).map((other) => (
                    <li key={other.slug}>
                      <Link className="link type-b3" href={`/guides/${other.slug}`}>
                        {other.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </section>
      ) : null}
    </PageShell>
  );
}
