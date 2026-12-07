import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, Inter } from "next/font/google";

import "./globals.css";
import "./site.css";

import { SiteFooter, SiteHeader } from "@/components/site";
import { AdProviderScript } from "@/components/monetisation";
import { SITE } from "@/data/site";

/**
 * Root layout.
 *
 * Fraunces is the voice: it carries every headline, every sentence and every
 * caption, and it is loaded as a variable font with the optical-size axis so
 * the type can be set at the size it is read at. Inter is the interface —
 * navigation, labels, buttons, inputs. Caveat is the hand-written accent and
 * appears once a page at most.
 *
 * site.css is the whole v4 system. globals.css stays only for the Tailwind
 * layers and the legacy tokens other files still reference; every rule in
 * site.css is unlayered, so it wins over both.
 */

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
  weight: ["400", "500"],
});

const caveat = Caveat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-accent",
  weight: ["400"],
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
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F7F5F0",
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
        <SiteFooter />
      </body>
    </html>
  );
}
