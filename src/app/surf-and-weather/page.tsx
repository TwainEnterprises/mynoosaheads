import type { Metadata } from "next";

import { AdSlot } from "@/components/monetisation";
import { fetchLiveBundle } from "@/lib/live-data";
import { PHOTOS } from "@/data/photo-library";
import {
  Breadcrumbs,
  ConditionsStrip,
  Hero,
  PhotoFrame,
  PhotoGallery,
  SectionTitle,
  TextBlock,
} from "@/components/ui/v3";

export const metadata: Metadata = {
  title: "Surf & weather",
  description:
    "Swell, wind, tide and UV for Noosa Heads from the Bureau of Meteorology's Capricornia–Hervey Bay district and Open-Meteo, plus what the points need and how to read the bar.",
  alternates: { canonical: "/surf-and-weather" },
  openGraph: {
    title: "Surf & weather · My Noosa Heads",
    description: "What the coast is doing right now.",
    url: "/surf-and-weather",
    type: "article",
  },
};

const POINTS = [
  {
    name: "First Bay",
    body: "South-east swell around 1.4 metres, period nine to twelve seconds.",
  },
  {
    name: "National Park — Lifeguard Beach",
    body: "Also south-east. Check the flags before you paddle out.",
  },
  {
    name: "Granite Bay",
    body: "Walk-in only, via the coastal track. Carry your board.",
  },
  {
    name: "Main Beach",
    body: "Patrolled, and the right call on a building south-easter.",
  },
];

export default async function SurfAndWeatherPage() {
  const live = await fetchLiveBundle();
  const hero = PHOTOS.surfers;

  return (
    <div className="v3-root">
      <Hero
        variant="short"
        image={{ src: hero.url, alt: hero.caption }}
        priority
        kicker="When the wind turns south-east under 15, the points light up"
        title="Surf & weather"
        lede="The most recent observation, not a forecast, from public feeds."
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

      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Surf & weather" }]}
      />

      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle kicker="Right now" title="Today at Noosa" />
          <div style={{ marginTop: "1.75rem" }}>
            <ConditionsStrip bundle={live} includeSunMoon />
          </div>
        </div>
      </section>

      <div className="v3-ad-band v3-ad-band--plain">
        <div className="v3-container">
          <AdSlot slot="section-leaderboard" />
        </div>
      </div>

      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle kicker="The points" title="What the breaks need" />
          <div className="v3-lead" style={{ marginTop: "2rem" }}>
            <ol className="v3-numbered">
              {POINTS.map((point, index) => (
                <li className="v3-numbered__item" key={point.name}>
                  <span className="v3-numbered__num" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="v3-numbered__title">{point.name}</h3>
                    <p className="v3-numbered__body">{point.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <PhotoGallery
              photos={[PHOTOS.mainBeach, PHOTOS.longboards, PHOTOS.graniteBay]}
              columns={3}
              ratio="photo"
              showCredit
            />
          </div>
        </div>
      </section>

      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <SectionTitle kicker="The south-easterly" title="Wind, tide and the bar" />
          <div className="v3-rail v3-rail--feature" style={{ marginTop: "2rem" }}>
            <TextBlock width="normal">
              <p>
                Ten to twenty kilometres an hour from the south-east lines the
                swell up against the points.
              </p>
              <p>
                The bar is friendliest on slack water and the outgoing tide.
                Read the{" "}
                <a
                  className="v3-link"
                  href="https://www.msq.qld.gov.au/Safety/Bar-crossings-and-coastal-conditions"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  MSQ bulletin
                </a>{" "}
                before you cross.
              </p>
            </TextBlock>
            <div className="v3-rail__aside">
              <aside className="v3-note">
                <p className="v3-note__title">UV</p>
                <div className="v3-note__body">
                  <p>
                    Extreme on clear summer days. SunSmart: protect from three
                    or more.
                  </p>
                </div>
              </aside>
              <PhotoFrame photo={PHOTOS.sunset} ratio="photo" showCredit />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
