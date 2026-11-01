import Link from "next/link";
import { fetchLiveBundle } from "@/lib/live-data";
import { Icons } from "@/components/ui/Icon";
import {
  V2Hero,
  V2LiveTiles,
  V2TrustRow,
  type V2LiveTileSpec,
} from "@/components/ui/v2";
import { CATEGORIES, SITE } from "@/data/site";
import { HOMEPAGE_HERO } from "@/data/photos";
import "../components/ui/v2/v2.css";

/**
 * Homepage — MSN-3101 v2 rebuild.
 *
 * CONTENT CONTRACT: the v1 homepage copy is carried across intact — the
 * hero eyebrow, headline, subtitle and flourish; the live-conditions
 * heading and paragraph (including the Unavailable badge wording); the
 * six live tiles; the eight functional-area cards with their pitches; the
 * "Editorial first. Disclosure second." disclosure statement with its
 * Affiliate marker; and the four "What we don't do" lines.
 *
 * LIVE DATA: the tiles still consume the existing server-side bundle from
 * lib/live-data.ts. No new API calls, no mocks, no hardcoded numbers. The
 * upstream 6-second budget and the "Unavailable" fallback are unchanged,
 * and each tile keeps its source attribution and timestamp.
 *
 * Only the presentation layer changed. The page is still a React Server
 * Component.
 */


const TRUST_ROW = [
  {
    label: "Bureau of Meteorology",
    href: "https://www.bom.gov.au/qld/forecasts/coastal.shtml",
  },
  {
    label: "Open-Meteo",
    href: "https://open-meteo.com/en/docs/marine-weather-api",
  },
  {
    label: "QPWS",
    href: "https://www.qld.gov.au/environment/parks",
  },
  {
    label: "Marine Safety Queensland",
    href: "https://www.msq.qld.gov.au/Safety/Bar-crossings-and-coastal-conditions",
  },
];

export default async function HomePage() {
  const live = await fetchLiveBundle();

  const tileSpecs: V2LiveTileSpec[] = [
    { label: "Surf — Noosa Heads", icon: <Icons.Wave size={16} />, tile: live.surf },
    { label: "Wind — coast", icon: <Icons.WindArrow size={16} />, tile: live.wind },
    { label: "Tide — Tewantin", icon: <Icons.TideArrow size={16} />, tile: live.tide },
    { label: "UV index", icon: <Icons.Sun size={16} />, tile: live.uv },
    {
      label: "Sun & moon",
      icon: <Icons.Moon size={16} />,
      tile: live.sunMoon,
    },
  ];

  return (
    <div className="v2-root">
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <V2Hero
        imageSrc={HOMEPAGE_HERO.url}
        imageAlt={HOMEPAGE_HERO.caption}
        eyebrow={`${SITE.region} · independent editorial`}
        titleLine="By the headland,"
        titleLineAccent="by the bar."
        subtitle={
          <>
            MyNoosaHeads is a slow-guide field manual for Noosa Heads — surf
            and weather, the national park, accommodation, and the local
            rules that keep everyone on the right side of a south-east
            swell. Built slowly, sourced always, never fabricated.
          </>
        }
        flourish="Plan your Noosa trip well."
        credit={
          <>
            {HOMEPAGE_HERO.caption} · Photo: {HOMEPAGE_HERO.author} /
            Wikimedia Commons · {HOMEPAGE_HERO.licence}
          </>
        }
        actions={
          <>
            <Link className="v2-btn v2-btn--gold" href="/surf-and-weather">
              Today’s surf &amp; weather
              <span className="v2-arrow" aria-hidden="true">
                →
              </span>
            </Link>
            <Link className="v2-btn v2-btn--glass" href="/noosa-national-park">
              National Park alerts
            </Link>
          </>
        }
      />

      <V2TrustRow items={TRUST_ROW} />

      {/* ── Live conditions ──────────────────────────────────────────── */}
      <section
        className="v2-band v2-band--dark"
        aria-labelledby="v2-live-heading"
      >
        <div className="v2-container">
          <p className="v2-eyebrow-pill v2-eyebrow-pill--on-dark">
            <span className="v2-dot" aria-hidden="true" />
            Live conditions
          </p>
          <h2
            id="v2-live-heading"
            className="v2-h2"
            style={{ marginTop: "1.25rem" }}
          >
            What the coast is doing right now
          </h2>
          <div className="v2-prose" style={{ marginTop: "1.5rem" }}>
            <p>
              Drawn from the Bureau of Meteorology’s Capricornia–Hervey Bay
              marine district and Open-Meteo’s free marine API. Refresh every
              30 minutes; if a tile falls out, it shows an{" "}
              <span className="v2-chip">Unavailable</span> badge rather than
              guessing.
            </p>
          </div>
          <p className="v2-band__note" style={{ marginTop: "1rem" }}>
            Last refresh:{" "}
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
            label="Live surf, wind, tide, UV and sun-and-moon conditions for Noosa Heads"
            note={live.sourceNote}
          />

          <div
            style={{
              marginTop: "var(--v2-space-xl)",
              display: "flex",
              flexWrap: "wrap",
              gap: "0.875rem",
            }}
          >
            <Link className="v2-btn v2-btn--gold" href="/surf-and-weather">
              Open the full surf &amp; weather report
              <span className="v2-arrow" aria-hidden="true">
                →
              </span>
            </Link>
            <Link className="v2-btn v2-btn--glass" href="/noosa-national-park">
              Park &amp; road alerts
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Eight functional-area entry cards ─── */}
      <section
        className="v2-band v2-band--light"
        aria-labelledby="v2-areas-heading"
      >
        <div className="v2-container">
          <p className="v2-eyebrow-pill">
            <span className="v2-dot" aria-hidden="true" />
            Eight areas, one guide
          </p>
          <h2 id="v2-areas-heading" className="v2-h2" style={{ marginTop: "1.25rem" }}>
            Pick where you want to start
          </h2>
          <p className="v2-lead" style={{ marginTop: "1.25rem" }}>
            The shire is small enough to cover properly. We organise
            MyNoosaHeads around eight functional areas so you don’t have to
            wade through visitor-brochure categories that don’t reflect what
            people actually do here.
          </p>
          <div
            className="v2-grid v2-grid--4"
            style={{ marginTop: "var(--v2-space-xl)" }}
          >
            {CATEGORIES.map((cat) => {
              const Icon = Icons[cat.icon];
              return (
                <article key={cat.slug} className="v2-card">
                  <span className="v2-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <p className="v2-card__label">{cat.navLabel}</p>
                  <p className="v2-card__body">{cat.pitch}</p>
                  <Link className="v2-card__cta" href={cat.href}>
                    Open {cat.navLabel} →
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Disclosure band ─── */}
      <section
        className="v2-band v2-band--platinum"
        aria-labelledby="v2-disclosure-heading"
      >
        <div className="v2-container">
          <div className="v2-split">
            <div>
              <p className="v2-eyebrow-pill">
                <span className="v2-dot" aria-hidden="true" />
                How we make money
              </p>
              <h2
                id="v2-disclosure-heading"
                className="v2-h2"
                style={{ marginTop: "1.25rem" }}
              >
                Editorial first. Disclosure second.
              </h2>
              <div className="v2-prose" style={{ marginTop: "1.5rem" }}>
                <p>
                  MyNoosaHeads is independent. We don’t run a newsletter, we
                  don’t collect email addresses, and we don’t operate a login.
                  Where a page contains a monetised link — typically
                  accommodation bookings — we mark it{" "}
                  <span className="v2-chip">Affiliate</span> before you click.
                  The full statement, including which affiliate programmes we
                  participate in, sits in the footer.
                </p>
              </div>
            </div>
            <div className="v2-card">
              <p className="v2-card__label">What we don’t do</p>
              <ul className="v2-checklist" style={{ marginTop: "0.85rem" }}>
                <li>No newsletter, no email capture</li>
                <li>No AI-generated photography</li>
                <li>No fabricated reviews or stats</li>
                <li>No pop-ups, no login walls</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
