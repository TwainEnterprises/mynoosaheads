// Robots.txt. Allows indexing on production; blocks /api/ and /_next/.
// The sitemap is declared for crawlers.

import type { MetadataRoute } from "next";

const SITE_URL = "https://mynoosaheads.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/" ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
