/**
 * <AdProviderScript /> — the advertising loader.
 *
 * Contract: no props.
 *
 * Loads adsbygoogle.js ONLY when a valid NEXT_PUBLIC_ADSENSE_CLIENT_ID is
 * configured. With no client id the component renders null, so no advertising
 * script and no advertising cookie ever reaches the browser — which is what
 * /privacy says when advertising is off.
 *
 * Server component: safe to render from a layout or a page.
 */

import Script from "next/script";

import { getAdClientId, getAdsenseScriptSrc } from "../../lib/ads";

export function AdProviderScript() {
  const src = getAdsenseScriptSrc(getAdClientId());
  if (!src) return null;

  return (
    <Script
      id="adsense-loader"
      src={src}
      strategy="afterInteractive"
      async
      crossOrigin="anonymous"
    />
  );
}
