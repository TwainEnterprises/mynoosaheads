import Link from "next/link";

import { fetchLiveBundle } from "@/lib/live-data";
import { AdSlot, AffiliateRail } from "@/components/monetisation";
import { PHOTOS } from "@/data/photo-library";
import {
  CTAButton,
  ConditionsStrip,
  Hero,
  PhotoGallery,
  SectionTitle,
} from "@/components/ui/v3";

export const metadata = {
  title: "Noosa Heads — the bay, the point and the river",
  description:
    "What the surf, wind and tide are doing at Noosa Heads today, the walk around the point, the river towns, and where to stay.",
  alternates: { canonical: "/" },
};

const MORE = [
  { label: "Surf & weather", href: "/surf-and-weather", note: "Swell, wind, tide and UV, refreshed through the day." },
  { label: "Noosa National Park", href: "/noosa-national-park", note: "The coastal walk, and the alerts to check first." },
  { label: "Things to do", href: "/things-to-do", note: "Hastings Street, the river, the villages, the beaches." },
  { label: "Where to stay", href: "/stay", note: "Nine ways to sleep here, and what to ask." },
  { label: "Destinations", href: "/destinations", note: "Ten places, coast to hinterland." },
  { label: "What's on", href: "/whats-on", note: "Events, markets and school-holiday weeks." },
  { label: "Fishing", href: "/fishing-reports", note: "The rules, the tides and where to cast." },
  { label: "Boats & watercraft", href: "/boats-and-watercraft", note: "Ramps, hire and what the bar is doing." },
  { label: "Travel & transport", href: "/travel-and-transport", note: "The drive, the airport and the ferry." },
  { label: "Webcams", href: "/webcams", note: "Public cameras, linked to their operators." },
];

const WALK = [PHOTOS.laguna, PHOTOS.hellsGate, PHOTOS.graniteBay, PHOTOS.coastCliffs];

export default async function HomePage() {
  const live = await fetchLiveBundle();
  const hero = PHOTOS.sunset;

  return (
    <div className="v3-root">
      {/* ── Hero ──────────────────────────────────────────────────── */}
      <Hero
        image={{ src: hero.url, alt: hero.caption }}
        priority
        kicker="The last of the light on Main Beach"
        title="Noosa Heads"
        lede="A patrolled beach, a national park on the point, and a river town ten minutes behind it."
        actions={
          <>
            <CTAButton href="/plan" variant="on-dark-solid" size="lg" arrow>
              Plan your trip
            </CTAButton>
            <CTAButton href="/surf-and-weather" variant="on-dark" size="lg">
              Today’s surf &amp; weather
            </CTAButton>
          </>
        }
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

      {/* ── Today at Noosa ────────────────────────────────────────── */}
      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <SectionTitle kicker="Right now" title="Today at Noosa" />
          <div style={{ marginTop: "1.75rem" }}>
            <ConditionsStrip bundle={live} />
          </div>
        </div>
      </section>

      {/* ── One advertising position ──────────────────────────────── */}
      <div className="v3-ad-band v3-ad-band--plain">
        <div className="v3-container">
          <AdSlot slot="home-leaderboard" />
        </div>
      </div>

      {/* ── The walk around the point ─────────────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle kicker="On foot" title="The walk around the point" />
          <p className="v3-body" style={{ marginTop: "1.25rem" }}>
            Five kilometres of coast, and you can turn back whenever you like.
            The Park Road car park is full by nine in summer.
          </p>
          <div style={{ marginTop: "2rem" }}>
            <PhotoGallery photos={WALK} columns={4} ratio="photo" showCredit />
          </div>
          <p style={{ marginTop: "1.5rem" }}>
            <Link href="/noosa-national-park" className="v3-lead__more">
              Read the national park guide
              <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </section>

      {/* ── Partner picks ─────────────────────────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle kicker="Partner picks" title="Where to stay" />
          <div style={{ marginTop: "2rem" }}>
            <AffiliateRail category="stay" heading="A few places to start" />
          </div>
        </div>
      </section>

      {/* ── More from Noosa ───────────────────────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle kicker="Keep reading" title="More from Noosa" />
          <ul className="v3-index" style={{ marginTop: "2rem" }}>
            {MORE.map((item) => (
              <li className="v3-index__item" key={item.href}>
                <Link href={item.href} className="v3-index__link">
                  {item.label}
                </Link>
                <p className="v3-index__note">{item.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
