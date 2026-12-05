import type { Metadata } from "next";
import Link from "next/link";

import { PHOTOS } from "@/data/photo-library";
import {
  Breadcrumbs,
  Hero,
  LocalNote,
  PhotoFrame,
  PhotoGallery,
  SectionTitle,
  TextBlock,
} from "@/components/ui/v3";

export const metadata: Metadata = {
  title: "Hello, Noosa",
  description:
    "The short introduction to the shire: what it is, how it is laid out, and when to come.",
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
    body: "Hastings Street, Main Beach, the surf club and the park gate.",
  },
  {
    name: "The river",
    body: "Noosaville on the south bank, Tewantin upstream, the ferry between.",
  },
  {
    name: "The hills",
    body: "Pomona, Cooran, Kin Kin and Cooroy, half an hour inland.",
  },
];

const SEASONS = [
  { name: "Summer", body: "Warm water, long days, the busiest weeks of the year." },
  { name: "Autumn", body: "Still warm, and the crowds thin out." },
  { name: "Winter", body: "Clear mornings, the best surf, and whales from June." },
  { name: "Spring", body: "Warming up, the whales heading south again." },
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
        lede="A bay, a headland, a river and a set of hills behind them."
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
            <PhotoGallery
              photos={[PHOTOS.mainBeach, PHOTOS.riverTown, PHOTOS.cooroyTown]}
              columns={3}
              ratio="photo"
              showCredit
            />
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
              Education, and they decide how busy the coast gets. Check them
              before you book.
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
                Open the surf and weather page first. The wind decides whether
                the day belongs to the points, the beach or the river.
              </p>
              <p>
                Where a figure could change — a tide, a closure, a fare — we
                link the authority that publishes it.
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
              </LocalNote>
              <PhotoFrame photo={PHOTOS.hastingsLights} ratio="photo" showCredit />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
