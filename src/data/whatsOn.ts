/**
 * The What's On page copy: how the dated list works, and the recurring
 * markets page's own words.
 *
 * The events themselves live in `events.ts`. This file holds the sentences
 * around them, so a change to the calendar never means an edit to a page.
 *
 * House rules this file keeps:
 *   - an absolute date with a year, the organiser, the place, a check stamp
 *   - no prices, no ratings, no availability, no start times
 *   - recurring things never sit in the dated list
 */

import type { Source } from "@/data/events";

export type WhatsOnRule = { heading: string; body: string };

/** How the dated list is kept honest. Each entry is one sentence. */
export const WHATS_ON_RULES: WhatsOnRule[] = [
  {
    heading: "A date is a claim we can check",
    body: "Every date here was read from the organiser's own page or the official Noosa calendar on the day shown, and nothing else is meant by the stamp.",
  },
  {
    heading: "The organiser sets the price",
    body: "We hold no ticket prices, because a price copied into a guide is a price you cannot trust.",
  },
  {
    heading: "A market is not an event",
    body: "A weekly market has no date to go stale, so it lives on its own page and never sits in this list.",
  },
  {
    heading: "An old stamp removes the event",
    body: "An event leaves the list when its stamp is older than a fortnight, when the organiser cancels it, or when the organiser has published no date we can read.",
  },
];

/** Where the current answer lives, when it is not ours. */
export const WHATS_ON_ANSWERS: WhatsOnRule[] = [
  {
    heading: "The organiser's own page",
    body: "Every event links to it, and when the organiser and a listing disagree the organiser is right.",
  },
  {
    heading: "The official Noosa events calendar",
    body: "Visit Noosa publishes the shire's calendar, including the events we do not list here.",
  },
  {
    heading: "The Queensland school dates",
    body: "The Department of Education sets the holidays, and they decide how busy the shire is.",
  },
  {
    heading: "The markets page",
    body: "The recurring markets are on their own page, with the day each one runs and the operator that runs it.",
  },
];

export const WHATS_ON_SOURCES: Source[] = [
  {
    label: "Visit Noosa — events calendar",
    href: "https://www.visitnoosa.com.au/noosa-events-calendar",
  },
  { label: "Visit Noosa — markets", href: "https://www.visitnoosa.com.au/markets" },
  {
    label: "Queensland Department of Education — future school dates",
    href: "https://education.qld.gov.au/about-us/calendar/future-dates",
  },
];

/** The standfirst and the lede of the dated page. */
export const WHATS_ON_STANDFIRST =
  "Eight dates, each with a year, an organiser and the day we checked it. The markets are on their own page.";

export const WHATS_ON_LEDE =
  "Every event here carries an absolute date with a year, the name of the organiser, and the date a person last checked it. We publish no prices, no ratings and no availability, because each of those belongs to the organiser and changes between editions.";

/** The markets page. */
export const MARKETS_STANDFIRST =
  "Eight markets that run to a pattern rather than a date, each linked to the operator that runs it.";

export const MARKETS_LEDE =
  "A market has no date to go stale, so it never sits in the dated list. This page holds the pattern instead: the day each market runs, the place, and the operator. We publish no opening hours and no stall fees, because the operator publishes both and the hours change between seasons more often than the day does.";

export const MARKETS_RULES: WhatsOnRule[] = [
  {
    heading: "The operator holds the hours",
    body: "The day is the stable part. The hours move between seasons, so the operator's page is the one to read.",
  },
  {
    heading: "The recurrences were read, not remembered",
    body: "Each one came from the official Noosa markets listing or the operator's own page on the date shown.",
  },
  {
    heading: "If a market has moved, the operator is right",
    body: "Send us the page address and we will correct the row rather than the reply.",
  },
];
