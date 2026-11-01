// src/app/robots.ts
// Robots.txt for mynoosaheads.com. Allows indexing on production;
// disallows /api/, /styleguide, /_next/. Sitemap declared for crawlers.

import type { MetadataRoute } from "next";

// MSN-3101: canonical host corrected from noosa-site-v2.vercel.app (a
// different deployment that 301s to mynoosaheads.twainent.workers.dev) to
// the live Vercel deployment.
const SITE_URL = "https://mynoosaheads.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/styleguide", "/_next/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
