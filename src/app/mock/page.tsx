import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ALL_PHOTOS, type LibraryPhoto } from "@/data/photo-index";
import "./mock.css";

/**
 * MSN-3400 mock — a landing page built to the reference model, for review.
 *
 * White ground, a sans for everything, capitals for headings, one script
 * accent, a serif only for the pull quote. Photographs carry the page and
 * the words are few.
 */

export const metadata: Metadata = {
  title: "My Noosa Heads — the bay, the point and the river",
  description:
    "A guide to Noosa Heads and the Noosa Shire: where the water is doing, where to walk, where to eat and where to sleep.",
};

function photo(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) throw new Error(`Mock: ${key} is not in the photograph library`);
  return record;
}

function Shot({
  keyName,
  ratio,
  sizes,
  priority,
  className,
}: {
  keyName: string;
  ratio: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const p = photo(keyName);
  return (
    <figure className={`mk-shot ${className ?? ""}`}>
      <div className="mk-photo" style={{ aspectRatio: ratio }}>
        <Image
          src={p.url}
          alt={p.caption}
          fill
          sizes={sizes}
          priority={priority}
          style={{ objectFit: "cover" }}
        />
      </div>
      <figcaption className="mk-shot__cap">
        {p.caption}{" "}
        <span className="mk-shot__credit">
          Photo: {p.author} / Wikimedia Commons — {p.licence}
        </span>
      </figcaption>
    </figure>
  );
}

const PLACES = [
  { key: "beachNoosaHeadsMain", name: "Noosa Heads", line: "The bay, the point, and the street between them." },
  { key: "townHastingsStreetNoosa", name: "Hastings Street", line: "Shops, restaurants and the last of the light." },
  { key: "beachPeregianBeach", name: "Peregian", line: "Ten minutes north, and a slower kind of morning." },
  { key: "sunshine", name: "Sunshine Beach", line: "A surf club, a village, and a long walk home." },
  { key: "waterTewantinNoosaHarbour", name: "Tewantin", line: "The working end of the river." },
  { key: "cooroy", name: "Noosa Country", line: "The hinterland run, and the hills at the end of it." },
];

const EATS = [
  { key: "waterTheBoathouseFloating", name: "The Boathouse, Noosaville", line: "On the water at Noosaville. You can watch the river go by." },
  { key: "townHastingsStreetNoosa2", name: "Hastings Street", line: "Dinner is a short walk from wherever you parked." },
  { key: "beachSunsetoverNoosa4", name: "Main Beach", line: "Catching the light off the water, with sand still warm." },
];

const STAY = [
  { key: "townBeachfronthotelHastings3", name: "The beachfront strip", line: "Hotels above Hastings Street, with the sand at the end of the road." },
  { key: "townNoosaQuays", name: "The river at Noosaville", line: "Self-contained apartments, a short walk from the water." },
  { key: "waterNoosaHarbourResort", name: "The harbour", line: "Rooms above the marina, for people who like a boat." },
];

const EVENTS = [
  { when: "Every Sunday", name: "Noosa Farmers Market", meta: "Hastings Street · 7am" },
  { when: "Every Saturday", name: "Surf and swim the point", meta: "Main Beach · all day" },
  { when: "December – March", name: "Noosa Festival of Surfing", meta: "Main Beach" },
];

const STRIP = [
  "beachNoosaHeadsbeach2",
  "beachGraniteBayBeach",
  "parkWalk",
  "townGympieTerraceNoosaville",
  "beachLittleCoveNoosa6",
  "waterNoosaRiverupstream",
  "hastingsLights",
  "beachPeregianBeach3",
];

const WIDE = [
  "beachSunsetinNoosa",
  "beachNoosaQueenslandSunshine",
  "beachCoolumbeach",
  "waterNoosawaters",
  "townNoosaFerryon",
  "beachCastawaystoLake",
  "townBoardwalkinNoosa",
  "market",
];

export default function MockLanding() {
  return (
    <div className="mk-page">
      <header className="mk-head">
        <div className="mk-shell mk-head__inner">
          <Link href="/mock" className="mk-head__mark">
            My Noosa Heads
          </Link>
          <nav className="mk-head__nav" aria-label="Main">
            <Link href="/mock" className="mk-head__link">Destinations</Link>
            <Link href="/mock" className="mk-head__link">Stay</Link>
            <Link href="/mock" className="mk-head__link">See &amp; Do</Link>
            <Link href="/mock" className="mk-head__link">Eat &amp; Drink</Link>
            <Link href="/mock" className="mk-head__link">What&apos;s On</Link>
            <Link href="/mock" className="mk-head__link">Plan</Link>
          </nav>
          <span className="mk-head__search" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" stroke="currentColor" strokeWidth="1.4">
              <circle cx="6.5" cy="6.5" r="4.5" />
              <path d="M10 10l4 4" />
            </svg>
          </span>
        </div>
      </header>

      {/* Hero */}
      <section className="mk-hero">
        <Image
          src={photo("sunset").url}
          alt={photo("sunset").caption}
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover" }}
          className="mk-hero__img"
        />
        <div className="mk-hero__scrim" />
        <div className="mk-shell mk-hero__body">
          <p className="mk-hero__kicker">Discover Noosa&apos;s villages</p>
          <h1 className="mk-hero__title">Noosa Heads</h1>
          <p className="mk-hero__line">
            A patrolled beach along the bay, a national park over the point behind it,
            and a river town at the end of the street.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="mk-band mk-shell">
        <p className="mk-standfirst">
          Noosa Heads is small enough to learn in a weekend. The beach runs from the
          surf club at the bottom of Hastings Street up to the national park gate at
          the top, and the river is ten minutes inland. This is what the water is
          doing today, where to walk, and which part of the shire to sleep in.
        </p>
      </section>

      {/* Today at Noosa */}
      <section className="mk-band mk-band--tight mk-shell">
        <h2 className="mk-title mk-title--small">Today at Noosa</h2>
        <div className="mk-conditions" style={{ marginTop: "1rem" }}>
          <div className="mk-conditions__cell">
            <p className="mk-conditions__label">Swell</p>
            <p className="mk-conditions__value">0.9 m · 7 s, from ENE</p>
            <p className="mk-conditions__source">Open-Meteo Marine</p>
          </div>
          <div className="mk-conditions__cell">
            <p className="mk-conditions__label">Wind</p>
            <p className="mk-conditions__value">8 km/h WNW</p>
            <p className="mk-conditions__source">Open-Meteo Forecast</p>
          </div>
          <div className="mk-conditions__cell">
            <p className="mk-conditions__label">Tide</p>
            <p className="mk-conditions__value">0.76 m</p>
            <p className="mk-conditions__source">BOM Tewantin</p>
          </div>
          <div className="mk-conditions__cell">
            <p className="mk-conditions__label">UV</p>
            <p className="mk-conditions__value">Low</p>
            <p className="mk-conditions__source">Cancer Council SunSmart</p>
          </div>
        </div>
      </section>

      {/* Lead story */}
      <section className="mk-band mk-band--rule mk-shell">
        <div className="mk-lead">
          <Shot keyName="beachNoosaHeadsbeach2" ratio="16 / 9" sizes="(max-width: 900px) 100vw, 62vw" priority />
          <div>
            <p className="mk-hero__kicker" style={{ color: "var(--mk-accent-deep)" }}>
              Where the sand is
            </p>
            <h2 className="mk-title">The walk around the point</h2>
            <p className="mk-lede" style={{ marginTop: "0.75rem" }}>
              Five kilometres of coast, and you can turn back whenever you like. The
              track from the surf club to Alexandria Bay runs past Hell&apos;s Gate and
              the granite headlands.
            </p>
            <p className="mk-note" style={{ marginTop: "1.25rem" }}>
              Park on the first day and leave it. The car park at the end of Park
              Road is full by nine in summer.
            </p>
          </div>
        </div>
      </section>

      {/* Places */}
      <section className="mk-band mk-shell">
        <h2 className="mk-title">Six places worth the drive</h2>
        <div className="mk-places" style={{ marginTop: "1.5rem" }}>
          {PLACES.map((place) => (
            <figure key={place.key} className="mk-shot">
              <div className="mk-photo" style={{ aspectRatio: "3 / 4" }}>
                <Image
                  src={photo(place.key).url}
                  alt={photo(place.key).caption}
                  fill
                  sizes="(max-width: 900px) 33vw, 16vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <figcaption className="mk-shot__cap" style={{ marginTop: "0.6rem" }}>
                <span style={{ display: "block", color: "var(--mk-ink)" }}>{place.name}</span>
                {place.line}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Eat and drink */}
      <section className="mk-band mk-band--wash mk-shell">
        <div className="mk-pair">
          <div>
            <h2 className="mk-title">Where to eat</h2>
            <p className="mk-lede" style={{ marginTop: "0.75rem" }}>
              Hastings Street for dinner, the river for a long lunch, and a table on
              the sand if you have booked it.
            </p>
          </div>
          <p className="mk-quote">
            The river is brown after rain. That is normal, not a warning.
          </p>
        </div>
        <div className="mk-eats" style={{ marginTop: "2rem" }}>
          {EATS.map((eat) => (
            <figure key={eat.key} className="mk-shot">
              <div className="mk-photo" style={{ aspectRatio: "4 / 3" }}>
                <Image
                  src={photo(eat.key).url}
                  alt={photo(eat.key).caption}
                  fill
                  sizes="(max-width: 900px) 50vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <figcaption className="mk-shot__cap" style={{ marginTop: "0.6rem" }}>
                <span style={{ display: "block", color: "var(--mk-ink)" }}>{eat.name}</span>
                {eat.line}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Strip */}
      <section className="mk-band mk-band--tight mk-shell">
        <div className="mk-strip">
          {STRIP.map((key) => (
            <Shot key={key} keyName={key} ratio="1 / 1" sizes="(max-width: 900px) 33vw, 16vw" />
          ))}
        </div>
      </section>

      {/* Stay */}
      <section className="mk-band mk-band--rule mk-shell">
        <h2 className="mk-title">Where to stay</h2>
        <div className="mk-stay" style={{ marginTop: "1.5rem" }}>
          {STAY.map((stay) => (
            <figure key={stay.key} className="mk-shot">
              <div className="mk-photo" style={{ aspectRatio: "3 / 2" }}>
                <Image
                  src={photo(stay.key).url}
                  alt={photo(stay.key).caption}
                  fill
                  sizes="(max-width: 900px) 50vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <figcaption className="mk-shot__cap" style={{ marginTop: "0.6rem" }}>
                <span style={{ display: "block", color: "var(--mk-ink)" }}>{stay.name}</span>
                {stay.line}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mk-shot__cap" style={{ marginTop: "1rem" }}>
          We have no booking agreements yet, so nothing here earns us a commission.
        </p>
      </section>

      {/* What's on */}
      <section className="mk-band mk-shell">
        <h2 className="mk-title">What&apos;s on</h2>
        <ul className="mk-dates" style={{ marginTop: "1.25rem" }}>
          {EVENTS.map((event) => (
            <li key={event.name} className="mk-dates__row">
              <span className="mk-dates__when">{event.when}</span>
              <span>{event.name}</span>
              <span className="mk-list__meta">{event.meta}</span>
            </li>
          ))}
        </ul>
        <p style={{ marginTop: "1.25rem" }}>
          <Link href="/mock" className="mk-link">
            All the dates
          </Link>
        </p>
      </section>

      {/* Wide strip */}
      <section className="mk-band mk-band--tight mk-band--wash">
        <div className="mk-shell">
          <div className="mk-strip mk-strip--wide">
            {WIDE.map((key) => (
              <Shot key={key} keyName={key} ratio="1 / 1" sizes="(max-width: 900px) 25vw, 12vw" />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="mk-band mk-shell">
        <div className="mk-pair" style={{ alignItems: "center" }}>
          <div>
            <h2 className="mk-title">One email a month</h2>
            <p className="mk-lede" style={{ marginTop: "0.75rem" }}>
              What is on, what changed, and the two or three things worth knowing
              before you come.
            </p>
            <form className="mk-subscribe">
              <input type="email" placeholder="you@example.com" aria-label="Email address" />
              <button type="button">Subscribe</button>
            </form>
          </div>
          <p className="mk-note">
            Written by the people who live here. No list-sharing, no sold addresses.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mk-foot">
        <div className="mk-shell">
          <div className="mk-foot__grid">
            <div>
              <p className="mk-foot__head">Explore</p>
              <ul className="mk-foot__list">
                <li>Destinations</li>
                <li>Stay</li>
                <li>See &amp; Do</li>
                <li>Eat &amp; Drink</li>
              </ul>
            </div>
            <div>
              <p className="mk-foot__head">Plan</p>
              <ul className="mk-foot__list">
                <li>Getting here</li>
                <li>Getting around</li>
                <li>Parking</li>
                <li>Surf &amp; weather</li>
              </ul>
            </div>
            <div>
              <p className="mk-foot__head">About</p>
              <ul className="mk-foot__list">
                <li>Who we are</li>
                <li>How we make money</li>
                <li>Photo credits</li>
                <li>Contact</li>
              </ul>
            </div>
            <div>
              <p className="mk-foot__head">Elsewhere</p>
              <ul className="mk-foot__list">
                <li>Surf report</li>
                <li>Fishing report</li>
                <li>Webcams</li>
                <li>What&apos;s on</li>
              </ul>
            </div>
          </div>
          <div className="mk-foot__small">
            <span>© 2026 My Noosa Heads. Not affiliated with Tourism Noosa or Noosa Shire Council.</span>
            <span>Privacy · Terms</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
