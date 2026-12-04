/**
 * Content for the /whats-on hub.
 *
 * The rule for this page: we publish the shape of the calendar — which
 * events exist, roughly when they fall, and who runs them — and we never
 * publish a date, a price, a start time or a ticket link as if it were
 * current. Events move, cancel, sell out and change hands. The organiser is
 * the only authority, so every entry links to it.
 *
 * Photographs come from src/data/photo-library.ts only.
 */

import { PHOTOS, type LibraryPhoto } from "@/data/photo-library";

export type SourceLink = { label: string; href: string };

export type SignatureEvent = {
  name: string;
  /** The pattern, not a date. Phrased so it cannot be read as a booking. */
  usualTiming: string;
  what: string;
  verify: SourceLink;
};

export type Market = {
  name: string;
  /** Recurrence only — day of week or which weekend of the month. */
  when: string;
  where: string;
  verify: SourceLink;
};

export const WHATS_ON_HERO: LibraryPhoto = PHOTOS.hastingsLights;
export const WHATS_ON_VILLAGE_PHOTOS: [LibraryPhoto, LibraryPhoto] = [
  PHOTOS.peregianShops,
  PHOTOS.sunshineClub,
];

export const WHATS_ON_STANDFIRST: string[] = [
  "Noosa's calendar has a rhythm rather than a schedule: a surf festival at the end of summer, a food festival in winter, a triathlon in spring, and markets every weekend of the year.",
  "There are no dates on this page. Dates move, events skip a year, and a page that looks authoritative and is six months stale is worse than no page at all. What we can tell you is the pattern, and the one link that will have the real answer when you are planning.",
];

export const WHATS_ON_NO_DATES: string[] = [
  "Everything below is a pointer, not a booking. Dates move, events are cancelled, markets change their weekends, and ticket allocations close long before the event does. We would rather send you to the organiser than give you a date that might be wrong.",
  "Three habits keep you out of trouble. Read the organiser's own site rather than a listing or a social post. Check again the day before if you are travelling for something specific. And if you are coming in a school-holiday week, assume everything is busier and book earlier than you think you need to.",
];

export const WHATS_ON_NO_DATES_NOTE = {
  text: "If the organiser's site and a third-party listing disagree, the organiser is right. Every time.",
  by: "The editors",
};

export const SIGNATURE_EVENTS: SignatureEvent[] = [
  {
    name: "Noosa Festival of Surfing",
    usualTiming: "Late February into early March",
    what: "Ten days of longboard surfing and beach events at the point. It is a festival rather than a competition, and the beach gets busy.",
    verify: {
      label: "Visit Noosa — Noosa Festival of Surfing",
      href: "https://www.visitnoosa.com.au/events/noosa-festival-of-surfing",
    },
  },
  {
    name: "Noosa Ultra-Trail",
    usualTiming: "March",
    what: "A trail-running event on the shire's trails, from the coast into the hinterland. Distances vary by year.",
    verify: {
      label: "Visit Noosa — Noosa Ultra-Trail",
      href: "https://www.visitnoosa.com.au/events/noosa-ultra-trail",
    },
  },
  {
    name: "Noosa Food & Wine Festival",
    usualTiming: "June",
    what: "A multi-day food and wine festival across the shire, with a main hub and satellite events. The biggest food event on the calendar.",
    verify: {
      label: "Noosa Food & Wine Festival (organiser)",
      href: "https://noosafoodandwine.com.au/",
    },
  },
  {
    name: "Noosa Enduro",
    usualTiming: "June",
    what: "A gravel and mountain-biking festival on the trail network behind the beaches. Entries open well ahead, and they close.",
    verify: {
      label: "Noosa Enduro (organiser)",
      href: "https://noosaenduro.com.au/",
    },
  },
  {
    name: "NOOSA alive!",
    usualTiming: "Mid-year — recent editions have run in July",
    what: "A ten-day festival of music, theatre and performance spread across the shire. The festival publishes its own program, and it is the only one worth trusting.",
    verify: {
      label: "NOOSA alive! (festival)",
      href: "https://www.noosaalive.com.au/",
    },
  },
  {
    name: "Noosa Country Show",
    usualTiming: "September, at the Pomona Showgrounds",
    what: "Two days of country show in the hinterland town of Pomona — the agricultural show that belongs to the shire rather than the beach.",
    verify: {
      label: "Noosa Show Society (organiser)",
      href: "https://www.noosashowsociety.org.au/",
    },
  },
  {
    name: "Noosa Triathlon",
    usualTiming: "Late October to early November",
    what: "A multi-day triathlon festival based in Noosa, and one of the biggest events on the Australian calendar. It takes over the roads and the bay for the week, so plan for it if you are travelling then.",
    verify: {
      label: "Visit Noosa — Noosa Triathlon",
      href: "https://www.visitnoosa.com.au/events/noosa-triathlon-2",
    },
  },
];

export const MARKETS: Market[] = [
  {
    name: "Noosa Farmers Market",
    when: "Every Sunday morning",
    where: "Noosaville — the market's own site has the current location and times",
    verify: {
      label: "Noosa Farmers Market (operator)",
      href: "https://noosafarmersmarket.com.au/",
    },
  },
  {
    name: "Eumundi Markets",
    when: "Saturdays and Wednesdays",
    where: "Memorial Drive, Eumundi",
    verify: {
      label: "Visit Noosa — Markets",
      href: "https://www.visitnoosa.com.au/markets",
    },
  },
  {
    name: "Peregian Beach Markets",
    when: "First and third Sunday of the month",
    where: "Kingfisher Park, Peregian Beach",
    verify: {
      label: "Visit Noosa — Markets",
      href: "https://www.visitnoosa.com.au/markets",
    },
  },
  {
    name: "Noosa Marina Markets",
    when: "Second and fourth Sunday of the month",
    where: "Noosa Marina, Parkyn Court, Tewantin",
    verify: {
      label: "Visit Noosa — Markets",
      href: "https://www.visitnoosa.com.au/markets",
    },
  },
  {
    name: "Noosa Twilight Markets",
    when: "First Saturday of the month, early evening",
    where: "Noosa Marina, Parkyn Court, Tewantin",
    verify: {
      label: "Visit Noosa — Markets",
      href: "https://www.visitnoosa.com.au/markets",
    },
  },
  {
    name: "Pomona Country Markets",
    when: "Every Saturday",
    where: "Stan Topper Park, Pomona",
    verify: {
      label: "Visit Noosa — Markets",
      href: "https://www.visitnoosa.com.au/markets",
    },
  },
  {
    name: "Kin Kin Creation Markets",
    when: "First Sunday of the month",
    where: "Main Street, Kin Kin",
    verify: {
      label: "Visit Noosa — Markets",
      href: "https://www.visitnoosa.com.au/markets",
    },
  },
];

export const WHATS_ON_VILLAGE_NOTE =
  "The market villages: the shops behind Peregian Beach, and the surf club at Sunshine Beach. Neither is a market in itself — they are the towns the markets happen in.";

export const WHATS_ON_LOOK: SourceLink[] = [
  {
    label: "This Week in Noosa",
    href: "https://www.visitnoosa.com.au/this-week-in-noosa",
  },
  {
    label: "The Noosa events calendar",
    href: "https://www.visitnoosa.com.au/noosa-events-calendar",
  },
  { label: "Visit Noosa — What's on", href: "https://www.visitnoosa.com.au/whats-on" },
  { label: "Visit Noosa — Markets", href: "https://www.visitnoosa.com.au/markets" },
  {
    label: "Queensland Department of Education — future school dates",
    href: "https://education.qld.gov.au/about-us/calendar/future-dates",
  },
];

export const WHATS_ON_QUOTE = {
  text: "School-holiday dates are set by the Queensland Department of Education, not by the shire — and they are the single biggest driver of how busy Noosa gets.",
  source: "My Noosa Heads",
};

export const WHATS_ON_RELATED: { label: string; href: string; description: string }[] = [
  {
    label: "See & do",
    href: "/see-do",
    description: "What to do on the days between events.",
  },
  {
    label: "Destinations",
    href: "/destinations",
    description: "Where each village is, and what it suits.",
  },
  {
    label: "Stay",
    href: "/stay",
    description: "Where to sleep, and what to ask before you book.",
  },
  {
    label: "Plan",
    href: "/plan",
    description: "Getting here, getting around, and when to come.",
  },
];
