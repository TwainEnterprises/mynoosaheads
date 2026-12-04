/**
 * SiteHeader — a wordmark, the sections, and one button.
 *
 * A server component. All interactive state lives in <MegaMenu />; the
 * navigation model comes from src/data/navigation.ts.
 *
 * There is no phone number anywhere in the header: this site publishes no
 * telephone line, and the contact address from src/data/site.ts is the only
 * way to reach us.
 */

import Link from "next/link";

import { SITE } from "@/data/site";
import { HEADER_CTA, MEGA_MENU, QUICK_FIND, UTILITY_BAR } from "@/data/navigation";
import { MegaMenu } from "@/components/ui/v3";

export function SiteHeader() {
  return (
    <header className="v3-chrome v3-chrome--header">
      <div className="v3-container v3-bar">
        <Link href="/" className="v3-wordmark" aria-label={SITE.brand + " — home"}>
          <span className="v3-wordmark__name">{SITE.brand}</span>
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
