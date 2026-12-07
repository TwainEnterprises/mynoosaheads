// Sitemap for mynoosaheads.com. Next.js serves this at /sitemap.xml.
//
// The hub routes come from the build contract; the child routes are generated
// from the modules that own them, so a page cannot be listed here without
// existing in the build.
//
// The stay section has no child routes: its types are facets on /stay
// (/stay?type=apartments), and a facet is a query parameter rather than a
// canonical URL, so it is deliberately absent.

import type { MetadataRoute } from "next";

import { EVENT_SLUGS, RECURRING_SLUG } from "@/data/events";
import { GUIDE_SLUGS } from "@/data/guides";
import { PLACE_SLUGS } from "@/data/places";
import { PRACTICAL_SLUGS } from "@/data/practical";
import { SITE } from "@/data/site";

const SITE_URL = SITE.productionUrl;

/** The date the editorial pages were last checked by a person. */
const CHECKED = "2026-12-05";

/** The date the see-and-do, eat-and-drink and guide pages were last checked. */
const CHECKED_NEW = "2026-12-07";

/**
 * The second level of the navigation, mirrored from src/data/nav.ts.
 *
 * These two lists are written out rather than imported because a page file may
 * only export the names Next.js allows, and the slugs live in the route's own
 * module. If the navigation changes, this list changes in the same commit.
 */
const ACTIVITY_SLUGS = [
  "beaches",
  "national-park",
  "walks",
  "water",
  "surf",
  "fishing",
  "with-kids",
  "rainy-day",
];

const EATING_SLUGS = [
  "hastings-street",
  "noosa-junction",
  "noosaville",
  "coffee-and-breakfast",
];

type Entry = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
  lastModified?: string;
};

const STATIC: Entry[] = [
  { path: "/", changeFrequency: "daily", priority: 1 },
  { path: "/destinations", changeFrequency: "weekly", priority: 0.9 },
  { path: "/stay", changeFrequency: "weekly", priority: 0.9 },
  { path: "/see-do", changeFrequency: "weekly", priority: 0.9 },
  { path: "/eat-drink", changeFrequency: "weekly", priority: 0.8 },
  { path: "/guides", changeFrequency: "weekly", priority: 0.8 },
  { path: "/whats-on", changeFrequency: "daily", priority: 0.9 },
  { path: "/plan", changeFrequency: "weekly", priority: 0.8 },
  { path: "/surf-and-weather", changeFrequency: "hourly", priority: 0.9 },
  { path: "/fishing", changeFrequency: "hourly", priority: 0.8 },
  { path: "/about", changeFrequency: "monthly", priority: 0.5 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.3 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
];

function children(
  prefix: string,
  slugs: string[],
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
  priority: number,
  lastModified: string,
): MetadataRoute.Sitemap {
  return slugs.map((slug) => ({
    url: `${SITE_URL}${prefix}/${slug}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const live = now.toISOString();

  const hubs: MetadataRoute.Sitemap = STATIC.map((entry) => ({
    url: `${SITE_URL}${entry.path}`,
    lastModified:
      entry.path === "/surf-and-weather" || entry.path === "/fishing"
        ? live
        : entry.path === "/see-do" || entry.path === "/eat-drink" || entry.path === "/guides"
          ? CHECKED_NEW
          : CHECKED,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));

  const places = children("/destinations", PLACE_SLUGS, "monthly", 0.8, CHECKED);
  const activities = children("/see-do", ACTIVITY_SLUGS, "monthly", 0.8, CHECKED_NEW);
  const eating = children("/eat-drink", EATING_SLUGS, "monthly", 0.7, CHECKED_NEW);
  const guides = children("/guides", GUIDE_SLUGS, "monthly", 0.7, CHECKED_NEW);

  const practical = children("/plan", PRACTICAL_SLUGS, "monthly", 0.7, CHECKED);
  const events = children("/whats-on", [...EVENT_SLUGS, RECURRING_SLUG], "weekly", 0.7, CHECKED);

  return [...hubs, ...places, ...activities, ...eating, ...guides, ...practical, ...events];
}
