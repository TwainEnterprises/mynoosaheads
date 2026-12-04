/**
 * CategoryPage — MSN-3200 v3 template for the functional-area landing
 * pages.
 *
 * The v2/v1 layout is replaced by the v3 look: a short photographic hero
 * that owns the page's single <h1>, a reserved leaderboard band, an intro,
 * the editorial body with captioned photographs, a card rail of related
 * pages, an affiliate rail, and a closing source rail.
 *
 * BACKWARDS COMPATIBLE
 * --------------------
 * Every v1 prop still works and still means the same thing
 * (eyebrow / title / subtitle / flourish / slug / primarySources /
 * bodySections / disclosure / callout / relatedLinks). The new props are
 * optional and additive.
 *
 * Server-rendered.
 */

import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";

import { AdSlot, AffiliateRail } from "@/components/monetisation";
import { CATEGORY_PHOTOS, type WikimediaPhoto } from "@/data/photos";
import { CTAButton, Hero, SectionHeading } from "@/components/ui/v3";

export type CategoryPageProps = {
  eyebrow: string;
  title: ReactNode;
  subtitle: ReactNode;
  flourish?: ReactNode;
  /** Category slug — drives which photos render. Optional; if absent,
   * no photos are rendered (legacy mode). */
  slug?: string;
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
    variant?: "rainforest" | "ocean";
  };
  relatedLinks?: { label: string; href: string; description: string }[];

  /* ── v3 additions (all optional) ──────────────────────────────────── */
  /** Overrides the photo the slug would pick. */
  heroPhoto?: WikimediaPhoto;
  /** A one-paragraph standfirst rendered above the body. */
  intro?: string;
  /** Affiliate rail for this category. Renders nothing when the source
   * matches no partner. */
  affiliate?: { source: string; heading?: string };
};

function credit(photo: WikimediaPhoto) {
  return (
    <>
      {photo.caption} · Photo:{" "}
      <a href={photo.commonsPage} target="_blank" rel="noopener noreferrer">
        {photo.author} / Wikimedia Commons
      </a>{" "}
      · {photo.licence}
    </>
  );
}

export async function CategoryPage({
  eyebrow,
  title,
  subtitle,
  flourish,
  slug,
  primarySources,
  bodySections,
  disclosure,
  callout,
  relatedLinks,
  heroPhoto,
  intro,
  affiliate,
}: CategoryPageProps) {
  const photos = slug ? CATEGORY_PHOTOS[slug] : undefined;
  const hero = heroPhoto ?? photos?.hero;

  return (
    <div className="v3-root">
      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <Hero
        variant={hero ? "short" : "plain"}
        image={hero ? { src: hero.url, alt: hero.caption } : undefined}
        priority
        eyebrow={eyebrow}
        title={title}
        lede={subtitle}
        credit={hero ? credit(hero) : undefined}
      />

      {/* ── Reserved leaderboard ──────────────────────────────────────── */}
      <div className="v3-ad-band">
        <div className="v3-container">
          <AdSlot slot="section-leaderboard" />
        </div>
      </div>

      {/* ── Intro ─────────────────────────────────────────────────────── */}
      {intro || flourish ? (
        <section className="v3-section v3-section--tight v3-section--wash">
          <div className="v3-container">
            <div className="v3-stack">
              {intro ? <p className="v3-lede">{intro}</p> : null}
              {flourish ? <p className="v3-flourish">{flourish}</p> : null}
            </div>
          </div>
        </section>
      ) : null}

      {/* ── Body + sidebar ────────────────────────────────────────────── */}
      <section className="v3-section" aria-labelledby="cat-body-heading">
        <div className="v3-container">
          <h2 id="cat-body-heading" className="v3-sr">
            Editorial body
          </h2>

          <div className="v3-cat__layout">
            <div>
              {bodySections.map((section, index) => {
                const inline = photos?.inline?.[index % photos.inline.length];
                return (
                  <section
                    key={section.heading + index}
                    className="v3-cat__section"
                    aria-labelledby={"v3-cat-section-" + index}
                  >
                    <h3 id={"v3-cat-section-" + index} className="v3-display-sm">
                      {section.heading}
                    </h3>
                    <div className="v3-cat__prose" style={{ marginTop: "1rem" }}>
                      {section.paragraphs.map((paragraph, pIndex) => (
                        <p key={pIndex}>{paragraph}</p>
                      ))}
                    </div>
                    {section.bullets && section.bullets.length > 0 ? (
                      <ul className="v3-cat__bullets">
                        {section.bullets.map((bullet, bIndex) => (
                          <li key={bIndex} className="v3-cat__bullet">
                            <span className="v3-callout__tick" aria-hidden="true">
                              ✓
                            </span>
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {inline ? (
                      <figure className="v3-cat__figure">
                        <Image
                          src={inline.url}
                          alt={inline.caption}
                          width={1280}
                          height={800}
                          sizes="(min-width: 1024px) 60vw, 92vw"
                          className="v3-cat__figure-image"
                        />
                        <figcaption className="v3-cat__figcaption">{credit(inline)}</figcaption>
                      </figure>
                    ) : null}
                  </section>
                );
              })}

              {callout ? (
                <aside className="v3-panel" role="note" style={{ marginTop: "2rem" }}>
                  <p className="v3-panel__heading">{callout.title}</p>
                  <div className="v3-body-sm">{callout.body}</div>
                </aside>
              ) : null}

              {disclosure ? (
                <aside className="v3-panel" role="note" style={{ marginTop: "1.25rem" }}>
                  <p className="v3-panel__heading">Disclosure</p>
                  <div className="v3-body-sm">{disclosure}</div>
                </aside>
              ) : null}
            </div>

            <aside className="v3-cat__aside">
              <div className="v3-panel">
                <p className="v3-panel__heading">Primary sources</p>
                <ul className="v3-panel__list">
                  {primarySources.map((source) => (
                    <li key={source.href} className="v3-panel__item">
                      <a
                        href={source.href}
                        className="v3-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="v3-panel__note">
                  All sources are public. If a link breaks, please{" "}
                  <Link href="/contact" className="v3-link">
                    let us know
                  </Link>
                  .
                </p>
              </div>

              <div className="v3-panel">
                <p className="v3-panel__heading">Editorial</p>
                <p className="v3-body-sm">
                  Live tiles refresh every 30 minutes from BOM and Open-Meteo.
                  Editorial copy is reviewed monthly against current QPWS and
                  council sources.
                </p>
                <p style={{ marginTop: "1rem" }}>
                  <CTAButton href="/contact" variant="outline" size="sm">
                    Report an error
                  </CTAButton>
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ── Related card rail ─────────────────────────────────────────── */}
      {relatedLinks && relatedLinks.length > 0 ? (
        <section className="v3-section v3-section--wash" aria-labelledby="v3-cat-related">
          <div className="v3-container">
            <SectionHeading
              id="v3-cat-related"
              eyebrow="Keep reading"
              title="Related pages"
            />
            <div className="v3-rail v3-rail--3" style={{ marginTop: "2rem" }}>
              {relatedLinks.map((link) => (
                <article key={link.href} className="v3-card v3-card--flat">
                  <div className="v3-card__body">
                    <h3 className="v3-card__title">
                      <Link href={link.href} className="v3-card__link">
                        {link.label}
                      </Link>
                    </h3>
                    <p className="v3-card__blurb">{link.description}</p>
                    <p className="v3-card__cta" aria-hidden="true">
                      Read more<span>→</span>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* ── Affiliate rail ────────────────────────────────────────────── */}
      {affiliate ? (
        <section className="v3-section">
          <div className="v3-container">
            <AffiliateRail source={affiliate.source} heading={affiliate.heading} />
          </div>
        </section>
      ) : null}

      {/* ── Source rail ───────────────────────────────────────────────── */}
      <section className="v3-section v3-section--tight" aria-labelledby="v3-cat-sources">
        <div className="v3-container">
          <SectionHeading
            id="v3-cat-sources"
            eyebrow="Sources"
            title="Where this page comes from"
            lede="Every claim on this page traces to one of the public sources below. We link rather than paraphrase where the authority is the point."
          />
          <ul className="v3-panel__list" style={{ marginTop: "1.5rem" }}>
            {primarySources.map((source) => (
              <li key={"rail-" + source.href} className="v3-panel__item">
                <a
                  href={source.href}
                  className="v3-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

