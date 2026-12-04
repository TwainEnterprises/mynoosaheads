/**
 * Homepage — MSN-3200 v3 rework.
 *
 * The visitnoosa.com.au pattern, rebuilt on this site's own data:
 *   1. full-bleed photographic hero, one h1, two CTAs, photo credit
 *   2. reserved leaderboard advertising band
 *   3. seasonal / festive callout (school holidays + the events calendar)
 *   4. live conditions strip (the existing server bundle — no new calls)
 *   5. "Discover the hinterland" feature rail
 *   6. the eight functional areas as image cards
 *   7. booking bar + affiliate rail (the monetisation layer)
 *   8. editorial article teasers with a rail ad slot
 *   9. the disclosure band
 *
 * HONESTY RULES
 * -------------
 *  - No invented dates, prices, ratings or partner names.
 *  - The hinterland cards reuse the sourced destination records from
 *    src/data/destinations.ts rather than restating them, and the two
 *    country destinations are rendered text-only because we hold no
 *    honest photograph of them.
 *  - Live numbers come from lib/live-data.ts and are labelled with their
 *    own state (Live / Stale / Unavailable) and source.
 */

import Link from "next/link";
import Image from "next/image";

import { fetchLiveBundle } from "@/lib/live-data";
import { AdSlot, AffiliateRail, BookingBar } from "@/components/monetisation";
import { AFFILIATE_DISCLOSURE } from "@/data/monetisation";
import { CATEGORIES, SITE } from "@/data/site";
import { CATEGORY_PHOTOS, type WikimediaPhoto } from "@/data/photos";
import { DESTINATIONS, DESTINATION_BANDS, DESTINATION_PHOTO_RAIL } from "@/data/destinations";
import {
  ArticleCard,
  ConditionsStrip,
  CTAButton,
  Hero,
  ImageCard,
  Pill,
  RailAside,
  SectionHeading,
} from "@/components/ui/v3";

/* ---------------------------------------------------------------------- */
/* Local helpers                                                           */
/* ---------------------------------------------------------------------- */

function creditLine(photo: WikimediaPhoto) {
  return (
    <>
      {photo.caption} · Photo:{" "}
      <a href={photo.commonsPage} target="_blank" rel="noopener noreferrer">
        {photo.author} / Wikimedia Commons
      </a>{" "}
      · {photo.licence}
    </>
  );
}

function photoOf(slug: string): WikimediaPhoto {
  return CATEGORY_PHOTOS[slug].hero;
}

/** A captioned photograph with no card chrome — the photo rail. */
function PhotoFigure({ photo, note }: { photo: WikimediaPhoto; note: string }) {
  return (
    <figure className="v3-cat__figure">
      <Image
        src={photo.url}
        alt={photo.caption}
        width={1280}
        height={800}
        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
        className="v3-cat__figure-image"
      />
      <figcaption className="v3-cat__figcaption">
        {note} — {photo.caption} · Photo:{" "}
        <a href={photo.commonsPage} target="_blank" rel="noopener noreferrer">
          {photo.author} / Wikimedia Commons
        </a>{" "}
        · {photo.licence}
      </figcaption>
    </figure>
  );
}

/** A text-only destination card — used where we hold no honest photograph. */
function DestinationTextCard({
  eyebrow,
  name,
  standfirst,
  href,
}: {
  eyebrow: string;
  name: string;
  standfirst: string;
  href: string;
}) {
  return (
    <article className="v3-card v3-card--flat">
      <div className="v3-card__body">
        <p className="v3-eyebrow">{eyebrow}</p>
        <h3 className="v3-card__title">
          <Link href={href} className="v3-card__link">
            {name}
          </Link>
        </h3>
        <p className="v3-card__blurb">{standfirst}</p>
        <p className="v3-card__cta" aria-hidden="true">
          Read more<span>→</span>
        </p>
      </div>
    </article>
  );
}

/* ---------------------------------------------------------------------- */
/* Page                                                                    */
/* ---------------------------------------------------------------------- */

export default async function HomePage() {
  const live = await fetchLiveBundle();

  const hero = CATEGORY_PHOTOS["surf-and-weather"].hero;
  const countryBand = DESTINATION_BANDS.find((band) => band.id === "destinations-country");
  const countryDestinations = DESTINATIONS.filter((destination) =>
    countryBand ? (countryBand.ids as readonly string[]).includes(destination.id) : false,
  );
  const featurePhoto = DESTINATION_PHOTO_RAIL[2];
  const stripPhotos = DESTINATION_PHOTO_RAIL.filter((entry) => entry !== featurePhoto);

  return (
    <div className="v3-root">
      {/* ── 1. Hero ──────────────────────────────────────────────────── */}
      <Hero
        image={{ src: hero.url, alt: hero.caption }}
        priority
        eyebrow={SITE.region + " · independent editorial"}
        title="Come for the bay. Stay for the headland."
        lede="Noosa Heads is small enough to learn in a weekend: a patrolled beach, a national park on the point, a river town behind it, and a hinterland half an hour inland. This is the sourced guide to all of it — what the coast is doing today, where to stay, and what is worth your time."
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
        credit={creditLine(hero)}
      />

      {/* ── 2. Reserved leaderboard advertising ──────────────────────── */}
      <div className="v3-ad-band">
        <div className="v3-container">
          <AdSlot slot="home-leaderboard" />
        </div>
      </div>

      {/* ── 3. Seasonal / festive callout ────────────────────────────── */}
      <section className="v3-section v3-section--wash" aria-labelledby="v3-seasonal">
        <div className="v3-container">
          <div className="v3-callout v3-callout--split">
            <div>
              <Pill variant="sea" dot>
                Seasonal
              </Pill>
              <h2 id="v3-seasonal" className="v3-display-md" style={{ marginTop: "1rem" }}>
                Planning the festive season, or a school-holiday week?
              </h2>
              <p className="v3-body" style={{ marginTop: "1rem" }}>
                School-holiday dates are set by the Queensland Department of
                Education, not by the shire — and they are the single biggest
                driver of how busy Noosa gets. Visit Noosa publishes a
                festive-season guide and school-holiday guides; the shire’s
                events calendar is where you confirm anything before you
                travel.
              </p>
              <div className="v3-callout__actions">
                <CTAButton href="/whats-on" variant="primary" arrow>
                  See what’s on
                </CTAButton>
                <CTAButton
                  href="https://education.qld.gov.au/about-us/calendar/future-dates"
                  variant="outline"
                  ariaLabel="Queensland school term dates (opens in a new tab)"
                >
                  Queensland school term dates
                </CTAButton>
              </div>
            </div>

            <ul className="v3-callout__list">
              <li className="v3-callout__item">
                <span className="v3-callout__tick" aria-hidden="true">
                  ✓
                </span>
                Check the term dates before you book, not after.
              </li>
              <li className="v3-callout__item">
                <span className="v3-callout__tick" aria-hidden="true">
                  ✓
                </span>
                Confirm events with the organiser, not a listing or a social post.
              </li>
              <li className="v3-callout__item">
                <span className="v3-callout__tick" aria-hidden="true">
                  ✓
                </span>
                Assume the peak weeks book out earlier than you think they do.
              </li>
            </ul>
          </div>

          <p className="v3-sources">
            Sources:{" "}
            <a
              className="v3-link"
              href="https://www.visitnoosa.com.au/whats-on"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Noosa — What’s on
            </a>{" "}
            ·{" "}
            <a
              className="v3-link"
              href="https://www.visitnoosa.com.au/noosa-events-calendar"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Noosa — events calendar
            </a>{" "}
            ·{" "}
            <a
              className="v3-link"
              href="https://education.qld.gov.au/about-us/calendar/future-dates"
              target="_blank"
              rel="noopener noreferrer"
            >
              Queensland Department of Education — future school dates
            </a>
          </p>
        </div>
      </section>

      {/* ── 4. Live conditions ───────────────────────────────────────── */}
      <section className="v3-section" aria-labelledby="v3-conditions">
        <div className="v3-container">
          <SectionHeading
            id="v3-conditions"
            eyebrow="Live conditions"
            title="What the coast is doing right now"
            lede="Drawn from the Bureau of Meteorology’s Capricornia–Hervey Bay marine district and Open-Meteo’s marine API. If a feed falls over, the tile says Unavailable rather than guessing."
            more={{ label: "Full surf & weather report", href: "/surf-and-weather" }}
          />
          <div style={{ marginTop: "2rem" }}>
            <ConditionsStrip bundle={live} />
          </div>
        </div>
      </section>

      {/* ── 5. Discover the hinterland ───────────────────────────────── */}
      <section className="v3-section v3-section--wash" aria-labelledby="v3-hinterland">
        <div className="v3-container">
          <SectionHeading
            id="v3-hinterland"
            eyebrow="Destinations"
            title="Discover the hinterland"
            lede={
              countryBand
                ? countryBand.standfirst
                : "The villages behind the coast, the everglades, and the day trips past the shire boundary."
            }
            more={{ label: "All ten destinations", href: "/destinations" }}
          />

          <div className="v3-rail v3-rail--feature" style={{ marginTop: "2rem" }}>
            <ImageCard
              image={{ src: featurePhoto.photo.url, alt: featurePhoto.photo.caption }}
              title="The country behind the coast"
              href="/destinations"
              eyebrow="Inland"
              blurb={featurePhoto.note}
              ctaLabel="Explore the destinations"
              aspect="wide"
              credit={featurePhoto.photo.author + " / Wikimedia Commons · " + featurePhoto.photo.licence}
              creditHref={featurePhoto.photo.commonsPage}
            />

            <RailAside>
              {countryDestinations.map((destination) => (
                <DestinationTextCard
                  key={destination.id}
                  eyebrow={destination.eyebrow}
                  name={destination.name}
                  standfirst={destination.standfirst}
                  href="/destinations"
                />
              ))}
            </RailAside>
          </div>

          <div className="v3-grid v3-grid--3" style={{ marginTop: "2rem" }}>
            {stripPhotos.map((entry) => (
              <PhotoFigure key={entry.photo.url} photo={entry.photo} note={entry.note} />
            ))}
          </div>

          <p className="v3-sources">
            Sources:{" "}
            <a
              className="v3-link"
              href="https://www.visitnoosa.com.au/destinations"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Noosa — Destinations
            </a>{" "}
            ·{" "}
            <a
              className="v3-link"
              href="https://www.visitnoosa.com.au/destinations/noosa-country"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Noosa — Noosa Country
            </a>{" "}
            ·{" "}
            <a
              className="v3-link"
              href="https://www.visitnoosa.com.au/noosa-surrounds"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Noosa — Noosa Surrounds
            </a>
            . The two country destinations are shown without photographs: we
            hold no honest image of them, and we would rather leave a card
            text-only than label a picture of somewhere else.
          </p>
        </div>
      </section>

      {/* ── 6. The eight functional areas ────────────────────────────── */}
      <section className="v3-section" aria-labelledby="v3-areas">
        <div className="v3-container">
          <SectionHeading
            id="v3-areas"
            eyebrow="Eight areas, one guide"
            title="Pick where you want to start"
            lede="The shire is small enough to cover properly. We organise the guide around the things people actually do here, not the categories a visitor brochure leads with."
          />
          <div className="v3-grid v3-grid--4" style={{ marginTop: "2rem" }}>
            {CATEGORIES.map((category) => {
              const photo = photoOf(category.slug);
              return (
                <ImageCard
                  key={category.slug}
                  image={{ src: photo.url, alt: photo.caption }}
                  title={category.navLabel}
                  href={category.href}
                  eyebrow="Guide"
                  blurb={category.pitch}
                  ctaLabel={"Open " + category.navLabel}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 7. Booking + affiliate ───────────────────────────────────── */}
      <section className="v3-section v3-section--wash" aria-labelledby="v3-stay">
        <div className="v3-container">
          <SectionHeading
            id="v3-stay"
            eyebrow="Stay"
            title="Plan the base, then the bed"
            lede="We hold no inventory and quote no prices. The search below hands your dates to a booking partner, and the partner shows you live availability and the real rate."
            more={{ label: "Read the stay guide", href: "/stay" }}
          />

          <div className="v3-stack-lg" style={{ marginTop: "2rem" }}>
            <BookingBar />

            <AffiliateRail source="stay" heading="Where to stay in Noosa" />
          </div>
        </div>
      </section>

      {/* ── 8. Editorial teasers + rail advertising ──────────────────── */}
      <section className="v3-section" aria-labelledby="v3-editorial">
        <div className="v3-container">
          <SectionHeading
            id="v3-editorial"
            eyebrow="Editorial"
            title="Plan, play, explore"
            lede="The longer reads: where to sleep, what to do between events, and the short introduction to the shire."
            more={{ label: "Everything to see & do", href: "/see-do" }}
          />

          <div className="v3-rail v3-rail--feature" style={{ marginTop: "2rem" }}>
            <div className="v3-grid v3-grid--3">
              <ArticleCard
                image={{
                  src: CATEGORY_PHOTOS["accommodation"].inline[2].url,
                  alt: CATEGORY_PHOTOS["accommodation"].inline[2].caption,
                }}
                eyebrow="Stay"
                title="Where to sleep"
                href="/stay"
                standfirst="A resort on Hastings Street and a farm stay in the hills are both Noosa — and a different trip. Choose the village first, then the bed."
              />
              <ArticleCard
                image={{
                  src: CATEGORY_PHOTOS["things-to-do"].inline[0].url,
                  alt: CATEGORY_PHOTOS["things-to-do"].inline[0].caption,
                }}
                eyebrow="See & Do"
                title="What to do between events"
                href="/see-do"
                standfirst="The beach, the headland, the river and the hills — in the order that suits the weather you have been given."
              />
              <ArticleCard
                image={{
                  src: CATEGORY_PHOTOS["noosa-national-park"].hero.url,
                  alt: CATEGORY_PHOTOS["noosa-national-park"].hero.caption,
                }}
                eyebrow="Introduction"
                title="Hello, Noosa"
                href="/hello-noosa"
                standfirst="The short introduction to the shire: what it is, how it is laid out, and how to use this guide."
              />
            </div>

            <RailAside>
              <div className="v3-ad-rail">
                <AdSlot slot="home-rail" />
              </div>
              <div className="v3-panel">
                <p className="v3-panel__heading">Before you book</p>
                <ul className="v3-panel__list">
                  <li className="v3-panel__item">
                    <Link href="/plan" className="v3-link">
                      Getting here and getting around
                    </Link>
                  </li>
                  <li className="v3-panel__item">
                    <Link href="/whats-on" className="v3-link">
                      Events, markets and school holidays
                    </Link>
                  </li>
                  <li className="v3-panel__item">
                    <Link href="/travel-and-transport" className="v3-link">
                      Road conditions, the airport and the ferry
                    </Link>
                  </li>
                </ul>
                <p className="v3-panel__note">{AFFILIATE_DISCLOSURE}</p>
              </div>
            </RailAside>
          </div>
        </div>
      </section>

      {/* ── 9. Disclosure band ───────────────────────────────────────── */}
      <section className="v3-section v3-section--ink" aria-labelledby="v3-disclosure">
        <div className="v3-container">
          <div className="v3-rail v3-rail--feature">
            <div>
              <SectionHeading
                id="v3-disclosure"
                onDark
                eyebrow="How we make money"
                title="Editorial first. Disclosure second."
                lede={AFFILIATE_DISCLOSURE}
              />
              <p className="v3-body" style={{ marginTop: "1.25rem", color: "var(--v3-on-dark-muted)" }}>
                MyNoosaHeads is independent. We don’t run a newsletter, we don’t
                collect email addresses, and we don’t operate a login. Where a
                page carries a monetised link we label it before you click, and
                the full statement sits in the footer of every page.
              </p>
              <div className="v3-callout__actions">
                <CTAButton href="/terms" variant="on-dark-solid">
                  Read the terms
                </CTAButton>
                <CTAButton href="/privacy" variant="on-dark">
                  Privacy
                </CTAButton>
              </div>
            </div>

            <div className="v3-card v3-card--on-dark">
              <div className="v3-card__body">
                <p className="v3-eyebrow v3-eyebrow--on-dark">What we don’t do</p>
                <ul className="v3-callout__list" style={{ marginTop: "0.75rem" }}>
                  <li className="v3-callout__item" style={{ color: "var(--v3-on-dark-muted)" }}>
                    <span className="v3-callout__tick" aria-hidden="true">
                      ✓
                    </span>
                    No newsletter, no email capture
                  </li>
                  <li className="v3-callout__item" style={{ color: "var(--v3-on-dark-muted)" }}>
                    <span className="v3-callout__tick" aria-hidden="true">
                      ✓
                    </span>
                    No AI-generated photography
                  </li>
                  <li className="v3-callout__item" style={{ color: "var(--v3-on-dark-muted)" }}>
                    <span className="v3-callout__tick" aria-hidden="true">
                      ✓
                    </span>
                    No fabricated reviews, prices or stats
                  </li>
                  <li className="v3-callout__item" style={{ color: "var(--v3-on-dark-muted)" }}>
                    <span className="v3-callout__tick" aria-hidden="true">
                      ✓
                    </span>
                    No pop-ups, no login walls
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

