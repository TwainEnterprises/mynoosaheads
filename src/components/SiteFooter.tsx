/**
 * SiteFooter — paper, columns of real links, one line of disclosure.
 *
 * The disclosure block carries id="affiliate-disclosure", the anchor the
 * Legal column links to, and renders both the short affiliate disclosure
 * and the longer statement. Both are visible on every page.
 *
 * Props stay compatible with the wiring in layout.tsx (columns / region /
 * copyrightYear / complianceBand); all are optional and default to the
 * canonical data.
 */

import Link from "next/link";

import { AdSlot } from "@/components/monetisation";
import { AFFILIATE_DISCLOSURE } from "@/data/monetisation";
import { FOOTER_EXPLORE } from "@/data/navigation";
import { FOOTER_DISCLOSURE, SITE } from "@/data/site";

export type SiteFooterLink = {
  label: string;
  href: string;
  external?: boolean;
  disclosure?: string;
};

export type SiteFooterColumn = {
  heading: string;
  links: SiteFooterLink[];
};

export type SiteFooterProps = {
  columns?: SiteFooterColumn[];
  region?: string;
  copyrightYear?: number;
  complianceBand?: string;
};

export function SiteFooter(props: SiteFooterProps = {}) {
  const columns: SiteFooterColumn[] =
    props.columns ??
    FOOTER_DISCLOSURE.columns.map((column) => ({
      heading: column.heading,
      links: column.links.map((link) => ({ ...link })) as SiteFooterLink[],
    }));
  const region = props.region ?? FOOTER_DISCLOSURE.region;
  const copyrightYear = props.copyrightYear ?? FOOTER_DISCLOSURE.copyrightYear;
  const complianceBand = props.complianceBand ?? FOOTER_DISCLOSURE.complianceBand;

  return (
    <footer className="v3-chrome v3-chrome--footer">
      {/* Reserved advertising band — renders nothing while ads are off. */}
      <div className="v3-ad-band v3-ad-band--plain">
        <div className="v3-container">
          <AdSlot slot="footer-leaderboard" />
        </div>
      </div>

      <div className="v3-container v3-footer">
        <div className="v3-footer__top">
          <div>
            <p className="v3-footer__brandname">{SITE.brand}</p>
            <p className="v3-footer__tagline">
              We write about Noosa Heads and the shire around it: the surf, the
              national park on the point, the river towns, and the hinterland
              half an hour inland. Everything here is checked against a public
              source, and we say so when we don’t know something.
            </p>
            <p className="v3-footer__tagline">
              <a className="v3-footer__link" href={"mailto:" + SITE.email}>
                {SITE.email}
              </a>
            </p>
          </div>

          <div className="v3-footer__disclosure" id="affiliate-disclosure">
            <p className="v3-footer__disclosure-title">How we make money</p>
            <p className="v3-footer__disclosure-text">{AFFILIATE_DISCLOSURE}</p>
            <p className="v3-footer__disclosure-text">{complianceBand}</p>
          </div>
        </div>

        <div className="v3-footer__cols">
          <div>
            <p className="v3-footer__colheading">Explore</p>
            <ul className="v3-footer__list">
              {FOOTER_EXPLORE.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="v3-footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {columns.map((column) => (
            <div key={column.heading}>
              <p className="v3-footer__colheading">{column.heading}</p>
              <ul className="v3-footer__list">
                {column.links.map((link) => {
                  const external = link.external || /^https?:/i.test(link.href);
                  const anchor = link.href.startsWith("#");

                  return (
                    <li key={column.heading + link.href + link.label}>
                      {external ? (
                        <a
                          href={link.href}
                          className="v3-footer__link"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={link.label + " (opens in a new tab)"}
                        >
                          {link.label}
                        </a>
                      ) : anchor ? (
                        <a href={link.href} className="v3-footer__link">
                          {link.label}
                        </a>
                      ) : (
                        <Link href={link.href} className="v3-footer__link">
                          {link.label}
                        </Link>
                      )}
                      {link.disclosure ? (
                        <span className="v3-footer__pill">{link.disclosure}</span>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="v3-footer__legal">
          <p className="v3-footer__copy">
            © {copyrightYear} {SITE.brand}. {region}. Not affiliated with
            Tourism Noosa or Noosa Shire Council.
          </p>
          <ul className="v3-footer__legal-links">
            <li>
              <Link href="/privacy" className="v3-footer__link">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="v3-footer__link">
                Terms
              </Link>
            </li>
            <li>
              <Link href="/about" className="v3-footer__link">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="v3-footer__link">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
