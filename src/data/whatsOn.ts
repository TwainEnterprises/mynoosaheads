/**
 * MSN-3200 v3 rework — /whats-on content module.
 *
 * OWNER: victor (content-pages lane). Pages import from here; nothing else
 * edits it.
 *
 * THE RULE FOR THIS PAGE: we publish the *shape* of the calendar — which
 * events exist, roughly when they fall, and who runs them — and we never
 * publish a date, a price, a start time or a ticket link as if it were
 * current. Events move, cancel, sell out and change hands. The organiser is
 * the only authority, so every card on the page carries a link to it and the
 * page says so in plain language.
 *
 * Timing notes below are the pattern observed on 2026-12-04 from the
 * organisers' own sites and Visit Noosa's events pages. They are descriptive,
 * not a schedule.
 */

import { CATEGORY_PHOTOS, type WikimediaPhoto } from "@/data/photos";

export type SourceLink = { label: string; href: string };

export type SignatureEvent = {
  id: string;
  name: string;
  /** The pattern, not a date. Always phrased so it cannot be read as a booking. */
  usualTiming: string;
  what: string;
  /** Where the organiser publishes the real dates. */
  verify: SourceLink;
};

export type Market = {
  id: string;
  name: string;
  /** Recurrence only — day of week or which weekend of the month. */
  when: string;
  where: string;
  verify: SourceLink;
};

export type GuideLink = {
  id: string;
  title: string;
  body: string;
  href: SourceLink;
};

const thingsToDo = CATEGORY_PHOTOS["things-to-do"];
const surf = CATEGORY_PHOTOS["surf-and-weather"];
const fishing = CATEGORY_PHOTOS["fishing-reports"];

export const WHATS_ON_HERO: WikimediaPhoto = thingsToDo.inline[2];

export const WHATS_ON_INTRO = {
  eyebrow: "What’s on · Noosa",
  title: "Events, markets and school holidays",
  standfirst:
    "Noosa’s calendar has a rhythm rather than a schedule: a surf festival at the end of summer, a food festival in winter, a triathlon in spring, and markets every weekend of the year. Here is what exists, when it usually falls, and who to ask.",
  paragraphs: [
    "This page deliberately does not publish dates. Event dates change every year, some events skip a year, and a page that looks authoritative and is six months stale is worse than no page at all. What we can tell you reliably is the pattern — and the one link that will have the real answer when you are planning.",
    "The rule for everything below: confirm with the organiser. If the organiser’s site and a third-party listing disagree, the organiser is right.",
  ],
  jumpLabel: "Jump to a part of the calendar",
} as const;

export const SIGNATURE_EVENTS: SignatureEvent[] = [
  {
    id: "noosa-triathlon",
    name: "Noosa Triathlon",
    usualTiming: "Late October to early November",
    what:
      "A multi-day triathlon festival based in Noosa, and one of the biggest events on the Australian calendar. It takes over the roads and the bay for the week, so if you are travelling then, plan for it.",
    verify: {
      label: "Visit Noosa — Noosa Triathlon",
      href: "https://www.visitnoosa.com.au/events/noosa-triathlon-2",
    },
  },
  {
    id: "festival-of-surfing",
    name: "Noosa Festival of Surfing",
    usualTiming: "Late February into early March",
    what:
      "Ten days of longboard surfing, surf culture and beach events at the point. It is a festival rather than a competition, and the beach gets busy.",
    verify: {
      label: "Visit Noosa — Noosa Festival of Surfing",
      href: "https://www.visitnoosa.com.au/events/noosa-festival-of-surfing",
    },
  },
  {
    id: "food-and-wine",
    name: "Noosa Food & Wine Festival",
    usualTiming: "June",
    what:
      "A multi-day food and wine festival across the shire, with a main hub and satellite events. It has run for more than twenty years and is the biggest food event on the calendar.",
    verify: {
      label: "Noosa Food & Wine Festival (organiser)",
      href: "https://noosafoodandwine.com.au/",
    },
  },
  {
    id: "noosa-alive",
    name: "NOOSA alive!",
    usualTiming: "Mid-year — recent editions have run in July",
    what:
      "A ten-day festival of music, theatre and performance spread across the shire. The festival publishes its own program and its own dates, and they are the only ones worth trusting.",
    verify: {
      label: "NOOSA alive! (festival)",
      href: "https://www.noosaalive.com.au/",
    },
  },
  {
    id: "noosa-ultra-trail",
    name: "Noosa Ultra-Trail",
    usualTiming: "March",
    what:
      "A trail-running event on the shire’s trails, from the coast into the hinterland. Distances vary by year — check the event page for what is on offer.",
    verify: {
      label: "Visit Noosa — Noosa Ultra-Trail",
      href: "https://www.visitnoosa.com.au/events/noosa-ultra-trail",
    },
  },
  {
    id: "noosa-enduro",
    name: "Noosa Enduro",
    usualTiming: "June",
    what:
      "A gravel and mountain-biking festival in the Noosa hinterland, on the trail network behind the beaches. Entries open well ahead and close.",
    verify: {
      label: "Noosa Enduro (organiser)",
      href: "https://noosaenduro.com.au/",
    },
  },
  {
    id: "noosa-summer-swim",
    name: "Noosa Summer Swim",
    usualTiming: "February",
    what:
      "An open-water swimming festival in the bay. Distances and entry arrangements are set by the organiser each year.",
    verify: {
      label: "Visit Noosa — Noosa Summer Swim",
      href: "https://www.visitnoosa.com.au/events/noosa-summer-swim",
    },
  },
  {
    id: "noosa-country-show",
    name: "Noosa Country Show",
    usualTiming: "September, at the Pomona Showgrounds",
    what:
      "Two days of country show in the hinterland town of Pomona — the agricultural show that belongs to the shire rather than the beach.",
    verify: {
      label: "Noosa Show Society (organiser)",
      href: "https://www.noosashowsociety.org.au/",
    },
  },
  {
    id: "king-of-the-mountain",
    name: "Pomona King of the Mountain",
    usualTiming: "Annually — check the events calendar",
    what:
      "A mountain race up Mt Cooroora at Pomona, mentioned by Visit Noosa alongside the Pomona Country Markets. We could not source an organiser page, so treat the events calendar as the place to look.",
    verify: {
      label: "Visit Noosa — events calendar",
      href: "https://www.visitnoosa.com.au/noosa-events-calendar",
    },
  },
];

/**
 * Recurrence only. Start and finish times are deliberately omitted: they are
 * published by each market and they change.
 */
export const MARKETS: Market[] = [
  {
    id: "noosa-farmers-market",
    name: "Noosa Farmers Market",
    when: "Every Sunday",
    where: "Noosa AFL Club, Weyba Road, Noosaville",
    verify: {
      label: "Noosa Farmers Market (operator)",
      href: "https://noosafarmersmarket.com.au/",
    },
  },
  {
    id: "eumundi-markets",
    name: "Eumundi Markets (the original)",
    when: "Saturdays and Wednesdays",
    where: "Memorial Drive, Eumundi",
    verify: {
      label: "Visit Noosa — Markets",
      href: "https://www.visitnoosa.com.au/markets",
    },
  },
  {
    id: "eumundi-square",
    name: "Eumundi Square Markets",
    when: "Wednesdays and Saturdays (also Fridays)",
    where: "1–8 Napier Road, Eumundi",
    verify: {
      label: "Visit Noosa — Markets",
      href: "https://www.visitnoosa.com.au/markets",
    },
  },
  {
    id: "peregian-beach-markets",
    name: "Peregian Beach Markets",
    when: "First and third Sunday of the month",
    where: "Kingfisher Park, Kingfisher Parade, Peregian Beach",
    verify: {
      label: "Visit Noosa — Markets",
      href: "https://www.visitnoosa.com.au/markets",
    },
  },
  {
    id: "noosa-marina-markets",
    name: "Noosa Marina Markets",
    when: "Second and fourth Sunday of the month",
    where: "Noosa Marina, Parkyn Court, Tewantin",
    verify: {
      label: "Visit Noosa — Markets",
      href: "https://www.visitnoosa.com.au/markets",
    },
  },
  {
    id: "noosa-twilight-markets",
    name: "Noosa Twilight Markets",
    when: "First Saturday of the month, early evening",
    where: "Noosa Marina, Parkyn Court, Tewantin",
    verify: {
      label: "Visit Noosa — Markets",
      href: "https://www.visitnoosa.com.au/markets",
    },
  },
  {
    id: "kin-kin-creation-markets",
    name: "Kin Kin Creation Markets",
    when: "First Sunday of the month",
    where: "Main Street, Kin Kin",
    verify: {
      label: "Visit Noosa — Markets",
      href: "https://www.visitnoosa.com.au/markets",
    },
  },
  {
    id: "pomona-country-markets",
    name: "Pomona Country Markets",
    when: "Every Saturday",
    where: "Stan Topper Park, Pomona",
    verify: {
      label: "Visit Noosa — Markets",
      href: "https://www.visitnoosa.com.au/markets",
    },
  },
];

export const SEASONAL_GUIDES: GuideLink[] = [
  {
    id: "this-week",
    title: "This Week in Noosa",
    body:
      "Visit Noosa publishes a weekly round-up of what is on, updated on Tuesdays — live music, exhibitions, dinners and new openings. If you are already here, this is the page to open.",
    href: {
      label: "Visit Noosa — This Week in Noosa",
      href: "https://www.visitnoosa.com.au/this-week-in-noosa",
    },
  },
  {
    id: "events-calendar",
    title: "The Noosa events calendar",
    body:
      "The aggregated calendar of what is coming up across the shire. Use it to find things, then go to the organiser to confirm them.",
    href: {
      label: "Visit Noosa — events calendar",
      href: "https://www.visitnoosa.com.au/noosa-events-calendar",
    },
  },
  {
    id: "school-holiday-guides",
    title: "School-holiday guides",
    body:
      "Visit Noosa publishes seasonal guides — a festive-season guide and school-holiday guides — that collect what is on for families. The guides are PDFs, so check you are reading the current edition.",
    href: {
      label: "Visit Noosa — What’s on",
      href: "https://www.visitnoosa.com.au/whats-on",
    },
  },
  {
    id: "term-dates",
    title: "Queensland school term dates",
    body:
      "School-holiday dates are set by the Queensland Department of Education, not by the shire. They are also the single biggest driver of how busy Noosa is, so check them before you book.",
    href: {
      label: "Queensland Department of Education — future school dates",
      href: "https://education.qld.gov.au/about-us/calendar/future-dates",
    },
  },
];

export const VERIFY_BLOCK = {
  title: "Always verify with the organiser",
  paragraphs: [
    "Everything on this page is a pointer, not a booking. Dates move, events are cancelled, markets change their weekends, and ticket allocations close long before the event does. We would rather send you to the organiser than give you a date that might be wrong.",
    "Three habits will keep you out of trouble. Check the organiser’s own site rather than a listing or a social post. Check the day before if you are travelling for something specific. And if you are coming in a school-holiday week, assume everything is busier and book earlier than you think you need to.",
  ],
  links: [
    {
      label: "Visit Noosa — events calendar",
      href: "https://www.visitnoosa.com.au/noosa-events-calendar",
    },
    {
      label: "Visit Noosa — This Week in Noosa",
      href: "https://www.visitnoosa.com.au/this-week-in-noosa",
    },
    {
      label: "Visit Noosa — Markets",
      href: "https://www.visitnoosa.com.au/markets",
    },
  ] as SourceLink[],
} as const;

/** Section photographs — each captioned for what it actually shows. */
export const WHATS_ON_PHOTOS: { photo: WikimediaPhoto; note: string }[] = [
  {
    photo: surf.inline[0],
    note: "The surf festival is the late-summer fixture on the Noosa calendar.",
  },
  {
    photo: thingsToDo.inline[1],
    note: "The food festival is the winter fixture — and Hastings Street is its backdrop.",
  },
  {
    photo: fishing.inline[2],
    note: "School-holiday weeks are the busiest weeks of the year on the beach.",
  },
];

export const WHATS_ON_SOURCES: SourceLink[] = [
  { label: "Visit Noosa — What’s on", href: "https://www.visitnoosa.com.au/whats-on" },
  { label: "Visit Noosa — events calendar", href: "https://www.visitnoosa.com.au/noosa-events-calendar" },
  { label: "Visit Noosa — Markets", href: "https://www.visitnoosa.com.au/markets" },
  { label: "Noosa Food & Wine Festival (organiser)", href: "https://noosafoodandwine.com.au/" },
  { label: "NOOSA alive! (festival)", href: "https://www.noosaalive.com.au/" },
  { label: "Noosa Enduro (organiser)", href: "https://noosaenduro.com.au/" },
  { label: "Noosa Show Society (organiser)", href: "https://www.noosashowsociety.org.au/" },
  { label: "Noosa Farmers Market (operator)", href: "https://noosafarmersmarket.com.au/" },
  { label: "Queensland Department of Education — future school dates", href: "https://education.qld.gov.au/about-us/calendar/future-dates" },
];

export const WHATS_ON_RELATED: { label: string; href: string; description: string }[] = [
  { label: "See & do", href: "/see-do", description: "What to do on the days between events." },
  { label: "Destinations", href: "/destinations", description: "Where each village is, and what it suits." },
  { label: "Stay", href: "/stay", description: "Eight ways to sleep, and what to ask before you book." },
  { label: "Plan", href: "/plan", description: "Getting here, getting around and the practical FAQs." },
  { label: "Surf & weather", href: "/surf-and-weather", description: "Live swell, wind, tide and UV for beach days." },
];
