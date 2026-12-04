import type { Metadata } from "next";
import Link from "next/link";

import { PHOTOS } from "@/data/photo-library";
import {
  Breadcrumbs,
  Hero,
  LocalNote,
  PhotoFrame,
  SectionTitle,
  TextBlock,
} from "@/components/ui/v3";

export const metadata: Metadata = {
  title: "Hello, Noosa",
  description:
    "The short introduction to the shire: what it is, how it is laid out, when to come, and how to use this guide.",
  alternates: { canonical: "/hello-noosa" },
  openGraph: {
    title: "Hello, Noosa · My Noosa Heads",
    description: "What the shire is, and how it is laid out.",
    url: "/hello-noosa",
    type: "article",
  },
};

const LAYOUT = [
  {
    name: "The coast",
    body: "Noosa Heads is the headland itself: Hastings Street, Main Beach, the surf club and the national park gate. Sunshine Beach, Peregian and Marcus Beach run south along the same sand.",
  },
  {
    name: "The river",
    body: "Noosaville sits on the south bank with Gympie Terrace along the water; Tewantin is upstream, where the ramps and the houseboats are. The ferry ties the three together.",
  },
  {
    name: "The hills",
    body: "Pomona, Cooran, Kin Kin and Cooroy are half an hour inland. Cooler, quieter, and the place to go when the coast is under a southerly.",
  },
];

const SEASONS = [
  {
    name: "Summer",
    body: "Warm water, long days, school holidays and the busiest weeks of the year. Book early, and expect the car parks to fill by mid-morning.",
  },
  {
    name: "Autumn",
    body: "The water is still warm and the crowds thin out. The best month for a quiet week, in our view.",
  },
  {
    name: "Winter",
    body: "Clear mornings, light south-easterlies and the most reliable surf of the year. Whales pass the headland from June.",
  },
  {
    name: "Spring",
    body: "Warming up, with the whales heading south again and the hinterland green after the rain.",
  },
];

export default function HelloNoosaPage() {
  const hero = PHOTOS.sunset;

  return (
    <div className="v3-root">
      <Hero
        variant="short"
        image={{ src: hero.url, alt: hero.caption }}
        priority
        kicker="The short introduction"
        title="Hello, Noosa"
        lede="A bay, a headland, a river and a set of hills behind them. Once you know which of those you are looking at, the rest of the shire makes sense."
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

      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Hello, Noosa" }]} />

      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <TextBlock width="narrow">
            <p className="v3-lede">
              Noosa is not one town. It is a string of villages around a river
              mouth, with a national park on the point and farmland behind. People
              who arrive expecting a resort strip are usually surprised by how
              quickly they are walking through bush or standing on a quiet river
              bank.
            </p>
          </TextBlock>
        </div>
      </section>

      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle kicker="How it is laid out" title="Three parts of one shire" />
          <div className="v3-lead" style={{ marginTop: "2rem" }}>
            <ol className="v3-numbered">
              {LAYOUT.map((item, index) => (
                <li className="v3-numbered__item" key={item.name}>
                  <span className="v3-numbered__num" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="v3-numbered__title">{item.name}</h3>
                    <p className="v3-numbered__body">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <PhotoFrame photo={PHOTOS.riverTown} ratio="photo" showCredit />
          </div>
        </div>
      </section>

      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <SectionTitle kicker="When to come" title="The shape of the year" />
          <div className="v3-strip v3-strip--even" style={{ marginTop: "2rem" }}>
            {SEASONS.map((season) => (
              <article key={season.name} className="v3-story v3-story--side">
                <h3 className="v3-story__title">{season.name}</h3>
                <p className="v3-body-sm">{season.body}</p>
              </article>
            ))}
          </div>
          <TextBlock width="normal">
            <p style={{ marginTop: "2rem" }}>
              School-holiday dates are set by the Queensland Department of
              Education, and they are the single biggest driver of how busy the
              coast gets. Check them before you book rather than after. The shire
              events calendar is where you confirm anything you have read about.
            </p>
          </TextBlock>
        </div>
      </section>

      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle kicker="How to use this guide" title="Start with the water" />
          <div className="v3-rail v3-rail--feature" style={{ marginTop: "2rem" }}>
            <TextBlock width="normal">
              <p>
                Open the surf and weather page first. The wind decides whether the
                day belongs to the points, the open beach or the river, and
                everything else follows from that. From there, the national park
                page is the walk, the destinations page is the map, and the stay
                guide is the base.
              </p>
              <p>
                We keep the numbers and the rules separate from the writing. Where
                a figure could change — a tide, a closure, a fare — we link the
                authority that publishes it instead of copying it down and letting
                it go stale.
              </p>
              <p style={{ marginTop: "1.25rem" }}>
                <Link href="/surf-and-weather" className="v3-lead__more">
                  Today’s surf &amp; weather
                  <span aria-hidden="true">→</span>
                </Link>
              </p>
            </TextBlock>
            <div className="v3-rail__aside">
              <LocalNote by="From the editors">
                You can do the headland, the beach and a long lunch in one day.
                Most people try to fit in too much and remember the traffic.
              </LocalNote>
              <PhotoFrame photo={PHOTOS.hastingsLights} ratio="photo" showCredit />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
