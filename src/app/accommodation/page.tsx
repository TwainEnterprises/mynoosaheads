import type { Metadata } from "next";

import { AdSlot, AffiliateRail, BookingBar } from "@/components/monetisation";
import { PHOTOS } from "@/data/photo-library";
import { Breadcrumbs, Hero, PhotoGallery, SectionTitle } from "@/components/ui/v3";

export const metadata: Metadata = {
  title: "Accommodation",
  description:
    "Where to stay in Noosa: five places to base yourself, what each one suits, and the booking partners we send people to.",
  alternates: { canonical: "/accommodation" },
  openGraph: {
    title: "Accommodation · My Noosa Heads",
    description: "Which part of Noosa fits the trip.",
    url: "/accommodation",
    type: "article",
  },
};

const AREAS = [
  {
    name: "Hastings Street & Noosa Heads",
    body: "The walkable end of town, and the most expensive pocket.",
  },
  {
    name: "Noosaville",
    body: "Gympie Terrace apartments, quieter, with easier parking.",
  },
  {
    name: "Sunshine Beach",
    body: "Surf club, village shops and the park’s southern entrance.",
  },
  {
    name: "Tewantin & the North Shore",
    body: "On the river, ten minutes from Hastings Street by ferry.",
  },
  {
    name: "Peregian & Marcus Beach",
    body: "Quieter again, with a village square and a long beach.",
  },
];

export default function AccommodationPage() {
  const hero = PHOTOS.mainBeach;

  return (
    <div className="v3-root">
      <Hero
        variant="short"
        image={{ src: hero.url, alt: hero.caption }}
        priority
        kicker="Right town, right price, right block"
        title="Accommodation"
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

      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Accommodation" }]} />

      <div className="v3-ad-band v3-ad-band--plain">
        <div className="v3-container">
          <AdSlot slot="section-leaderboard" />
        </div>
      </div>

      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle kicker="Five bases" title="Which part of Noosa fits the trip" />
          <ol className="v3-numbered" style={{ marginTop: "2rem" }}>
            {AREAS.map((area, index) => (
              <li className="v3-numbered__item" key={area.name}>
                <span className="v3-numbered__num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="v3-numbered__title">{area.name}</h3>
                  <p className="v3-numbered__body">{area.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div style={{ marginTop: "3rem" }}>
            <PhotoGallery
              photos={[PHOTOS.hastings, PHOTOS.hastingsLights, PHOTOS.sunshineClub]}
              columns={3}
              ratio="photo"
              showCredit
            />
          </div>
        </div>
      </section>

      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <SectionTitle kicker="Partner picks" title="Where to stay" />
          <div className="v3-stack-lg" style={{ marginTop: "2rem" }}>
            <BookingBar />
            <AffiliateRail category="stay" heading="Places to start" />
          </div>
        </div>
      </section>
    </div>
  );
}
