/**
 * V2CategoryPage — the v2 shared layout for the functional-area landing
 * pages (surf & weather, national park, accommodation, things to do,
 * fishing, boats, travel, webcams).
 *
 * MSN-3101. The v1 layout (src/components/CategoryPage.tsx) is left
 * untouched; this is the v2 equivalent and follows the same content
 * contract: hero photo + eyebrow + title + subtitle + flourish, the
 * editorial body section by section with its paragraphs and bullets, the
 * inline captioned photographs, the primary-source list, the editorial
 * callout, the related links, and the editorial note with the
 * report-an-error action.
 *
 * Nothing in the copy is rewritten here — the component only decides how
 * the copy is laid out.
 */

import type { ReactNode } from "react";
import Link from "next/link";
import { CATEGORY_PHOTOS, type WikimediaPhoto } from "@/data/photos";
import { V2Callout } from "./V2Callout";
import { V2Figure } from "./V2Figure";
import { V2Hero } from "./V2Hero";
import { V2RelatedCard } from "./V2SourceRail";
import { V2SourceRail } from "./V2SourceRail";
import { figureDimensions } from "./photoDimensions";

export type V2CategoryPageProps = {
  eyebrow: string;
  /** First line of the hero headline. */
  titleLine: string;
  /** Second line of the hero headline, rendered in gold. */
  titleLineAccent: string;
  subtitle: ReactNode;
  flourish?: ReactNode;
  /** Category slug — drives which photos render. */
  slug: string;
  /** Heading for the editorial-body band. Defaults to "The guide". */
  guideHeading?: string;
  primarySources: { label: string; href: string }[];
  bodySections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  disclosure?: ReactNode;
  callout?: {
    title: string;
    body: ReactNode;
  };
  relatedLinks?: { label: string; href: string; description: string }[];
};

const creditLine = (p: WikimediaPhoto) =>
  "Photo: " + p.author + " / Wikimedia Commons · " + p.licence;

export function V2CategoryPage({
  eyebrow,
  titleLine,
  titleLineAccent,
  subtitle,
  flourish,
  slug,
  guideHeading = "The guide",
  primarySources,
  bodySections,
  disclosure,
  callout,
  relatedLinks,
}: V2CategoryPageProps) {
  const photos = CATEGORY_PHOTOS[slug];
  // Measured intrinsic sizes — reserved boxes must match the loaded image
  // exactly, or the page shifts when a lazy photograph arrives.
  const inlineDims = photos.inline.map((photo) => figureDimensions(photo.url));

  return (
    <div className="v2-root">
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <V2Hero
        imageSrc={photos.hero.url}
        imageAlt={photos.hero.caption}
        eyebrow={eyebrow}
        titleLine={titleLine}
        titleLineAccent={titleLineAccent}
        subtitle={subtitle}
        flourish={flourish}
        credit={
          <>
            {photos.hero.caption} · {creditLine(photos.hero)}
          </>
        }
        actions={
          <>
            <a className="v2-btn v2-btn--gold" href="#guide">
              Read the guide
              <span className="v2-arrow" aria-hidden="true">
                →
              </span>
            </a>
            <a className="v2-btn v2-btn--glass" href="#sources">
              Primary sources
            </a>
          </>
        }
      />

      {/* ── Editorial body + source rail ────────────────────────────── */}
      <section
        id="guide"
        className="v2-band v2-band--light"
        aria-labelledby="v2-guide-heading"
      >
        <div className="v2-container">
          <div className="v2-split v2-split--media">
            <div>
              <h2 id="v2-guide-heading" className="v2-h2">
                {guideHeading}
              </h2>
              <div className="v2-prose" style={{ marginTop: "1.5rem" }}>
                {bodySections.map((section, i) => (
                  <section
                    key={section.heading}
                    aria-labelledby={`v2-section-${i}-heading`}
                    style={{ marginBottom: "2.25rem" }}
                  >
                    <h3
                      id={`v2-section-${i}-heading`}
                      className="v2-h3"
                      style={{ marginBottom: "0.75rem" }}
                    >
                      {section.heading}
                    </h3>
                    {section.paragraphs.map((paragraph, j) => (
                      <p key={j}>{paragraph}</p>
                    ))}
                    {section.bullets && section.bullets.length > 0 ? (
                      <ul>
                        {section.bullets.map((bullet, j) => (
                          <li key={j}>{bullet}</li>
                        ))}
                      </ul>
                    ) : null}
                    {photos.inline[i % photos.inline.length] ? (
                      <div style={{ marginTop: "1.5rem" }}>
                        <V2Figure
                          src={photos.inline[i % photos.inline.length].url}
                          width={inlineDims[i % inlineDims.length].width}
                          height={inlineDims[i % inlineDims.length].height}
                          caption={photos.inline[i % photos.inline.length].caption}
                          credit={creditLine(
                            photos.inline[i % photos.inline.length],
                          )}
                          /* MSN-3101: eager, matching the MSN-3100 reference
                           * route. A lazy figure the reader never scrolled to
                           * stays an empty navy plate in a full-page capture,
                           * which reads as a broken photograph. */
                          eager
                        />
                      </div>
                    ) : null}
                  </section>
                ))}
              </div>
            </div>

            <div className="v2-split__media">
              <div id="sources">
                <V2SourceRail
                  title="Primary sources"
                  sources={primarySources}
                  onDark={false}
                  note={
                    <>
                      All sources are public. If a link breaks, please{" "}
                      <Link href="/contact">let us know</Link>.
                    </>
                  }
                />
              </div>
              {disclosure ? (
                <div style={{ marginTop: "1.25rem" }}>
                  <V2Callout title="Disclosure" body={disclosure} />
                </div>
              ) : null}
              <div className="v2-rail v2-rail--light" style={{ marginTop: "1.25rem" }}>
                <h3 className="v2-rail__title">Editorial</h3>
                <p className="v2-rail__note" style={{ marginTop: 0, paddingTop: 0, borderTop: "none" }}>
                  Live tiles refresh every 30 minutes from BOM and Open-Meteo.
                  Editorial copy is reviewed monthly against current QPWS and
                  council sources.
                </p>
                <p style={{ marginTop: "1.25rem" }}>
                  <Link className="v2-btn v2-btn--outline v2-btn--sm" href="/contact">
                    Report an error
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Callout ──────────────────────────────────────────────────── */}
      {callout ? (
        <section className="v2-band v2-band--dark" aria-labelledby="v2-callout-heading">
          <div className="v2-container">
            <h2 id="v2-callout-heading" className="sr-only">
              {callout.title}
            </h2>
            <V2Callout title={callout.title} body={callout.body} onDark />
          </div>
        </section>
      ) : null}

      {/* ── Related ──────────────────────────────────────────────────── */}
      {relatedLinks && relatedLinks.length > 0 ? (
        <section className="v2-band v2-band--platinum" aria-labelledby="v2-related-heading">
          <div className="v2-container">
            <p className="v2-eyebrow-pill">
              <span className="v2-dot" aria-hidden="true" />
              Related
            </p>
            <h2
              id="v2-related-heading"
              className="v2-h2"
              style={{ marginTop: "1.25rem" }}
            >
              Where to next
            </h2>
            <div
              className="v2-grid v2-grid--3"
              style={{ marginTop: "var(--v2-space-xl)" }}
            >
              {relatedLinks.map((link) => (
                <V2RelatedCard
                  key={link.href}
                  label={link.label}
                  href={link.href}
                  description={link.description}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
