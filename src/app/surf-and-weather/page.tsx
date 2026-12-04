import type { Metadata } from "next";
import Link from "next/link";

import { AdSlot } from "@/components/monetisation";
import { fetchLiveBundle } from "@/lib/live-data";
import { PHOTOS } from "@/data/photo-library";
import {
  Breadcrumbs,
  ConditionsStrip,
  Hero,
  PhotoFrame,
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
    body: "Wants a south-east swell of around 1.4 metres at the headland with a period of nine to twelve seconds. The first place to look when the wind is still light.",
  },
  {
    name: "National Park — Lifeguard Beach",
    body: "Also a south-east swell. Stay inside the swimming enclosure boundary the park sets, and check the flags before you paddle out.",
  },
  {
    name: "Granite Bay",
    body: "Walk-in only, via the coastal track. Read the park alerts before you set off, and carry your board the whole way.",
  },
  {
    name: "Main Beach",
    body: "Patrolled, and the right call on a building south-easter. Beginners and longboarders work the open sand here and at the south end of Sunshine Beach.",
  },
];

const SOURCES = [
  {
    label: "BOM — Capricornia–Hervey Bay coastal forecast",
    href: "https://www.bom.gov.au/qld/forecasts/coastal.shtml",
  },
  {
    label: "BOM — Tewantin tide",
    href: "https://www.bom.gov.au/australia/tides/#!/qld-tewantin",
  },
  {
    label: "Open-Meteo Marine Weather API",
    href: "https://open-meteo.com/en/docs/marine-weather-api",
  },
  {
    label: "Cancer Council SunSmart",
    href: "https://www.sunsmart.com.au/",
  },
  {
    label: "Marine Safety Queensland — bar crossings",
    href: "https://www.msq.qld.gov.au/Safety/Bar-crossings-and-coastal-conditions",
  },
];

const RELATED = [
  {
    label: "Noosa National Park",
    href: "/noosa-national-park",
    note: "The walk around the point, and the alerts to check first.",
  },
  {
    label: "Boats & watercraft",
    href: "/boats-and-watercraft",
    note: "The bar, the ramps and hire.",
  },
  {
    label: "Fishing reports",
    href: "/fishing-reports",
    note: "Tides and the Queensland rules.",
  },
  {
    label: "Webcams",
    href: "/webcams",
    note: "Public cameras, if you would rather look than read.",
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
        lede="The marine forecast for the Capricornia–Hervey Bay district covers Noosa Heads, Sunshine Beach and the river bar. The table below is the most recent observation, not a forecast of what is coming."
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

      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <TextBlock width="narrow">
            <p className="v3-lede">
              Every figure on this page comes from a public feed. If one of them
              stops answering, the row says so rather than guessing — and the
              Bureau of Meteorology link in the sources is the one to trust for
              anything that matters.
            </p>
          </TextBlock>
        </div>
      </section>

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
            <PhotoFrame photo={PHOTOS.mainBeach} ratio="photo" showCredit />
          </div>
        </div>
      </section>

      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <SectionTitle kicker="The south-easterly" title="Wind, tide and the bar" />
          <div className="v3-rail v3-rail--feature" style={{ marginTop: "2rem" }}>
            <TextBlock width="normal">
              <p>
                A typical winter morning runs ten to twenty kilometres an hour
                from the south-east, which holds the surface together and lines
                the swell up against the points. The wind tends to clock round to
                the north-east by mid-afternoon, and that is when the south coast
                beaches come into their own. A westerly is rare and usually means a
                front; expect gusts and a bumpy surface.
              </p>
              <p>
                The bar is shallow and it shifts. The general rule is that it is
                friendliest on slack water and on the outgoing tide with a light
                south-east wind. Crossing on an incoming tide with a southerly
                running is the combination Marine Safety Queensland warns about
                most directly. If you are not sure, don’t go out — VMR Noosa on
                channel 16 will give you a local reading.
              </p>
              <p>
                The tide row above uses Open-Meteo’s sea-level figure as a guide.
                For a planned crossing, defer to the BOM harmonic for Tewantin.
              </p>
            </TextBlock>
            <div className="v3-rail__aside">
              <aside className="v3-note">
                <p className="v3-note__title">UV</p>
                <div className="v3-note__body">
                  <p>
                    The UV index on the Sunshine Coast reaches extreme on clear
                    summer days and rarely drops below moderate, even in winter.
                    SunSmart recommends protection from any UV of three or more —
                    in practice a shirt, a hat, sunscreen and shade between ten
                    and three, all year.
                  </p>
                </div>
              </aside>
              <PhotoFrame photo={PHOTOS.sunset} ratio="photo" showCredit />
            </div>
          </div>
        </div>
      </section>

      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle kicker="Where the numbers come from" title="The authorities" />
          <ul className="v3-index" style={{ marginTop: "2rem" }}>
            {SOURCES.map((source) => (
              <li className="v3-index__item" key={source.href}>
                <a
                  className="v3-index__link"
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {source.label}
                </a>
                <p className="v3-index__note">Opens in a new tab.</p>
              </li>
            ))}
          </ul>

          <div style={{ marginTop: "3.5rem" }}>
            <SectionTitle kicker="Keep reading" title="Where to next" />
            <ul className="v3-index" style={{ marginTop: "1.75rem" }}>
              {RELATED.map((item) => (
                <li className="v3-index__item" key={item.href}>
                  <Link href={item.href} className="v3-index__link">
                    {item.label}
                  </Link>
                  <p className="v3-index__note">{item.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
