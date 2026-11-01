import type { Metadata } from "next";
import { AffiliateBadge, Icons } from "@/components/ui";
import { fetchLiveBundle } from "@/lib/live-data";
import {
  V2Figure,
  V2Hero,
  V2LiveTiles,
  type V2LiveTileSpec,
  figureDimensions,
} from "@/components/ui/v2";
import { CATEGORY_PHOTOS } from "@/data/photos";
import "../../components/ui/v2/v2.css";

/**
 * /accommodation — MSN-3101 v2 rebuild.
 *
 * CONTENT CONTRACT: the hero eyebrow / title / subtitle (including the
 * inline Affiliate marker and the ACCC Schedule 2 wording) / flourish, the
 * gallery heading and paragraph with all four photographs and their
 * captions and Wikimedia credits, the "Disclosure (ACCC Sch 2)" band with
 * both paragraphs, the five area cards with their pitch, "Best for" line
 * and the four booking links, each still carrying its Affiliate badge, the
 * live-tile note, the "Today's conditions" heading and the four live tiles
 * with their source note are all carried across from the v1 page verbatim.
 *
 * AFFILIATE DISCLOSURE: unchanged. The AffiliateBadge component and the
 * ACCC wording are carried across verbatim — only the surrounding layout is
 * new.
 */

export const metadata: Metadata = {
  title: "Accommodation",
  description:
    "Where to stay in Noosa: hotels, holiday apartments, and houses. Booking, Stayz, Expedia, and Airbnb affiliate links with full ACCC disclosure.",
  alternates: { canonical: "/accommodation" },
  openGraph: {
    title: "Accommodation · MyNoosaHeads",
    description:
      "Independent guide to staying in Noosa. Affiliate links with full ACCC disclosure.",
    url: "/accommodation",
    type: "article",
  },
};

const AREAS = [
  {
    name: "Hastings Street & Noosa Heads",
    pitch:
      "The walkable end of town. Cafés, restaurants, the headland, and Main Beach at your door. Most expensive; book early for school holidays.",
    bestFor: "Visitors who don’t want to drive once they arrive.",
  },
  {
    name: "Noosaville",
    pitch:
      "Across the river, along Gympie Terrace. Apartments, motels, holiday houses, and the river-front restaurants. Quieter than Hastings Street; cheaper parking.",
    bestFor: "Families and longer stays.",
  },
  {
    name: "Sunshine Beach",
    pitch:
      "South of the headland; surf club end of town, village shops, and the southern access to Noosa National Park. A more residential feel.",
    bestFor: "Surfers and walkers.",
  },
  {
    name: "Tewantin & Noosa North Shore",
    pitch:
      "On the river, ten minutes from Hastings Street by car or the ferry. The ferry runs between Tewantin, Noosaville, and Noosa Heads on the hour.",
    bestFor: "Houseboats and quiet blocks of land.",
  },
  {
    name: "Peregian & Marcus Beach",
    pitch:
      "South past Sunshine Beach. Quieter again; village-square feel; the start of the Coolum stretch.",
    bestFor:
      "Slow stays and dog-friendly options (verify with each operator).",
  },
];

const BOOKING_LINKS = [
  {
    label: "Booking.com",
    href: "https://www.booking.com/searchresults.html?ss=Noosa+Heads",
    programme: "Booking.com",
    variant: "gold",
  },
  {
    label: "Stayz",
    href: "https://www.stayz.com.au/holiday-rental-search?query=Noosa+Heads",
    programme: "Stayz",
    variant: "outline",
  },
  {
    label: "Airbnb",
    href: "https://www.airbnb.com.au/s/Noosa-Heads--Australia/homes",
    programme: "Airbnb",
    variant: "outline",
  },
  {
    label: "Expedia",
    href: "https://www.expedia.com.au/Hotels?destination=Noosa+Heads",
    programme: "Expedia",
    variant: "outline",
  },
];

export default async function AccommodationPage() {
  const live = await fetchLiveBundle();
  const photos = CATEGORY_PHOTOS["accommodation"];
  const inlineDims = photos.inline.map((photo) => figureDimensions(photo.url));

  const tileSpecs: V2LiveTileSpec[] = [
    { label: "Surf", icon: <Icons.Wave size={16} />, tile: live.surf },
    { label: "Wind", icon: <Icons.WindArrow size={16} />, tile: live.wind },
    { label: "Tide", icon: <Icons.TideArrow size={16} />, tile: live.tide },
    { label: "UV", icon: <Icons.Sun size={16} />, tile: live.uv },
  ];

  return (
    <div className="v2-root">
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <V2Hero
        imageSrc={photos.hero.url}
        imageAlt={photos.hero.caption}
        eyebrow="Where to stay · ACCC-compliant affiliate disclosure"
        titleLine="Accommodation"
        titleLineAccent="in Noosa"
        subtitle={
          <>
            We don’t run a booking engine and we don’t take inventory. The
            listings on this page link out to Booking.com, Stayz, Expedia, or
            Airbnb — with our affiliate tag, where we have one. Every monetised
            link is marked <span className="v2-chip">Affiliate</span> before you
            click, per the Competition and Consumer Act 2010 (Cth) Schedule 2.
            The full statement is in the footer.
          </>
        }
        flourish="Right town, right price, right block."
        credit={
          <>
            {photos.hero.caption} · Photo: {photos.hero.author} / Wikimedia
            Commons · {photos.hero.licence}
          </>
        }
        actions={
          <>
            <a className="v2-btn v2-btn--gold" href="#areas-h">
              Which part of Noosa?
              <span className="v2-arrow" aria-hidden="true">
                →
              </span>
            </a>
            <a className="v2-btn v2-btn--glass" href="#accc-disclosure-heading">
              Affiliate disclosure
            </a>
          </>
        }
      />

      {/* ── Inline photo gallery ─────────────────────────────────────── */}
      <section
        className="v2-band v2-band--light"
        aria-labelledby="gallery-h"
      >
        <div className="v2-container">
          <p className="v2-eyebrow-pill">
            <span className="v2-dot" aria-hidden="true" />
            A few of the properties
          </p>
          <h2 id="gallery-h" className="v2-h2" style={{ marginTop: "1.25rem" }}>
            Hastings Street, Main Beach, Noosaville
          </h2>
          <p className="v2-lead" style={{ marginTop: "1.25rem" }}>
            We don’t take inventory. We don’t list every property in the
            shire. The photo set below is the editorial cross-section we use as
            the basis for the booking-engine links further down — all
            CC-licensed photographs from Wikimedia Commons contributors who
            shoot Noosa specifically.
          </p>
          <div className="v2-grid v2-grid--2" style={{ marginTop: "var(--v2-space-xl)" }}>
            {photos.inline.slice(0, 4).map((p, i) => (
              <V2Figure
                key={p.url}
                src={p.url}
                width={inlineDims[i].width}
                height={inlineDims[i].height}
                caption={p.caption}
                credit={`Photo: ${p.author} / Wikimedia Commons · ${p.licence}`}
                eager
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Disclosure band ──────────────────────────────────────────── */}
      <section
        className="v2-band v2-band--platinum"
        aria-labelledby="accc-disclosure-heading"
      >
        <div className="v2-container">
          <p className="v2-eyebrow-pill">
            <span className="v2-dot" aria-hidden="true" />
            Disclosure (ACCC Sch 2)
          </p>
          <h2
            id="accc-disclosure-heading"
            className="v2-h2"
            style={{ marginTop: "1.25rem" }}
          >
            Affiliate links earn us a small commission — at no cost to you.
          </h2>
          <div className="v2-grid v2-grid--2" style={{ marginTop: "var(--v2-space-xl)" }}>
            <div className="v2-prose">
              <p>
                Some links on this page are affiliate links. If you book or
                purchase through them, MyNoosaHeads may earn a small commission
                at no extra cost to you. Affiliate relationships do not influence
                the editorial copy on this page — we link to the same operators
                regardless of whether they participate.
              </p>
            </div>
            <div className="v2-prose">
              <p>
                Our position is operator-agnostic: we list the booking engines
                we trust (Booking.com, Stayz, Expedia, Airbnb), not the
                operators that pay the highest commission. We do not run a
                comparison engine, we do not have access to your search
                criteria, and we do not see or store your booking details.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Areas of town ────────────────────────────────────────────── */}
      <section className="v2-band v2-band--light" aria-labelledby="areas-h">
        <div className="v2-container">
          <p className="v2-eyebrow-pill">
            <span className="v2-dot" aria-hidden="true" />
            Five places to base yourself
          </p>
          <h2 id="areas-h" className="v2-h2" style={{ marginTop: "1.25rem" }}>
            Which part of Noosa fits the trip?
          </h2>
          <div className="v2-grid v2-grid--3" style={{ marginTop: "var(--v2-space-xl)" }}>
            {AREAS.map((area) => (
              <article key={area.name} className="v2-card">
                <p className="v2-card__label">Area</p>
                <h3 className="v2-card__title">{area.name}</h3>
                <p className="v2-card__body">{area.pitch}</p>
                <p className="v2-card__body" style={{ marginTop: "0.25rem" }}>
                  <strong>Best for: </strong>
                  {area.bestFor}
                </p>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.5rem",
                    marginTop: "0.75rem",
                  }}
                >
                  {BOOKING_LINKS.map((link) => (
                    <a
                      key={link.label}
                      className={
                        "v2-btn v2-btn--sm " +
                        (link.variant === "gold" ? "v2-btn--gold" : "v2-btn--outline")
                      }
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                      <AffiliateBadge programme={link.programme} mode="compact" />
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="v2-band__note">
            Live tiles below refresh every 30 minutes — useful when you’re
            timing a late check-in or a pre-storm walk on the headland.
          </p>
        </div>
      </section>

      {/* ── Inline weather tile ──────────────────────────────────────── */}
      <section
        className="v2-band v2-band--dark"
        aria-labelledby="weather-h"
      >
        <div className="v2-container">
          <p className="v2-eyebrow-pill v2-eyebrow-pill--on-dark">
            <span className="v2-dot" aria-hidden="true" />
            Today’s conditions
          </p>
          <h2 id="weather-h" className="v2-h2" style={{ marginTop: "1.25rem" }}>
            Useful if you’re checking in late
          </h2>
          <p className="v2-band__note" style={{ marginTop: "1rem" }}>
            as of{" "}
            <time dateTime={live.asOf}>
              {new Date(live.asOf).toLocaleString("en-AU", {
                timeZone: "Australia/Brisbane",
                hour: "2-digit",
                minute: "2-digit",
                day: "2-digit",
                month: "short",
              })}
            </time>{" "}
            AEST
          </p>
          <V2LiveTiles
            specs={tileSpecs}
            asOf={live.asOf}
            columns={4}
            label="Live surf, wind, tide and UV conditions for Noosa Heads"
            note={`Tiles from BOM Capricornia–Hervey Bay + Open-Meteo. ${live.sourceNote}`}
          />
        </div>
      </section>
    </div>
  );
}
