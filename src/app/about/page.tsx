import type { Metadata } from "next";
import Link from "next/link";

import { PHOTOS } from "@/data/photo-library";
import { Breadcrumbs, Hero, LocalNote, PhotoGallery, SectionTitle, TextBlock } from "@/components/ui/v3";

export const metadata: Metadata = {
  title: "About",
  description:
    "Who writes My Noosa Heads, what we cover, how we check it, and what we will not do.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About · My Noosa Heads",
    description: "What we cover, who writes it, and how we check it.",
    url: "/about",
    type: "article",
  },
};

export default function AboutPage() {
  const hero = PHOTOS.parkSunset;

  return (
    <div className="v3-root">
      <Hero
        variant="short"
        image={{ src: hero.url, alt: hero.caption }}
        priority
        kicker="By the headland, by the bar"
        title="About this guide"
        lede="A small publication about Noosa Heads, the river towns behind it and the hills inland."
        credit={
          <>
            {hero.caption} Photo:{" "}
            <a href={hero.commonsPage} target="_blank" rel="noopener noreferrer">
              {hero.author} / Wikimedia Commons
            </a>{" "}
            · {hero.licence}
          </>
        }
      />

      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />

      <section className="v3-section">
        <div className="v3-container">
          <div className="v3-rail v3-rail--feature">
            <div className="v3-stack-lg">
              <TextBlock width="narrow">
                <p className="v3-lede">
                  We write it the way a local would tell you, and we check it
                  the way a local would check it.
                </p>
              </TextBlock>

              <div>
                <SectionTitle kicker="Who writes it" title="A small coastal desk" />
                <TextBlock width="normal">
                  <p style={{ marginTop: "1.25rem" }}>
                    A Sunshine Coast editorial team with day-to-day ties to the
                    shire.
                  </p>
                </TextBlock>
              </div>

              <div>
                <SectionTitle kicker="How to reach us" title="Errors are corrected in place" />
                <TextBlock width="normal">
                  <p style={{ marginTop: "1.25rem" }}>
                    If you spot one,{" "}
                    <Link href="/contact" className="v3-link">
                      tell us
                    </Link>{" "}
                    and we will fix it.
                  </p>
                </TextBlock>
              </div>

              <div>
                <SectionTitle kicker="How it is paid for" title="Advertising and affiliate links" />
                <TextBlock width="normal">
                  <p style={{ marginTop: "1.25rem" }}>
                    No signed affiliate agreement yet, so no link on this site
                    earns us a commission.{" "}
                    <Link href="/terms" className="v3-link">
                      The full statement
                    </Link>
                    .
                  </p>
                </TextBlock>
              </div>

              <div>
                <SectionTitle kicker="Photographs" title="Wikimedia Commons" />
                <TextBlock width="normal">
                  <p style={{ marginTop: "1.25rem" }}>
                    Every photograph is credited to its author, with the
                    licence named.
                  </p>
                </TextBlock>
              </div>
            </div>

            <aside className="v3-cat__aside">
              <PhotoGallery
                photos={[PHOTOS.market, PHOTOS.noosa2008, PHOTOS.cooroyTown]}
                columns={3}
                ratio="photo"
                showCredit
              />
            </aside>
          </div>

          <div style={{ marginTop: "clamp(2.5rem, 5vw, 4rem)" }}>
            <LocalNote by="From the editors">
              If we can’t stand a claim up, we leave it out.
            </LocalNote>
          </div>
        </div>
      </section>
    </div>
  );
}
