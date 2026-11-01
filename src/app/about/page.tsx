import type { Metadata } from "next";
import Link from "next/link";
import { V2Hero, V2TrustRow } from "@/components/ui/v2";
import { ABOUT_BRAND_IMAGE } from "@/data/photos";
import "../../components/ui/v2/v2.css";

/**
 * /about — MSN-3101 v2 rebuild.
 *
 * CONTENT CONTRACT: the brand statement (all three lines, the editorial
 * sign-off and the photo credit), the hero eyebrow / title / subtitle /
 * flourish, the four editorial sections — What we cover, How we work,
 * Who writes it, Hosting and stack — with every paragraph, the Affiliate
 * marker, the "drop us a line" link, the "At a glance" facts and the
 * legal links are all carried across from the v1 page verbatim. Only the
 * presentation layer changed.
 */

export const metadata: Metadata = {
  title: "About",
  description:
    "About MyNoosaHeads — what we cover, who writes it, and how the publication is set up.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About · MyNoosaHeads",
    description: "What we cover, who writes it, and how the publication is set up.",
    url: "/about",
    type: "article",
  },
};

const TRUST_ROW = [
  {
    label: "Bureau of Meteorology",
    href: "https://www.bom.gov.au/qld/forecasts/coastal.shtml",
  },
  {
    label: "Open-Meteo",
    href: "https://open-meteo.com/en/docs/marine-weather-api",
  },
  { label: "QPWS", href: "https://www.qld.gov.au/environment/parks" },
  {
    label: "Noosa Council",
    href: "https://www.noosa.qld.gov.au/Community/About-Noosa",
  },
];

export default function AboutPage() {
  return (
    <div className="v2-root">
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <V2Hero
        imageSrc={ABOUT_BRAND_IMAGE.url}
        imageAlt={ABOUT_BRAND_IMAGE.caption}
        eyebrow="About"
        titleLine="MyNoosaHeads"
        subtitle="An independent, sourced, slow-guide field manual for Noosa Heads and the surrounding shire. Built slowly, on the Sunshine Coast."
        flourish="By the headland, by the bar."
        credit={
          <>
            {ABOUT_BRAND_IMAGE.caption} · Photo: {ABOUT_BRAND_IMAGE.author} /
            Wikimedia Commons · {ABOUT_BRAND_IMAGE.licence}
          </>
        }
        actions={
          <>
            <a className="v2-btn v2-btn--gold" href="#brand-statement">
              The brand statement
              <span className="v2-arrow" aria-hidden="true">
                →
              </span>
            </a>
            <Link className="v2-btn v2-btn--glass" href="/contact">
              Drop us a line
            </Link>
          </>
        }
      />

      <V2TrustRow items={TRUST_ROW} />

      {/* ── Brand statement ──────────────────────────────────────────── */}
      <section
        id="brand-statement"
        className="v2-band v2-band--deep"
        aria-labelledby="brand-statement-h"
      >
        <div className="v2-container">
          <p className="v2-eyebrow v2-eyebrow--on-dark">Brand statement</p>
          <blockquote style={{ margin: "1.25rem 0 0" }}>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                fontSize: "clamp(2.25rem, 1.6rem + 3.2vw, 4rem)",
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                color: "var(--v2-gold-300)",
                margin: 0,
              }}
            >
              By the headland, by the bar.
            </p>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.25rem, 1.05rem + 0.9vw, 1.75rem)",
                lineHeight: 1.28,
                color: "var(--v2-mist-100)",
                margin: "1.5rem 0 0",
                maxWidth: "42ch",
              }}
            >
              MyNoosaHeads is a slow-guide field manual for Noosa Heads —
              surf and weather, the national park, accommodation, and the
              local rules that keep everyone on the right side of a
              south-east swell.
            </p>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.25rem, 1.05rem + 0.9vw, 1.75rem)",
                lineHeight: 1.28,
                color: "var(--v2-mist-100)",
                margin: "0.85rem 0 0",
                maxWidth: "42ch",
              }}
            >
              Built slowly, sourced always, never fabricated
              <span
                className="ml-2 inline-block h-2.5 w-2.5 rounded-full align-middle"
                style={{ backgroundColor: "var(--v2-gold-500)" }}
                aria-hidden="true"
              />
            </p>
          </blockquote>
          <p
            style={{
              fontFamily: "var(--font-accent)",
              fontSize: "clamp(1.35rem, 1.15rem + 0.9vw, 1.875rem)",
              color: "var(--v2-mist-200)",
              marginTop: "1.75rem",
            }}
          >
            — Editorial, MyNoosaHeads
          </p>
          <p className="v2-band__note">
            Photo above:{" "}
            <span style={{ fontWeight: 600 }}>{ABOUT_BRAND_IMAGE.caption}</span>{" "}
            — Photo: {ABOUT_BRAND_IMAGE.author} / Wikimedia Commons ·{" "}
            {ABOUT_BRAND_IMAGE.licence}
          </p>
        </div>
      </section>

      {/* ── Editorial body ───────────────────────────────────────────── */}
      <section className="v2-band v2-band--light" aria-labelledby="what-h">
        <div className="v2-container">
          <div className="v2-split">
            <div>
              {/*
                MSN-3101 REWORK (Victor N4): this band carried an h2
                "What we cover" immediately followed by an h3
                "What we cover" — the same words twice on screen. The band
                level heading is gone and the four section headings are now
                h2s, so the string appears once and the heading order is
                h1 -> h2 with no level skipped. No copy was changed: the
                section heading text is exactly what it was.
              */}
              <div className="v2-prose">
                <section aria-labelledby="what-h">
                  <h2
                    id="what-h"
                    className="v2-h2-sm"
                    style={{ marginBottom: "0.75rem" }}
                  >
                    What we cover
                  </h2>
                  <p>
                    MyNoosaHeads covers Noosa Heads, Noosaville, Tewantin,
                    Sunshine Beach, Peregian, and the western shire villages
                    (Pomona, Cooran, Kin Kin, Cooroy). Eight functional areas:
                    surf and weather, the national park, accommodation, things
                    to do, fishing, boats, travel, and webcams.
                  </p>
                  <p>
                    We organise the guide around what locals actually do, not
                    what the visitor brochure leads with. The result is a
                    publication that opens with a surf report and ends with a
                    description of the hinterland — both honest, both useful,
                    both sourced.
                  </p>
                </section>

                <section aria-labelledby="about-work-h" style={{ marginTop: "2.25rem" }}>
                  <h2
                    id="about-work-h"
                    className="v2-h2-sm"
                    style={{ marginBottom: "0.75rem" }}
                  >
                    How we work
                  </h2>
                  <p>
                    Every claim on this site links to a public source —
                    usually a government page (BOM, QPWS, MSQ, QLD Traffic,
                    Noosa Council), an industry body (Tourism Noosa, Visit
                    Sunshine Coast), or a third-sector service (Beachsafe,
                    SLSQ). Affiliate links are marked{" "}
                    <span className="v2-chip">Affiliate</span> before you click,
                    and the full statement lives at the footer (full
                    disclosure).
                  </p>
                  <p>
                    The live data tiles on the site refresh themselves every 30
                    minutes from BOM and Open-Meteo. We do not push them by
                    hand, and we do not edit the numbers. If a tile fails,
                    it falls back to a calm Unavailable badge rather than
                    guessing.
                  </p>
                  <p>
                    Editorial copy is reviewed against current QPWS and
                    council sources every month. The publication has no
                    newsletter, no login, no pop-ups, no email capture, no
                    AI photography, and no fabricated reviews or stats.
                  </p>
                </section>

                <section aria-labelledby="about-who-h" style={{ marginTop: "2.25rem" }}>
                  <h2
                    id="about-who-h"
                    className="v2-h2-sm"
                    style={{ marginBottom: "0.75rem" }}
                  >
                    Who writes it
                  </h2>
                  <p>
                    MyNoosaHeads is published by a small Sunshine Coast
                    editorial team with day-to-day ties to the Noosa shire.
                    Bylines sit at the foot of every category page. Errors
                    are corrected promptly and the correction is noted in
                    place — please{" "}
                    <Link href="/contact" className="v2-prose-link">
                      drop us a line
                    </Link>{" "}
                    if you spot one.
                  </p>
                </section>

                <section aria-labelledby="about-stack-h" style={{ marginTop: "2.25rem" }}>
                  <h2
                    id="about-stack-h"
                    className="v2-h2-sm"
                    style={{ marginBottom: "0.75rem" }}
                  >
                    Hosting and stack
                  </h2>
                  <p>
                    The site is a Next.js 14 application, statically rendered
                    where possible and server-rendered for the live tiles.
                    It is hosted on Vercel Hobby (free tier; we will upgrade
                    to Pro at A$30/month only when traffic warrants). All
                    source code is held in a private Git repository.
                  </p>
                </section>
              </div>
            </div>

            <aside className="v2-split__media">
              <div className="v2-card">
                <p className="v2-card__label">At a glance</p>
                <dl className="v2-deflist" style={{ marginTop: "1rem" }}>
                  <div className="v2-deflist__row">
                    <dt className="v2-deflist__term">Region</dt>
                    <dd className="v2-deflist__detail">
                      Noosa Shire, Queensland, Australia
                    </dd>
                  </div>
                  <div className="v2-deflist__row">
                    <dt className="v2-deflist__term">Locale</dt>
                    <dd className="v2-deflist__detail">en-AU</dd>
                  </div>
                  <div className="v2-deflist__row">
                    <dt className="v2-deflist__term">Established</dt>
                    <dd className="v2-deflist__detail">2026</dd>
                  </div>
                  <div className="v2-deflist__row">
                    <dt className="v2-deflist__term">Hosting</dt>
                    <dd className="v2-deflist__detail">
                      Vercel Hobby (free tier)
                    </dd>
                  </div>
                  <div className="v2-deflist__row">
                    <dt className="v2-deflist__term">Newsletter</dt>
                    <dd className="v2-deflist__detail">
                      None. Per chairman directive.
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="v2-card" style={{ marginTop: "1.25rem" }}>
                <p className="v2-card__label">Legal</p>
                <ul className="v2-checklist" style={{ marginTop: "1rem" }}>
                  <li>
                    <Link href="/privacy" className="v2-prose-link">
                      Privacy policy
                    </Link>
                  </li>
                  <li>
                    <Link href="/terms" className="v2-prose-link">
                      Terms of use
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
