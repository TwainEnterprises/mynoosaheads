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
 * One line per entry: the page is a calendar in captions.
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

/** The towns the markets happen in. */
export const WHATS_ON_MARKET_PHOTOS: LibraryPhoto[] = [
  PHOTOS.market,
  PHOTOS.peregianShops,
  PHOTOS.sunshineClub,
];

export const WHATS_ON_STANDFIRST =
  "There are no dates here: dates move, and the official page holds the real answer.";

export const SIGNATURE_EVENTS: SignatureEvent[] = [
  {
    name: "Noosa Festival of Surfing",
    usualTiming: "Late February into early March",
    what: "Ten days of longboards and beach events at the point.",
    verify: {
      label: "Official page",
      href: "https://www.visitnoosa.com.au/events/noosa-festival-of-surfing",
    },
  },
  {
    name: "Noosa Ultra-Trail",
    usualTiming: "March",
    what: "Trail running from the coast into the hinterland.",
    verify: {
      label: "Official page",
      href: "https://www.visitnoosa.com.au/events/noosa-ultra-trail",
    },
  },
  {
    name: "Noosa Food & Wine Festival",
    usualTiming: "June",
    what: "The biggest food event on the calendar.",
    verify: {
      label: "Official page",
      href: "https://noosafoodandwine.com.au/",
    },
  },
  {
    name: "Noosa Enduro",
    usualTiming: "June",
    what: "Gravel and mountain biking on the trails behind the beaches.",
    verify: {
      label: "Official page",
      href: "https://noosaenduro.com.au/",
    },
  },
  {
    name: "NOOSA alive!",
    usualTiming: "Mid-year — recent editions have run in July",
    what: "Ten days of music, theatre and performance across the shire.",
    verify: {
      label: "Official page",
      href: "https://www.noosaalive.com.au/",
    },
  },
  {
    name: "Noosa Country Show",
    usualTiming: "September, at the Pomona Showgrounds",
    what: "Two days of country show in the hinterland town of Pomona.",
    verify: {
      label: "Official page",
      href: "https://www.noosashowsociety.org.au/",
    },
  },
  {
    name: "Noosa Triathlon",
    usualTiming: "Late October to early November",
    what: "It takes over the roads and the bay for the week.",
    verify: {
      label: "Official page",
      href: "https://www.visitnoosa.com.au/events/noosa-triathlon-2",
    },
  },
];

export const WHATS_ON_EVENT_NOTE = {
  text: "If the organiser’s site and a third-party listing disagree, the organiser is right.",
  by: "The editors",
};

export const MARKETS: Market[] = [
  {
    name: "Noosa Farmers Market",
    when: "Every Sunday morning",
    where: "Noosaville — check the operator’s site",
    verify: {
      label: "Official page",
      href: "https://noosafarmersmarket.com.au/",
    },
  },
  {
    name: "Eumundi Markets",
    when: "Saturdays and Wednesdays",
    where: "Memorial Drive, Eumundi",
    verify: {
      label: "Official page",
      href: "https://www.visitnoosa.com.au/markets",
    },
  },
  {
    name: "Peregian Beach Markets",
    when: "First and third Sunday of the month",
    where: "Kingfisher Park, Peregian Beach",
    verify: {
      label: "Official page",
      href: "https://www.visitnoosa.com.au/markets",
    },
  },
  {
    name: "Noosa Marina Markets",
    when: "Second and fourth Sunday of the month",
    where: "Noosa Marina, Tewantin",
    verify: {
      label: "Official page",
      href: "https://www.visitnoosa.com.au/markets",
    },
  },
  {
    name: "Noosa Twilight Markets",
    when: "First Saturday of the month, early evening",
    where: "Noosa Marina, Tewantin",
    verify: {
      label: "Official page",
      href: "https://www.visitnoosa.com.au/markets",
    },
  },
  {
    name: "Pomona Country Markets",
    when: "Every Saturday",
    where: "Stan Topper Park, Pomona",
    verify: {
      label: "Official page",
      href: "https://www.visitnoosa.com.au/markets",
    },
  },
  {
    name: "Kin Kin Creation Markets",
    when: "First Sunday of the month",
    where: "Main Street, Kin Kin",
    verify: {
      label: "Official page",
      href: "https://www.visitnoosa.com.au/markets",
    },
  },
];

export const WHATS_ON_LOOK: SourceLink[] = [
  {
    label: "This Week in Noosa",
    href: "https://www.visitnoosa.com.au/this-week-in-noosa",
  },
  {
    label: "The Noosa events calendar",
    href: "https://www.visitnoosa.com.au/noosa-events-calendar",
  },
  {
    label: "Queensland school dates",
    href: "https://education.qld.gov.au/about-us/calendar/future-dates",
  },
];

export const WHATS_ON_QUOTE = {
  text: "School-holiday dates are set by the Queensland Department of Education, and they decide how busy Noosa gets.",
  source: "My Noosa Heads",
};

export const WHATS_ON_RELATED: { label: string; href: string }[] = [
  { label: "See & do", href: "/see-do" },
  { label: "Destinations", href: "/destinations" },
  { label: "Stay", href: "/stay" },
  { label: "Plan", href: "/plan" },
];
