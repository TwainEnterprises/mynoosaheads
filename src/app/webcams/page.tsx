import type { Metadata } from "next";
import Link from "next/link";

import { AdSlot } from "@/components/monetisation";
import { PHOTOS } from "@/data/photo-library";
import { Breadcrumbs, Hero, PhotoGallery, SectionTitle } from "@/components/ui/v3";

export const metadata: Metadata = {
  title: "Webcams",
  description:
    "Public coastal cameras around Noosa — council, surf life saving and river feeds — linked to the operators who run them.",
  alternates: { canonical: "/webcams" },
  openGraph: {
    title: "Webcams · My Noosa Heads",
    description: "Public feeds, with attribution.",
    url: "/webcams",
    type: "article",
  },
};

const CAMS = [
  {
    name: "Noosa Main Beach",
    operator: "Sunshine Coast Council",
    description: "Look north-west for the surf club and the flags.",
    href: "https://www.sunshinecoast.qld.gov.au/Environment/Rivers-and-coast",
  },
  {
    name: "Coolum Beach",
    operator: "Sunshine Coast Council",
    description: "Twenty-five minutes south, for a longer look at the swell.",
    href: "https://www.sunshinecoast.qld.gov.au/Environment/Rivers-and-coast",
  },
  {
    name: "Mooloolaba Beach",
    operator: "Sunshine Coast Council",
    description: "Forty minutes north, in the same marine district.",
    href: "https://www.sunshinecoast.qld.gov.au/Environment/Rivers-and-coast",
  },
  {
    name: "Patrol flags",
    operator: "Surf Life Saving Queensland",
    description: "Which flags are up on the patrolled beaches.",
    href: "https://www.lifesaving.com.au/",
  },
  {
    name: "Beach pages",
    operator: "Beachsafe",
    description: "Hazards, facilities and patrol status for every patrolled beach.",
    href: "https://beachsafe.org.au/",
  },
  {
    name: "Rainfall and river heights",
    operator: "Bureau of Meteorology",
    description: "Whether the Noosa River is up after a heavy shower.",
    href: "https://www.bom.gov.au/qld/flood/",
  },
];

export default function WebcamsPage() {
  const hero = PHOTOS.sunshine;

  return (
    <div className="v3-root">
      <Hero
        variant="short"
        image={{ src: hero.url, alt: hero.caption }}
        priority
        kicker="Check the cam before you check the car keys"
        title="Webcams"
        lede="A short list of public coastal cameras, linked to the people who run them."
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

      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Webcams" }]} />

      <div className="v3-ad-band v3-ad-band--plain">
        <div className="v3-container">
          <AdSlot slot="section-leaderboard" />
        </div>
      </div>

      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle kicker="Six public feeds" title="Where to look" />
          <ol className="v3-numbered" style={{ marginTop: "2rem" }}>
            {CAMS.map((cam, index) => (
              <li className="v3-numbered__item" key={cam.name}>
                <span className="v3-numbered__num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="v3-numbered__title">{cam.name}</h3>
                  <p className="v3-caption" style={{ marginTop: "0.35rem" }}>
                    {cam.operator}
                  </p>
                  <p className="v3-numbered__body">{cam.description}</p>
                  <p style={{ marginTop: "0.75rem" }}>
                    <a
                      className="v3-lead__more"
                      href={cam.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open {cam.operator}
                      <span aria-hidden="true">→</span>
                    </a>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <SectionTitle kicker="What the cameras see" title="The coast, south to north" />
          <div style={{ marginTop: "1.75rem" }}>
            <PhotoGallery
              photos={[PHOTOS.noosaBeachWide, PHOTOS.sunshine, PHOTOS.peregian]}
              columns={3}
              ratio="photo"
              showCredit
            />
          </div>

          <aside className="v3-note" style={{ marginTop: "2.5rem" }}>
            <p className="v3-note__title">Attribution</p>
            <div className="v3-note__body">
              <p>
                Run a public coastal camera that should be on this page?{" "}
                <Link href="/contact" className="v3-link">
                  Tell us
                </Link>
                .
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
