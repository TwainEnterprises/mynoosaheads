import type { Metadata } from "next";
import { Fraunces, Inter, Caveat } from "next/font/google";
/*
 * MSN-3101 REWORK (Victor B1) — the Vercel Web Analytics tracker is NOT
 * shipped. It was never live on production, so promoting this build would
 * have put a new third-party tracker on the public site for the first time,
 * undisclosed, and in tension with the site's own published /privacy page
 * ("We do not set any first-party analytics or advertising cookies ... We
 * do not use ... any third-party tracking pixels"). New third-party
 * integrations are a reserved Chairman decision, so the tracker is removed
 * rather than shipped. No substitute tracker, no cookie banner, no consent
 * mechanism — the released site sets no analytics at all, which is what the
 * privacy page already says.
 */
import "./globals.css";
/**
 * MSN-3101 phase 1 — v2 shared site chrome (header, nav, footer).
 * Imported here so the chrome stylesheet loads on EVERY route. It is fully
 * namespaced under .v2-chrome (see the file header), so it cannot leak into
 * the legacy page bodies that phases 2-4 still own.
 *
 * MSN-3200: the v2 chrome stylesheet stays imported because
 * src/components/ui/NavBar.tsx still renders .v2-chrome markup on the
 * style guide. The live header and footer are now v3 (below).
 */
import "./v2-chrome.css";
/**
 * MSN-3200 v3 — the visitnoosa-style chrome + page system. Every selector
 * in this file is prefixed .v3-, so it is additive to the routes other
 * lanes own.
 */
import "./v3-chrome.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AdProviderScript } from "@/components/monetisation";
import { SITE, FOOTER_DISCLOSURE } from "@/data/site";

/**
 * Root layout — Sprint 1.3.
 *
 * Typography stack: Fraunces (display), Inter (body), Caveat (accent).
 * Each font is configured with display: "swap" so the page never FOITs.
 * All fonts are SIL OFL 1.1 and loaded via next/font (self-hosted at
 * build time).
 *
 * Locale is en-AU. Robots are index/follow on the production hostname —
 * Sprint 1.3 is content-complete enough to be indexed; we let the
 * Search Console verification sit under TSK-2957-04.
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
    "An independent, sourced, slow-guide field manual for Noosa Heads — surf, weather, the national park, accommodation, fishing, boats, travel and webcams. Built slowly on the Sunshine Coast.",
  applicationName: SITE.brand,
  authors: [{ name: SITE.brand }],
  generator: "Next.js",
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
    description:
      "An independent, sourced, slow-guide field manual for Noosa Heads.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.brand} — ${SITE.tagline}`,
    description: "An independent, sourced, slow-guide field manual for Noosa Heads.",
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
  // MSN-2959 r2 — pure white surface (was #FBF6E9 warm parchment).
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
        {/*
         * MSN-3200 — the advertising loader. It renders null unless a valid
         * NEXT_PUBLIC_ADSENSE_CLIENT_ID is configured, so with advertising
         * off no advertising script and no advertising cookie ever reaches
         * the browser, which is what /privacy says.
         */}
        <AdProviderScript />
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        {/*
         * MSN-2959 / TSK-2959-FIX-3: explicitly wire FOOTER_DISCLOSURE
         * into <SiteFooter /> at the root-layout layer. This is the
         * single source of truth — any edit to `src/data/site.ts`
         * FOOTER_DISCLOSURE re-flows through here to the rendered
         * footer on every page.
         */}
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

