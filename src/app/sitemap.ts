// Sitemap for mynoosaheads.com. Next.js serves this at /sitemap.xml.
//
// Lists every public route that should be indexed. Edit this list when a
// route is added or removed. The canonical host is the live deployment.

import type { MetadataRoute } from "next";

const SITE_URL = "https://mynoosaheads.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const lastModified = now.toISOString();

  return [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "daily", priority: 1.0 },
    {
      url: `${SITE_URL}/surf-and-weather`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/noosa-national-park`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/accommodation`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/things-to-do`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/fishing-reports`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/boats-and-watercraft`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/travel-and-transport`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/webcams`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    // The five hubs the main navigation points at.
    { url: `${SITE_URL}/stay`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/see-do`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    {
      url: `${SITE_URL}/destinations`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/whats-on`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.8,
    },
    { url: `${SITE_URL}/plan`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/about`, lastModified, changeFrequency: "monthly", priority: 0.5 },
    {
      url: `${SITE_URL}/hello-noosa`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    { url: `${SITE_URL}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/contact`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
