import type { Metadata } from "next";
import Link from "next/link";

import { AdSlot } from "@/components/monetisation";
import { PhotoImage } from "@/components/ui/v3/PhotoImage";
import { PHOTOS } from "@/data/photo-library";
import { Breadcrumbs, Hero, SectionTitle, TextBlock } from "@/components/ui/v3";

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
    description:
      "The main Noosa Heads camera. Look north-west for the surf club and the flags. Worth a look before the walk down Hastings Street.",
    href: "https://www.sunshinecoast.qld.gov.au/Environment/Rivers-and-coast",
  },
  {
    name: "Coolum Beach",
    operator: "Sunshine Coast Council",
    description:
      "About twenty-five minutes south. Useful when the south-east is running and you want a longer look at the swell.",
    href: "https://www.sunshinecoast.qld.gov.au/Environment/Rivers-and-coast",
  },
  {
    name: "Mooloolaba Beach",
    operator: "Sunshine Coast Council",
    description:
      "Forty minutes north, and a different angle on the same marine district. Handy if you are choosing between the two ends of the coast.",
    href: "https://www.sunshinecoast.qld.gov.au/Environment/Rivers-and-coast",
  },
  {
    name: "Patrol flags",
    operator: "Surf Life Saving Queensland",
    description:
      "SLSQ publishes patrol flags and stills for the patrolled beaches. Use it to confirm which flags are up before you set up on the sand.",
    href: "https://www.lifesaving.com.au/",
  },
  {
    name: "Beach pages",
    operator: "Beachsafe",
    description:
      "Beachsafe lists every patrolled beach in Australia with hazards, facilities and the current patrol status. Main Beach and Sunshine Beach are both covered.",
    href: "https://beachsafe.org.au/",
  },
  {
    name: "Rainfall and river heights",
    operator: "Bureau of Meteorology",
    description:
      "The quickest way to see whether the Noosa River is up after a heavy shower. Worth checking before any river crossing.",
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
        lede="A short list of public coastal cameras around Noosa. Where an operator allows an embed with attribution we use it; where they want you on their own page, we link there."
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

      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <TextBlock width="narrow">
            <p className="v3-lede">
              We don’t scrape or re-host anyone’s feed. Each link below opens the
              operator’s own page, so what you see is what they are publishing
              right now rather than a still we cached last week.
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
          <div className="v3-strip v3-strip--even" style={{ marginTop: "1.75rem" }}>
            {[PHOTOS.mainBeach, PHOTOS.sunshine, PHOTOS.peregian].map((photo) => (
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
              Main Beach, Sunshine Beach and Peregian. Photographs:{" "}
              <a
                href={PHOTOS.mainBeach.commonsPage}
                target="_blank"
                rel="noopener noreferrer"
                className="v3-link"
              >
                {PHOTOS.mainBeach.author}
              </a>{" "}
              ({PHOTOS.mainBeach.licence}),{" "}
              <a
                href={PHOTOS.sunshine.commonsPage}
                target="_blank"
                rel="noopener noreferrer"
                className="v3-link"
              >
                {PHOTOS.sunshine.author}
              </a>{" "}
              ({PHOTOS.sunshine.licence}) and{" "}
              <a
                href={PHOTOS.peregian.commonsPage}
                target="_blank"
                rel="noopener noreferrer"
                className="v3-link"
              >
                {PHOTOS.peregian.author}
              </a>{" "}
              ({PHOTOS.peregian.licence}) / Wikimedia Commons.
            </p>
          </div>

          <aside className="v3-note" style={{ marginTop: "2.5rem" }}>
            <p className="v3-note__title">Attribution</p>
            <div className="v3-note__body">
              <p>
                Every feed listed here is operated by Sunshine Coast Council, Surf
                Life Saving Queensland, Beachsafe or the Bureau of Meteorology. If
                you run a public coastal camera that should be on this page,{" "}
                <Link href="/contact" className="v3-link">
                  tell us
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
