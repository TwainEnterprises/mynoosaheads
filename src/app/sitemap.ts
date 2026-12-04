// src/app/sitemap.ts
// Auto-generated sitemap for mynoosaheads.com. Next.js 14 App Router
// serves this at /sitemap.xml. See:
//   https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap
//
// Sprint 1.4 (TSK-2957-04) — operational baseline. Lists every public
// route that should be indexed. Edit this list when new pages ship.

import type { MetadataRoute } from "next";

// MSN-3101: canonical host corrected from noosa-site-v2.vercel.app (a
// different deployment that 301s to mynoosaheads.twainent.workers.dev) to
// the live Vercel deployment.
const SITE_URL = "https://mynoosaheads.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const lastModified = now.toISOString();

  return [
    // Homepage — daily update
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "daily", priority: 1.0 },
    // Category pages — weekly update
    { url: `${SITE_URL}/surf-and-weather`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/noosa-national-park`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/accommodation`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/things-to-do`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/fishing-reports`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/boats-and-watercraft`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/travel-and-transport`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/webcams`, lastModified, changeFrequency: "weekly", priority: 0.7 },
    // MSN-3200 v3 rework — information-architecture hubs (victor lane).
    // These are the five routes the mega-menu points at: Destinations /
    // Stay / See & Do / Plan / What's On.
    { url: `${SITE_URL}/stay`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/see-do`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/destinations`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/whats-on`, lastModified, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/plan`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    // Editorial / legal — yearly
    { url: `${SITE_URL}/about`, lastModified, changeFrequency: "monthly", priority: 0.5 },
    // MSN-3101: /hello-noosa was missing from the sitemap.
    { url: `${SITE_URL}/hello-noosa`, lastModified, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE_URL}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/contact`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
