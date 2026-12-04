/**
 * SiteHeader — MSN-3200 v3 chrome.
 *
 * Two rows: a sticky utility strip (live-conditions links, the contact
 * address and the plan CTA), then the wordmark row with the grouped mega
 * menu, the section finder and the primary CTA.
 *
 * This is a server component. All interactive state lives in
 * <MegaMenu /> (src/components/ui/v3/MegaMenu.tsx); the navigation model
 * comes from src/data/navigation.ts.
 *
 * There is no phone number in the utility strip: this site publishes no
 * telephone line, and the brief's "phone" slot is filled with the real
 * contact address from src/data/site.ts instead of an invented number.
 */

import { Fragment } from "react";
import Link from "next/link";

import { SITE } from "@/data/site";
import { HEADER_CTA, MEGA_MENU, QUICK_FIND, UTILITY_BAR } from "@/data/navigation";
import { MegaMenu } from "@/components/ui/v3";

export function SiteHeader() {
  return (
    <header className="v3-chrome v3-chrome--header">
      {/* ── Utility strip ─────────────────────────────────────────────── */}
      <div className="v3-utility">
        <div className="v3-container v3-utility__inner">
          <div className="v3-utility__group">
            {UTILITY_BAR.links.map((link, index) => (
              <Fragment key={link.href}>
                {index > 0 ? (
                  <span className="v3-utility__divider" aria-hidden="true" />
                ) : null}
                <Link href={link.href} className="v3-utility__link">
                  {link.label}
                </Link>
              </Fragment>
            ))}
          </div>

          <div className="v3-utility__group">
            <a
              href={"mailto:" + SITE.email}
              className="v3-utility__link v3-utility__hide-sm"
            >
              {SITE.email}
            </a>
            <Link href={UTILITY_BAR.cta.href} className="v3-utility__cta">
              {UTILITY_BAR.cta.label}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* ── Wordmark + mega menu ──────────────────────────────────────── */}
      <div className="v3-container v3-bar">
        <Link href="/" className="v3-wordmark" aria-label={SITE.brand + " — home"}>
          <span className="v3-wordmark__name">
            My Noosa <em>Heads</em>
          </span>
          <span className="v3-wordmark__tag">{SITE.tagline}</span>
        </Link>

        <MegaMenu
          groups={MEGA_MENU}
          findItems={QUICK_FIND}
          cta={HEADER_CTA}
          utilityLinks={[...UTILITY_BAR.links]}
          contactEmail={SITE.email}
        />
      </div>
    </header>
  );
}

