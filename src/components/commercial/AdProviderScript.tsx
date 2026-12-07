/**
 * The advertising script loader.
 *
 * It loads nothing at all unless an AdSense client id is configured, so the
 * default build serves no third-party script and the privacy page is true.
 */
import Script from "next/script";
import { getAdClientId } from "@/data/commercial";

export function AdProviderScript() {
  const client = getAdClientId();
  if (!client) return null;
  return (
    <Script
      id="adsense-loader"
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`}
      strategy="afterInteractive"
    />
  );
}
