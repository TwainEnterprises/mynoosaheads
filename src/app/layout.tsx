import type { Metadata } from "next";
import { Fraunces, Inter, Caveat } from "next/font/google";

import "./globals.css";
import "./v2-chrome.css";
import "./v3-chrome.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AdProviderScript } from "@/components/monetisation";
import { SITE, FOOTER_DISCLOSURE } from "@/data/site";

/**
 * Root layout.
 *
 * Typography: Fraunces (display), Inter (body), Caveat (handwriting accent).
 * Each is configured with display: "swap" so the page never flashes.
 *
 * The advertising loader renders nothing unless a valid publisher id is
 * configured, so with advertising off no advertising script and no
 * advertising cookie reaches the browser — which is what /privacy says.
 */

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

const caveat = Caveat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-accent",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.productionUrl),
  title: {
    default: `${SITE.brand} — ${SITE.tagline}`,
    template: `%s · ${SITE.brand}`,
  },
  description:
    "A guide to Noosa Heads and the shire around it: the surf and weather, the national park on the point, the river towns, the hinterland, and where to stay.",
  applicationName: SITE.brand,
  authors: [{ name: SITE.brand }],
  keywords: [
    "Noosa",
    "Noosa Heads",
    "Queensland",
    "Sunshine Coast",
    "Australia",
    "surf report Noosa",
    "Noosa National Park",
    "Noosa travel guide",
  ],
  openGraph: {
    type: "website",
    locale: SITE.locale,
    siteName: SITE.brand,
    title: `${SITE.brand} — ${SITE.tagline}`,
    description: "A guide to Noosa Heads: the bay, the point, the river and the hills.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.brand} — ${SITE.tagline}`,
    description: "A guide to Noosa Heads: the bay, the point, the river and the hills.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFFFF",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-AU"
      className={`${fraunces.variable} ${inter.variable} ${caveat.variable}`}
    >
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <AdProviderScript />
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter
          columns={FOOTER_DISCLOSURE.columns.map((col) => ({
            heading: col.heading,
            links: [...col.links],
          }))}
          region={FOOTER_DISCLOSURE.region}
          copyrightYear={FOOTER_DISCLOSURE.copyrightYear}
          complianceBand={FOOTER_DISCLOSURE.complianceBand}
        />
      </body>
    </html>
  );
}
