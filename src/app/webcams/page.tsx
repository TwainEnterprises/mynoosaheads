import type { Metadata } from "next";
import Link from "next/link";
import { Icons } from "@/components/ui/Icon";
import { V2Callout, V2Figure, V2Hero, figureDimensions } from "@/components/ui/v2";
import { CATEGORY_PHOTOS } from "@/data/photos";
import "../../components/ui/v2/v2.css";

/**
 * /webcams — MSN-3101 v2 rebuild.
 *
 * CONTENT CONTRACT: the hero eyebrow / title / subtitle / flourish, the four
 * inline photographs with their captions and Wikimedia credits, the "Six
 * public feeds" eyebrow, the "Live webcam gallery" heading, the Sprint 1.3 /
 * Sprint 2 paragraph, all six webcam cards with their operator, name,
 * description and link-out, and the Attribution callout are all carried
 * across from the v1 page verbatim. Only the presentation layer changed.
 */

export const metadata: Metadata = {
  title: "Webcams",
  description:
    "Live coastal webcams around Noosa — Council, SLSQ, and other public feeds. We don’t scrape; we link.",
  alternates: { canonical: "/webcams" },
  openGraph: {
    title: "Webcams · MyNoosaHeads",
    description: "Coastal webcams we link to, with attribution.",
    url: "/webcams",
    type: "article",
  },
};

const CAMS = [
  {
    name: "Noosa Main Beach",
    operator: "Sunshine Coast Council",
    description:
      "The flagship Noosa Heads beach cam. Look north-west to see the surf club and the flags. Useful for the morning check before the walk down Hastings Street.",
    href: "https://www.sunshinecoast.qld.gov.au/Environment/Rivers-and-coast",
  },
  {
    name: "Coolum Beach",
    operator: "Sunshine Coast Council",
    description:
      "About 25 minutes south of Noosa Heads. Useful when the south-east is running and you want a longer-period look at the swell.",
    href: "https://www.sunshinecoast.qld.gov.au/Environment/Rivers-and-coast",
  },
  {
    name: "Mooloolaba Beach",
    operator: "Sunshine Coast Council",
    description:
      "Mooloolaba is 40 minutes north. A different angle on the same marine district — useful if you’re deciding between the two ends of the coast.",
    href: "https://www.sunshinecoast.qld.gov.au/Environment/Rivers-and-coast",
  },
  {
    name: "SLSQ patrol flags",
    operator: "Surf Life Saving Queensland",
    description:
      "SLSQ publishes patrol flags and webcam stills for the patrolled beaches. Use this to confirm which flags are up before you set up at the beach.",
    href: "https://www.lifesaving.com.au/",
  },
  {
    name: "Beachsafe beach pages",
    operator: "Beachsafe.org.au",
    description:
      "Beachsafe lists every patrolled beach in Australia with hazards, facilities, and the current patrol status. Noosa Main Beach and Sunshine Beach are both covered.",
    href: "https://beachsafe.org.au/",
  },
  {
    name: "QLD rainfall + river heights",
    operator: "Bureau of Meteorology",
    description:
      "The BOM rainfall and river-height pages are the quickest way to see whether the Noosa River is up after a heavy shower. Useful before any river crossing.",
    href: "https://www.bom.gov.au/qld/flood/",
  },
];

export default function WebcamsPage() {
  const photos = CATEGORY_PHOTOS["webcams"];
  const inlineDims = photos.inline.map((photo) => figureDimensions(photo.url));

  return (
    <div className="v2-root">
      <V2Hero
        imageSrc={photos.hero.url}
        imageAlt={photos.hero.caption}
        eyebrow="Public feeds · we link, we don’t scrape"
        titleLine="Webcams"
        subtitle="A short, honest list of public coastal webcams around Noosa. Where the operator allows embedding with attribution, we link; where the feed requires a link-out, we link."
        flourish="Check the cam before you check the car keys."
        credit={
          <>
            {photos.hero.caption} · Photo: {photos.hero.author} / Wikimedia
            Commons · {photos.hero.licence}
          </>
        }
        actions={
          <a className="v2-btn v2-btn--gold" href="#cams-h">
            See the feeds
            <span className="v2-arrow" aria-hidden="true">
              →
            </span>
          </a>
        }
      />

      {/* ── Inline photo gallery ─────────────────────────────────────── */}
      <section className="v2-band v2-band--light" aria-label="Webcam subject photos">
        <div className="v2-container">
          <div className="v2-grid v2-grid--2">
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

      {/* ── Live webcam gallery ──────────────────────────────────────── */}
      <section className="v2-band v2-band--platinum" aria-labelledby="cams-h">
        <div className="v2-container">
          <p className="v2-eyebrow-pill">
            <span className="v2-dot" aria-hidden="true" />
            Six public feeds
          </p>
          <h2 id="cams-h" className="v2-h2" style={{ marginTop: "1.25rem" }}>
            Live webcam gallery
          </h2>
          <p className="v2-lead" style={{ marginTop: "1.25rem" }}>
            Sprint 1.3 ships the editorial shell; Sprint 2 will wire live
            embeds where the operators permit it. Until then, every tile
            links out to the operator’s own page so you’re not seeing a stale
            thumbnail pretending to be live.
          </p>

          <div className="v2-grid v2-grid--3" style={{ marginTop: "var(--v2-space-xl)" }}>
            {CAMS.map((cam) => (
              <article key={cam.name} className="v2-card">
                <p className="v2-card__label">{cam.operator}</p>
                <h3 className="v2-card__title">{cam.name}</h3>
                {/* Empty-state tile — live embed arrives when the operator
                    permits it. */}
                <div
                  className="v2-cam-empty"
                  role="img"
                  aria-label={`${cam.name} — live embed coming soon`}
                >
                  <Icons.Camera size={32} />
                </div>
                <p className="v2-card__body">{cam.description}</p>
                <a
                  className="v2-card__cta"
                  href={cam.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open {cam.operator} →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Attribution ──────────────────────────────────────────────── */}
      <section className="v2-band v2-band--deep" aria-labelledby="attribution-h">
        <div className="v2-container">
          <h2 id="attribution-h" className="sr-only">
            Attribution
          </h2>
          <V2Callout
            title="Attribution"
            onDark
            body={
              <>
                <p>
                  All webcams listed on this page are public feeds operated by
                  Sunshine Coast Council, Surf Life Saving Queensland, Beachsafe,
                  or the Bureau of Meteorology. We don’t scrape or re-host. If
                  you operate a public coastal webcam that should be listed here,{" "}
                  <Link href="/contact">drop us a line</Link>.
                </p>
              </>
            }
          />
        </div>
      </section>
    </div>
  );
}
