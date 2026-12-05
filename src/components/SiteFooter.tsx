/**
 * SiteFooter — paper, four columns of real links, one line of disclosure.
 *
 * MSN-3200 pass 3: the sixth and seventh columns repeated authorities the
 * pages already name, and the two disclosure paragraphs restated each
 * other. What is left is the links that matter, one sentence of
 * disclosure with the /privacy link, and the small print.
 *
 * The disclosure block carries id="affiliate-disclosure" so the anchor
 * still resolves.
 *
 * Props stay compatible with the wiring in layout.tsx (columns / region /
 * copyrightYear / complianceBand); all are optional and default to the
 * canonical data.
 */

import Link from "next/link";

import { AdSlot } from "@/components/monetisation";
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
              The surf, the park, the river towns and the hills.
            </p>
            <p className="v3-footer__tagline">
              <a className="v3-footer__link" href={"mailto:" + SITE.email}>
                {SITE.email}
              </a>
            </p>
          </div>

          <div className="v3-footer__disclosure" id="affiliate-disclosure">
            <p className="v3-footer__disclosure-text">
              No affiliate agreement yet, so no link here earns us a
              commission — you pay the operator’s price.{" "}
              <Link href="/privacy" className="v3-footer__link">
                Privacy policy
              </Link>
            </p>
          </div>
        </div>

        <div className="v3-footer__cols">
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
        </div>
      </div>
    </footer>
  );
}
