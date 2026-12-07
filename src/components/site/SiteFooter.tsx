/**
 * The site footer: paper, four columns of real links, the one-line affiliate
 * disclosure, the small print and the photography credit note.
 */

import Link from "next/link";

import { FOOTER_COLUMNS } from "@/data/nav";
import { SITE } from "@/data/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="page">
        <div className="site-footer__top">
          <Link className="site-header__brand" href="/" aria-label={`${SITE.brand}, home`}>
            <svg
              className="site-header__mark"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M2 15c4 0 5-7 10-7s5 5 10 5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path d="M2 20h20" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <span className="type-h2">{SITE.brand}</span>
          </Link>
          <p className="type-b3">Independent. Written in Noosa Heads.</p>
        </div>

        <div className="site-footer__columns">
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.heading} className="site-footer__column">
              <p className="site-footer__heading type-l1">{column.heading}</p>
              <ul className="site-footer__links">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link className="site-footer__link type-b3" href={link.href}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="site-footer__disclosure type-b3">
          Some links on this site are affiliate links: we may earn a commission
          at no extra cost to you, and it does not change the price you pay.{" "}
          <Link href="/privacy">Read our privacy policy</Link>.
        </p>

        <div className="site-footer__small">
          <span className="type-c2">
            © {year} {SITE.brand}
          </span>
          <span className="type-c2">{SITE.region}</span>
        </div>

        <p className="site-footer__credits type-c2">
          Photographs: Wikimedia Commons contributors. Every photograph on this
          site names its photographer and its licence under the image.
        </p>
      </div>
    </footer>
  );
}
