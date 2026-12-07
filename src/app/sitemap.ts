// Sitemap for mynoosaheads.com. Next.js serves this at /sitemap.xml.
//
// The hub routes come from the build contract; the child routes of /plan and
// /whats-on are generated from the data modules that own them, so a page
// cannot be listed here without existing in the build.
//
// The child routes of /destinations, /stay, /see-do, /eat-drink and /guides
// belong to the lanes that own those sections and are added there.

import type { MetadataRoute } from "next";

import { EVENT_SLUGS, RECURRING_SLUG } from "@/data/events";
import { PRACTICAL_SLUGS } from "@/data/practical";
import { SITE } from "@/data/site";

const SITE_URL = SITE.productionUrl;

/** The date the editorial pages were last checked by a person. */
const CHECKED = "2026-12-05";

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

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const live = now.toISOString();

  const hubs: MetadataRoute.Sitemap = STATIC.map((entry) => ({
    url: `${SITE_URL}${entry.path}`,
    lastModified: entry.path === "/surf-and-weather" || entry.path === "/fishing" ? live : CHECKED,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));

  const practical: MetadataRoute.Sitemap = PRACTICAL_SLUGS.map((slug) => ({
    url: `${SITE_URL}/plan/${slug}`,
    lastModified: CHECKED,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const events: MetadataRoute.Sitemap = [...EVENT_SLUGS, RECURRING_SLUG].map((slug) => ({
    url: `${SITE_URL}/whats-on/${slug}`,
    lastModified: CHECKED,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...hubs, ...practical, ...events];
}
