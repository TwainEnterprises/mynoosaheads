import type { Metadata } from "next";
import Link from "next/link";

import { AFFILIATE_DISCLOSURE } from "@/data/monetisation";
import { PHOTOS } from "@/data/photo-library";
import { Breadcrumbs, Hero, LocalNote, PhotoFrame, SectionTitle, TextBlock } from "@/components/ui/v3";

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

const TRUST = [
  { label: "Bureau of Meteorology", href: "https://www.bom.gov.au/qld/forecasts/coastal.shtml" },
  { label: "Open-Meteo", href: "https://open-meteo.com/en/docs/marine-weather-api" },
  { label: "QPWS", href: "https://www.qld.gov.au/environment/parks" },
  { label: "Noosa Council", href: "https://www.noosa.qld.gov.au/Community/About-Noosa" },
];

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
        lede="A small publication about one place: Noosa Heads, the river towns behind it and the hills inland. We write it the way a local would tell you, and we check it the way a local would check it."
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

      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <TextBlock width="narrow">
            <p className="v3-lede">
              We cover Noosa Heads, Noosaville, Tewantin, Sunshine Beach, Peregian
              and the western villages — Pomona, Cooran, Kin Kin and Cooroy. Eight
              areas: surf and weather, the national park, accommodation, things to
              do, fishing, boats, travel and webcams.
            </p>
          </TextBlock>
        </div>
      </section>

      <section className="v3-section">
        <div className="v3-container">
          <div className="v3-rail v3-rail--feature">
            <div className="v3-stack-lg">
              <div>
                <SectionTitle kicker="How we work" title="Check it, then write it" />
                <TextBlock width="normal">
                  <p style={{ marginTop: "1.25rem" }}>
                    Every claim on this site points at a public source — usually a
                    government page (the Bureau of Meteorology, QPWS, Marine Safety
                    Queensland, QLD Traffic, Noosa Council), an industry body, or a
                    service like Beachsafe. Where the authority is the point, we
                    link rather than paraphrase.
                  </p>
                  <p>
                    The live figures refresh themselves from those feeds. Nobody
                    pushes them by hand and nobody edits the numbers. If a feed
                    fails, the row says unavailable instead of guessing.
                  </p>
                  <p>
                    The copy is checked against the current QPWS and council pages,
                    and corrected when something has moved. There is no newsletter,
                    no login, no pop-ups and no email capture.
                  </p>
                </TextBlock>
              </div>

              <div>
                <SectionTitle kicker="Who writes it" title="A small coastal desk" />
                <TextBlock width="normal">
                  <p style={{ marginTop: "1.25rem" }}>
                    My Noosa Heads is put together by a small Sunshine Coast
                    editorial team with day-to-day ties to the shire. Errors are
                    corrected in place. If you spot one,{" "}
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
                  <p style={{ marginTop: "1.25rem" }}>{AFFILIATE_DISCLOSURE}</p>
                  <p>
                    Where a page carries a monetised link, it is labelled before
                    you click, and the full statement sits in the footer of every
                    page. We list the operators we would use ourselves rather than
                    the ones that pay the most.
                  </p>
                </TextBlock>
              </div>
            </div>

            <aside className="v3-cat__aside">
              <PhotoFrame photo={PHOTOS.market} ratio="photo" showCredit />

              <div className="v3-panel">
                <p className="v3-panel__heading">At a glance</p>
                <ul className="v3-panel__list">
                  <li className="v3-panel__item">Noosa Shire, Queensland</li>
                  <li className="v3-panel__item">Written in Australian English</li>
                  <li className="v3-panel__item">Eight areas, one guide</li>
                  <li className="v3-panel__item">No newsletter, no login</li>
                </ul>
              </div>

              <div className="v3-panel">
                <p className="v3-panel__heading">Where we look</p>
                <ul className="v3-panel__list">
                  {TRUST.map((item) => (
                    <li className="v3-panel__item" key={item.href}>
                      <a
                        className="v3-link"
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="v3-panel">
                <p className="v3-panel__heading">Legal</p>
                <ul className="v3-panel__list">
                  <li className="v3-panel__item">
                    <Link href="/privacy" className="v3-link">
                      Privacy policy
                    </Link>
                  </li>
                  <li className="v3-panel__item">
                    <Link href="/terms" className="v3-link">
                      Terms of use
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>
          </div>

          <div style={{ marginTop: "clamp(2.5rem, 5vw, 4rem)" }}>
            <LocalNote by="From the editors">
              If we can’t stand a claim up, we leave it out. A shorter page is
              better than a confident wrong one.
            </LocalNote>
          </div>
        </div>
      </section>
    </div>
  );
}
