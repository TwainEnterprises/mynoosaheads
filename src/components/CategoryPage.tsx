import type { ReactNode } from "react";
import Link from "next/link";

import { AdSlot, AffiliateRail } from "@/components/monetisation";
import type { AffiliateCategory } from "@/data/monetisation";
import type { LibraryPhoto } from "@/data/photo-library";
import type { LiveBundle } from "@/lib/live-data";
import {
  Breadcrumbs,
  ConditionsStrip,
  Hero,
  PhotoFrame,
  SectionTitle,
  TextBlock,
} from "@/components/ui/v3";

export type CategorySection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  /** An optional photograph, placed beside the text. */
  photo?: LibraryPhoto;
};

export type CategoryPageProps = {
  /** Handwritten line above the title. */
  kicker: string;
  /** The page's one h1, set in capitals. */
  title: string;
  /** One sentence under the title. */
  lede: string;
  /** The hero photograph. Every page has one. */
  photo: LibraryPhoto;
  /** Breadcrumb label for this page. */
  crumb: string;
  standfirst?: string;
  sections: CategorySection[];
  note?: { title: string; body: ReactNode };
  sources: { label: string; href: string }[];
  related?: { label: string; href: string; description: string }[];
  /** Live conditions, where the page is about the water. */
  live?: LiveBundle;
  affiliate?: { category: AffiliateCategory; heading?: string };
};

function credit(photo: LibraryPhoto) {
  return (
    <>
      {photo.caption} Photo:{" "}
      <a href={photo.commonsPage} target="_blank" rel="noopener noreferrer">
        {photo.author} / Wikimedia Commons
      </a>{" "}
      · {photo.licence}
    </>
  );
}

/**
 * CategoryPage — the template for the eight area pages.
 *
 * A short photographic hero, a breadcrumb bar, a standfirst, then the body:
 * sections that alternate between a column of text and a photograph beside
 * it, so no two pages read as the same grid. Sources and related pages sit
 * in a plain column rather than a stack of boxes.
 *
 * Server-rendered.
 */
export function CategoryPage({
  kicker,
  title,
  lede,
  photo,
  crumb,
  standfirst,
  sections,
  note,
  sources,
  related,
  live,
  affiliate,
}: CategoryPageProps) {
  return (
    <div className="v3-root">
      <Hero
        variant="short"
        image={{ src: photo.url, alt: photo.caption }}
        priority
        kicker={kicker}
        title={title}
        lede={lede}
        credit={credit(photo)}
      />

      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: crumb }]} />

      {standfirst ? (
        <section className="v3-section v3-section--tight">
          <div className="v3-container">
            <TextBlock width="narrow">
              <p className="v3-lede">{standfirst}</p>
            </TextBlock>
          </div>
        </section>
      ) : null}

      <div className="v3-ad-band v3-ad-band--plain">
        <div className="v3-container">
          <AdSlot slot="section-leaderboard" />
        </div>
      </div>

      <section className="v3-section">
        <div className="v3-container">
          <div className="v3-cat__layout">
            <div>
              {sections.map((section, index) => (
                <section
                  key={section.heading + index}
                  className="v3-cat__section"
                  aria-labelledby={"v3-cat-section-" + index}
                >
                  <h2 id={"v3-cat-section-" + index} className="v3-caps">
                    {section.heading}
                  </h2>

                  <div
                    className={section.photo ? "v3-lead" : undefined}
                    style={{ marginTop: "1.25rem" }}
                  >
                    <div className="v3-cat__prose">
                      {section.paragraphs.map((paragraph, pIndex) => (
                        <p key={pIndex}>{paragraph}</p>
                      ))}
                      {section.bullets && section.bullets.length > 0 ? (
                        <ul className="v3-cat__bullets">
                          {section.bullets.map((bullet, bIndex) => (
                            <li key={bIndex} className="v3-cat__bullet">
                              <span aria-hidden="true" style={{ color: "var(--v3-brand-600)" }}>
                                —
                              </span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                    {section.photo ? (
                      <PhotoFrame photo={section.photo} ratio="photo" showCredit />
                    ) : null}
                  </div>
                </section>
              ))}

              {note ? (
                <aside className="v3-note" role="note" style={{ marginTop: "3rem" }}>
                  <p className="v3-note__title">{note.title}</p>
                  <div className="v3-note__body">{note.body}</div>
                </aside>
              ) : null}

              {live ? (
                <div style={{ marginTop: "3rem" }}>
                  <SectionTitle kicker="Right now" title="Today at Noosa" />
                  <div style={{ marginTop: "1.5rem" }}>
                    <ConditionsStrip bundle={live} />
                  </div>
                </div>
              ) : null}
            </div>

            <aside className="v3-cat__aside">
              <div className="v3-panel">
                <p className="v3-panel__heading">Where this comes from</p>
                <ul className="v3-panel__list">
                  {sources.map((source) => (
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
                  All of these are public. If one breaks, please{" "}
                  <Link href="/contact" className="v3-link">
                    tell us
                  </Link>
                  .
                </p>
              </div>

              {related && related.length > 0 ? (
                <div className="v3-panel">
                  <p className="v3-panel__heading">Next</p>
                  <ul className="v3-panel__list">
                    {related.map((item) => (
                      <li key={item.href} className="v3-panel__item">
                        <Link href={item.href} className="v3-link">
                          {item.label}
                        </Link>
                        <p className="v3-panel__note" style={{ marginTop: "0.25rem" }}>
                          {item.description}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="v3-panel">
                <p className="v3-panel__heading">Corrections</p>
                <p className="v3-panel__item">
                  We check the copy on these pages against the current QPWS and
                  council pages, and we fix what has moved. If something here is
                  wrong, tell us and we will correct it.
                </p>
                <p className="v3-panel__note">
                  <Link href="/contact" className="v3-link">
                    Report an error
                  </Link>
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {affiliate ? (
        <section className="v3-section v3-section--wash">
          <div className="v3-container">
            <AffiliateRail
              category={affiliate.category}
              heading={affiliate.heading ?? "A few places to start"}
            />
          </div>
        </section>
      ) : null}
    </div>
  );
}
