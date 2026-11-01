/**
 * Footer — MSN-3101 phase 1 (v2 shared chrome).
 *
 * CONTENT CONTRACT — nothing here is rewritten. This is a restyle only:
 *   - the ACCC compliance band paragraph (verbatim, and still the canonical
 *     disclosure location on every page, still carrying the
 *     id="affiliate-disclosure" anchor the Legal column links to);
 *   - all five column headings (Sitemap · Live sources · Editorial · Legal ·
 *     Local partners) and every link label;
 *   - the three AU-statute pills (Privacy Act 1988 (Cth) · ACCC Sch 2 ·
 *     Spam Act 2003);
 *   - the brand line ("An honest, sourced guide to Noosa Heads. Built slowly,
 *     on the Sunshine Coast.");
 *   - the region line and the copyright line;
 *   - "Built honestly. Sources linked on every page."
 *
 * The only structural change is presentation: deep marine navy, gold accents,
 * glass column cards. The MSN-3100 fix F3 behaviour for the statute pills is
 * kept — below the lg breakpoint the row may wrap and the pill may shrink so
 * its text wraps inside the pill; from lg up the row stays on a single line.
 *
 * Original brief reference (Albert, Live page §2):
 *   "5 columns: Sitemap · Live sources · Editorial (about, contact, corrections,
 *    image-credits, editorial-policy) · Legal (Privacy, Terms, Affiliate
 *    disclosure per §9.8 — each with ACCC badge) · Local partners (Noosa
 *    Council, Tourism Noosa, Sunshine Coast Council, QPWS).
 *    No newsletter field; social = plain text links."
 */

import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "./Logo";

export type FooterColumn = {
  heading: string;
  links: { label: string; href: string; external?: boolean; disclosure?: string }[];
};

export type FooterProps = {
  columns?: FooterColumn[];
  /** Override the legal-region text. Defaults to "AU · en-AU". */
  region?: string;
  /**
   * Compliance band paragraph (ACCC-aware monetisation summary).
   * MSN-2959: replaces the deleted /how-we-make-money route; the
   * canonical disclosure location is now the footer on every page.
   * The paragraph carries `id="affiliate-disclosure"` so the Legal
   * column's "Affiliate disclosure" link scrolls here.
   */
  complianceBand?: ReactNode;
  copyrightYear?: number;
};

const DEFAULT_COLUMNS: FooterColumn[] = [
  {
    heading: "Sitemap",
    links: [
      { label: "Surf & weather", href: "/surf-and-weather" },
      { label: "Noosa National Park", href: "/noosa-national-park" },
      { label: "Where to stay", href: "/where-to-stay" },
      { label: "Eat & drink", href: "/eat-and-drink" },
      { label: "Things to do", href: "/things-to-do" },
      { label: "Itineraries", href: "/itineraries" },
    ],
  },
  {
    heading: "Live sources",
    links: [
      { label: "BOM marine forecast", href: "https://www.bom.gov.au/", external: true },
      { label: "Open-Meteo", href: "https://open-meteo.com/", external: true },
      { label: "QPWS alerts", href: "https://www.qld.gov.au/environment/parks", external: true },
      { label: "Surf Life Saving QLD", href: "https://www.lifesaving.com.au/", external: true },
      { label: "Beachsafe.org.au", href: "https://beachsafe.org.au/", external: true },
    ],
  },
  {
    heading: "Editorial",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Corrections", href: "/corrections" },
      { label: "Image credits", href: "/image-credits" },
      { label: "Editorial policy", href: "/editorial-policy" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy", href: "/privacy", disclosure: "Privacy Act 1988 (Cth)" },
      { label: "Affiliate disclosure", href: "#affiliate-disclosure", disclosure: "ACCC Sch 2" },
      { label: "Spam Act statement", href: "/privacy#spam-act-2003", disclosure: "Spam Act 2003" },
    ],
  },
  {
    heading: "Local partners",
    links: [
      { label: "Noosa Council", href: "https://www.noosa.qld.gov.au/", external: true },
      { label: "Tourism Noosa", href: "https://www.visitnoosa.com.au/", external: true },
      { label: "Sunshine Coast Council", href: "https://www.sunshinecoast.qld.gov.au/", external: true },
      { label: "QPWS", href: "https://www.qld.gov.au/environment/parks", external: true },
    ],
  },
];

export function Footer({
  columns = DEFAULT_COLUMNS,
  region = "AU · en-AU · Queensland, Australia",
  complianceBand,
  copyrightYear,
}: FooterProps) {
  const year = copyrightYear ?? new Date().getFullYear();
  return (
    <footer className="v2-chrome v2-chrome--footer">
      <div className="v2-chrome__inner v2-chrome__footer">
        {/* MSN-2959 / TSK-2959-FIX-3: compliance band — the canonical
         * ACCC disclosure location, replacing the deleted
         * /how-we-make-money dedicated route. Rendered above the column
         * grid so it carries the in-page anchor and is visible on
         * every page. Per Albert's spec §4.6. */}
        <div className="v2-chrome__footer-top">
          <div className="v2-chrome__footer-brand">
            <span className="v2-chrome__plate">
              <Logo mark="2" size="md" />
            </span>
            <p className="v2-chrome__footer-tagline">
              An honest, sourced guide to Noosa Heads. Built slowly, on the
              Sunshine Coast.
            </p>
          </div>

          {complianceBand ? (
            <div id="affiliate-disclosure" className="v2-chrome__disclosure">
              <p className="v2-chrome__disclosure-text">{complianceBand}</p>
            </div>
          ) : null}
        </div>

        <div className="v2-chrome__footer-cols">
          {columns.map((col) => (
            <nav key={col.heading} aria-label={col.heading} className="v2-chrome__footer-col">
              <h3 className="v2-chrome__footer-heading">{col.heading}</h3>
              <span className="v2-chrome__footer-rule" aria-hidden="true" />
              {/* MSN-3100 rework (Victor QA round 1, F3): the two widest
               * statute pills (Privacy Act 1988 (Cth) and Spam Act 2003)
               * could not shrink, so at narrow viewports the document was
               * 435 px wide against a 390 px viewport and a horizontal
               * scrollbar appeared on every route. Below the lg breakpoint
               * the row is allowed to wrap and the pill is allowed to shrink
               * (its text wraps inside the pill); from lg up the row stays
               * on a single line. */}
              <ul className="v2-chrome__footer-list">
                {col.links.map((link) => (
                  <li key={link.href} className="v2-chrome__footer-item">
                    <Link
                      href={link.href}
                      className="v2-chrome__footer-link"
                      {...(link.external
                        ? { rel: "noopener noreferrer", target: "_blank" }
                        : {})}
                    >
                      {link.label}
                    </Link>
                    {link.disclosure ? (
                      <span className="v2-chrome__pill" title={link.disclosure}>
                        {link.disclosure}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="v2-chrome__footer-base">
          <p className="v2-chrome__footer-copy">
            © {year} MyNoosaHeads. {region}. All rights reserved.
          </p>
          <p className="v2-chrome__footer-copy">
            Built honestly. Sources linked on every page.
          </p>
        </div>
      </div>
    </footer>
  );
}
