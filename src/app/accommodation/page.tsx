import type { Metadata } from "next";

import { AdSlot, AffiliateRail, BookingBar } from "@/components/monetisation";
import { PhotoImage } from "@/components/ui/v3/PhotoImage";
import { ACCC_DISCLOSURE } from "@/data/site";
import { PHOTOS } from "@/data/photo-library";
import { fetchLiveBundle } from "@/lib/live-data";
import {
  Breadcrumbs,
  ConditionsStrip,
  Hero,
  PhotoFrame,
  SectionTitle,
  TextBlock,
} from "@/components/ui/v3";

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
    body: "The walkable end of town. Cafés, restaurants, the headland and Main Beach at the door. It is the most expensive pocket, and it books out early for school holidays.",
    bestFor: "People who don’t want to drive once they have arrived.",
  },
  {
    name: "Noosaville",
    body: "Across the river along Gympie Terrace: apartments, motels, holiday houses and the riverfront restaurants. Quieter than Hastings Street and the parking is easier.",
    bestFor: "Families and longer stays.",
  },
  {
    name: "Sunshine Beach",
    body: "South of the headland, with the surf club at one end, village shops in the middle and the southern entrance to the national park nearby. More residential.",
    bestFor: "Surfers and walkers.",
  },
  {
    name: "Tewantin & the North Shore",
    body: "On the river, ten minutes from Hastings Street by car or ferry. The ferry runs between Tewantin, Noosaville and Noosa Heads.",
    bestFor: "Houseboats and quiet blocks of land.",
  },
  {
    name: "Peregian & Marcus Beach",
    body: "South past Sunshine Beach. Quieter again, with a village-square feel and the start of the long Coolum stretch.",
    bestFor: "Slow stays. Check each operator’s rules if you are bringing a dog.",
  },
];

export default async function AccommodationPage() {
  const live = await fetchLiveBundle();
  const hero = PHOTOS.mainBeach;

  return (
    <div className="v3-root">
      <Hero
        variant="short"
        image={{ src: hero.url, alt: hero.caption }}
        priority
        kicker="Right town, right price, right block"
        title="Accommodation"
        lede="We don’t run a booking engine and we don’t hold inventory. Pick the part of town that suits the trip first; the bed is the easier decision."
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

      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <TextBlock width="narrow">
            <p className="v3-lede">
              A resort on Hastings Street and a farm stay in the hills are both
              Noosa, and they are different trips. The five places below are the
              ones worth deciding between before you look at a single room.
            </p>
          </TextBlock>
        </div>
      </section>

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
                  <p className="v3-numbered__body">
                    <strong>Best for:</strong> {area.bestFor}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="v3-strip v3-strip--even" style={{ marginTop: "3rem" }}>
            {[PHOTOS.hastings, PHOTOS.hastingsLights, PHOTOS.sunshineClub].map((photo) => (
              <div className="v3-strip__item" key={photo.url}>
                <PhotoImage
                  src={photo.url}
                  alt={photo.caption}
                  sizes="(min-width: 900px) 30vw, 92vw"
                  fallbackLabel={photo.caption}
                />
              </div>
            ))}
            <p className="v3-strip__note">
              Hastings Street by day and by night, and the surf club at Sunshine
              Beach. Photographs:{" "}
              <a
                href={PHOTOS.hastings.commonsPage}
                target="_blank"
                rel="noopener noreferrer"
                className="v3-link"
              >
                {PHOTOS.hastings.author}
              </a>{" "}
              ({PHOTOS.hastings.licence}),{" "}
              <a
                href={PHOTOS.hastingsLights.commonsPage}
                target="_blank"
                rel="noopener noreferrer"
                className="v3-link"
              >
                {PHOTOS.hastingsLights.author}
              </a>{" "}
              ({PHOTOS.hastingsLights.licence}) and{" "}
              <a
                href={PHOTOS.sunshineClub.commonsPage}
                target="_blank"
                rel="noopener noreferrer"
                className="v3-link"
              >
                {PHOTOS.sunshineClub.author}
              </a>{" "}
              ({PHOTOS.sunshineClub.licence}) / Wikimedia Commons.
            </p>
          </div>
        </div>
      </section>

      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <SectionTitle
            kicker="Partner picks"
            title="Where to stay"
            intro={<p>{ACCC_DISCLOSURE.body}</p>}
          />
          <div className="v3-stack-lg" style={{ marginTop: "2rem" }}>
            <BookingBar />
            <AffiliateRail category="stay" heading="A few places to start" />
          </div>
        </div>
      </section>

      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle kicker="Useful if you are checking in late" title="Today at Noosa" />
          <div style={{ marginTop: "1.75rem" }}>
            <ConditionsStrip bundle={live} />
          </div>
          <div className="v3-rail v3-rail--feature" style={{ marginTop: "3rem" }}>
            <TextBlock width="normal">
              <p>
                We hold no rooms, so we cannot tell you what is left or what it
                costs. What we can tell you is which village suits the trip, and
                what to ask before a deposit goes anywhere: how far the beach is on
                foot, whether parking is included, and what the cancellation terms
                actually say.
              </p>
            </TextBlock>
            <PhotoFrame photo={PHOTOS.peregian} ratio="photo" showCredit />
          </div>
        </div>
      </section>
    </div>
  );
}
