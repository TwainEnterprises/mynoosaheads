// Robots.txt. Everything public is indexable; /api/ and /_next/ are not.
//
// The canonical host is the live deployment, and the sitemap is declared for
// crawlers. Nothing here blocks a page a reader can reach.

import type { MetadataRoute } from "next";

import { SITE } from "@/data/site";

const SITE_URL = SITE.productionUrl;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
