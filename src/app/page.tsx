import Link from "next/link";

import { fetchLiveBundle } from "@/lib/live-data";
import { AdSlot, AffiliateRail } from "@/components/monetisation";
import { PhotoImage } from "@/components/ui/v3/PhotoImage";
import { PHOTOS } from "@/data/photo-library";
import {
  CTAButton,
  ConditionsStrip,
  Hero,
  LocalNote,
  PhotoFrame,
  SectionTitle,
  TextBlock,
} from "@/components/ui/v3";

export const metadata = {
  title: "Noosa Heads — the bay, the point and the river",
  description:
    "What the surf, wind and tide are doing at Noosa Heads today, the walk around the point, the river towns, and where to stay.",
  alternates: { canonical: "/" },
};

const MORE = [
  {
    label: "Surf & weather",
    href: "/surf-and-weather",
    note: "Swell, wind, tide and UV for the headland, refreshed through the day.",
  },
  {
    label: "Noosa National Park",
    href: "/noosa-national-park",
    note: "The coastal walk, the inland tracks, and the alerts worth checking first.",
  },
  {
    label: "Things to do",
    href: "/things-to-do",
    note: "Hastings Street, the river, the villages and the beaches.",
  },
  {
    label: "Where to stay",
    href: "/stay",
    note: "Nine ways to sleep here, and the questions to ask before you pay.",
  },
  {
    label: "Destinations",
    href: "/destinations",
    note: "Ten places in one shire, coast to hinterland.",
  },
  {
    label: "What's on",
    href: "/whats-on",
    note: "Events, markets and school-holiday weeks, and who holds the real dates.",
  },
  {
    label: "Fishing",
    href: "/fishing-reports",
    note: "The rules, the tides and the places worth a cast.",
  },
  {
    label: "Boats & watercraft",
    href: "/boats-and-watercraft",
    note: "Ramps, hire and what the bar is doing.",
  },
  {
    label: "Travel & transport",
    href: "/travel-and-transport",
    note: "The drive, the airport, the ferry and the local buses.",
  },
  {
    label: "Webcams",
    href: "/webcams",
    note: "Public coastal cameras, linked to the people who run them.",
  },
];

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
        lede="A patrolled beach, a national park on the point, and a river town ten minutes behind it. Here is what the water is doing today, and where to start."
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

      {/* ── Standfirst ────────────────────────────────────────────── */}
      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <TextBlock width="normal">
            <p className="v3-lede">
              Noosa Heads is small enough to learn in a weekend. The beach runs
              from the surf club at the bottom of Hastings Street up to the
              national park gate at the top, the headland track starts where the
              road ends, and the river is a ten-minute drive — or a ferry ride —
              behind you. We keep the tide table on the bench and the wind in
              mind, so this page opens with what the water is doing right now and
              then points you at the walks, the villages and the places to sleep.
            </p>
          </TextBlock>
        </div>
      </section>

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

      {/* ── Lead story ────────────────────────────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle kicker="On foot" title="The walk around the point" />
          <div className="v3-lead" style={{ marginTop: "2rem" }}>
            <PhotoFrame photo={PHOTOS.laguna} ratio="wide" showCredit />
            <div className="v3-lead__body">
              <h3 className="v3-lead__title">
                <Link href="/noosa-national-park" className="v3-lead__link">
                  Five kilometres of coast, and you can turn back whenever you like
                </Link>
              </h3>
              <p className="v3-body">
                The track from the surf club to Alexandria Bay runs about 5.3
                kilometres one way, past Hell’s Gate and the granite headlands,
                and it is the reason most people come back. Start early: the car
                park at the end of Park Road is full by nine in summer, and there
                are toilets at the surf club end only.
              </p>
              <p>
                <Link href="/noosa-national-park" className="v3-lead__more">
                  Read the national park guide
                  <span aria-hidden="true">→</span>
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Two smaller stories, two different shapes ─────────────── */}
      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <div className="v3-rail v3-rail--feature">
            <article className="v3-story">
              <PhotoFrame photo={PHOTOS.hastings} ratio="photo" showCredit />
              <h3 className="v3-story__title">
                <Link href="/things-to-do" className="v3-story__link">
                  Hastings Street, end to end
                </Link>
              </h3>
              <p className="v3-body-sm">
                It runs from the surf club to the park gate — four hundred metres
                of cafés, restaurants and shops, and the only street in town where
                you can walk to the beach in thongs. Go once slowly and you will
                end up back for dinner.
              </p>
              <p className="v3-story__more" aria-hidden="true">
                <Link href="/things-to-do" className="v3-story__link">
                  Things to do
                </Link>
              </p>
            </article>

            <div className="v3-rail__aside">
              <article className="v3-story v3-story--side">
                <h3 className="v3-story__title">
                  <Link href="/destinations" className="v3-story__link">
                    The river, for when the surf is blown out
                  </Link>
                </h3>
                <p className="v3-body-sm">
                  Gympie Terrace at Noosaville, the ferry across from Tewantin,
                  and a flat cycle path along the water. When the south-easterly
                  is up, the river is where the day goes.
                </p>
                <p className="v3-story__more" aria-hidden="true">
                  <Link href="/destinations" className="v3-story__link">
                    The river towns
                  </Link>
                </p>
              </article>

              <article className="v3-story v3-story--side">
                <h3 className="v3-story__title">
                  <Link href="/fishing-reports" className="v3-story__link">
                    A light spin at first light
                  </Link>
                </h3>
                <p className="v3-body-sm">
                  Flathead and bream on the sand flats, whiting on the grass beds,
                  tailor in the gutters on a run-out tide. The rules are the part
                  worth reading before you cast.
                </p>
                <p className="v3-story__more" aria-hidden="true">
                  <Link href="/fishing-reports" className="v3-story__link">
                    Fishing reports
                  </Link>
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* ── Partner picks ─────────────────────────────────────────── */}
      <section className="v3-section">
        <div className="v3-container">
          <SectionTitle
            kicker="Partner picks"
            title="Where to stay"
            intro={
              <p>
                We hold no beds and quote no prices. These are the listings we
                send people to; each one opens someone else’s page, where you can
                see the real rate and what is actually left.
              </p>
            }
          />
          <div style={{ marginTop: "2rem" }}>
            <AffiliateRail category="stay" heading="A few places to start" />
          </div>
        </div>
      </section>

      {/* ── Out on the water, and up into the hills ───────────────── */}
      <section className="v3-section v3-section--wash">
        <div className="v3-container">
          <SectionTitle kicker="Off the beach" title="Out on the water" />
          <div className="v3-lead" style={{ marginTop: "2rem" }}>
            <div className="v3-lead__body">
              <h3 className="v3-lead__title">
                <Link href="/boats-and-watercraft" className="v3-lead__link">
                  The river is the calmer half of Noosa
                </Link>
              </h3>
              <p className="v3-body">
                Houseboats leave from Tewantin, kayaks and paddleboards hire out
                of Noosaville, and the bar is a forecast-driven decision rather
                than a routine one. If you have never crossed it, go with someone
                who has.
              </p>
              <p>
                <Link href="/boats-and-watercraft" className="v3-lead__more">
                  Boats, ramps and the bar
                  <span aria-hidden="true">→</span>
                </Link>
              </p>
            </div>
            <PhotoFrame photo={PHOTOS.riverBoats} ratio="photo" showCredit />
          </div>

          <div style={{ marginTop: "clamp(2.5rem, 5vw, 4rem)" }}>
            <SectionTitle kicker="Half an hour inland" title="The hinterland run" />
            <div className="v3-strip" style={{ marginTop: "1.75rem" }}>
              {[PHOTOS.tinbeerwah, PHOTOS.cooroy, PHOTOS.tewantinMain].map((photo) => (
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
                Mount Tinbeerwah, the Cooroy Hotel and the main street at Tewantin.
                Photographs:{" "}
                <a
                  href={PHOTOS.tinbeerwah.commonsPage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v3-link"
                >
                  {PHOTOS.tinbeerwah.author}
                </a>{" "}
                ({PHOTOS.tinbeerwah.licence}),{" "}
                <a
                  href={PHOTOS.cooroy.commonsPage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v3-link"
                >
                  {PHOTOS.cooroy.author}
                </a>{" "}
                ({PHOTOS.cooroy.licence}) and{" "}
                <a
                  href={PHOTOS.tewantinMain.commonsPage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v3-link"
                >
                  {PHOTOS.tewantinMain.author}
                </a>{" "}
                ({PHOTOS.tewantinMain.licence}) / Wikimedia Commons.
              </p>
            </div>
            <TextBlock width="normal">
              <p style={{ marginTop: "1.5rem" }}>
                When the coast is under a southerly, the hills behind it are
                cooler and quieter. Pomona, Cooran and Kin Kin each have a pub, a
                café or two and a main street you can cross without looking. The
                climb up Mount Cooroora is the one to ask about before you drive.
              </p>
            </TextBlock>
            <p style={{ marginTop: "1.25rem" }}>
              <Link href="/destinations" className="v3-lead__more">
                Every destination
                <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* ── From the editors ──────────────────────────────────────── */}
      <section className="v3-section v3-section--tight">
        <div className="v3-container">
          <LocalNote by="From the editors">
            We would rather leave a gap than guess. Where we don’t know the price,
            the hour or the name, we point you at the people who do — and if a
            feed falls over, the table says so instead of inventing a number.
          </LocalNote>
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
