/**
 * Content for the /plan hub.
 *
 * Everything here is either a durable fact about how Noosa works, taken from
 * a government body or the official tourism authority, or a pointer to the
 * place that holds the live answer. No fares, no timetables, no permit fees,
 * no phone numbers, no opening hours.
 *
 * Photographs come from src/data/photo-library.ts only.
 * One line per entry. The page is photographs, captions and short lists.
 */

import { PHOTOS, type LibraryPhoto } from "@/data/photo-library";

export type SourceLink = { label: string; href: string };

export type Faq = { q: string; a: string; source: SourceLink };

export type Season = { name: string; body: string };

export const PLAN_HERO: LibraryPhoto = PHOTOS.riverBoats;
export const PLAN_DUSK_PHOTO: LibraryPhoto = PHOTOS.sunset;

/** The coast you can only walk to. */
export const PLAN_WALK_PHOTOS: LibraryPhoto[] = [
  PHOTOS.walkway,
  PHOTOS.wildCoast,
  PHOTOS.coastCliffs,
];

export const PLAN_STANDFIRST =
  "Where a fare or a timetable would sit, we link the authority that publishes it.";

export const PLAN_HERE: string[] = [
  "By air: Sunshine Coast Airport is a short drive south; Brisbane is the bigger gateway.",
  "By road: about ninety minutes north of Brisbane on the Bruce Highway, turning off at Eumundi.",
  "By rail: Queensland Rail stops at Nambour and Cooroy, and buses connect to Noosa.",
];

export const PLAN_HERE_NOTE = {
  text: "The Eumundi turn-off is the one to know. Miss it and you are on the highway to Gympie.",
  by: "The editors",
};

export const PLAN_AROUND: string[] = [
  "Buses: Translink runs the Sunshine Coast network, and Queensland fares are a flat 50 cents a journey.",
  "The ferry: the Noosa Ferry runs between the marina at Tewantin and Hastings Street.",
  "Parking: on-street parking on Hastings Street is minimal and time-limited.",
];

export const PLAN_SEASONS: Season[] = [
  {
    name: "Low season",
    body: "April to September, outside school holidays. The quietest weeks.",
  },
  {
    name: "Shoulder",
    body: "October to early December, and February to March. Warm water, long light.",
  },
  {
    name: "High season",
    body: "Mid-December to January, and into March and April. School holidays override all of it.",
  },
];

export const PLAN_SEASON_NOTE = {
  text: "The school holidays decide how busy Noosa is. Everything else follows from them.",
  by: "The editors",
};

export const PLAN_DUSK_NOTE =
  "The shoulder months are the ones that look like this most often.";

export const PLAN_ACCESS: string[] = [
  "Noosa Council has a beach access mat at Main Beach, and a beach wheelchair is hired through the Visitor Information Centre. Confirm both before you rely on them.",
  "The word accessible is not standardised. Ask for step-free entry, door and bathroom clearances, and whether the lift reaches your floor.",
];

export const PLAN_FAQS: Faq[] = [
  {
    q: "Do I need a visa?",
    a: "Everyone but Australian and New Zealand citizens needs one. Check the Australian Government’s requirements for your nationality.",
    source: {
      label: "Australian Government — visas",
      href: "https://immi.homeaffairs.gov.au/visas",
    },
  },
  {
    q: "How do I stay safe at the beach?",
    a: "Swim between the red and yellow flags on a patrolled beach. The flags move with the conditions.",
    source: {
      label: "Surf Life Saving Queensland",
      href: "https://www.lifesaving.com.au/",
    },
  },
  {
    q: "What time zone and currency?",
    a: "Australian Eastern Standard Time, UTC+10, with no daylight saving. Australian dollars, and no tipping.",
    source: { label: "Visit Noosa — Plan", href: "https://www.visitnoosa.com.au/plan" },
  },
  {
    q: "Where do I check road conditions and weather?",
    a: "Queensland road conditions are at qldtraffic.qld.gov.au, and the Bureau of Meteorology publishes the warnings.",
    source: { label: "QLD Traffic", href: "https://qldtraffic.qld.gov.au/" },
  },
];

export const PLAN_LOOK: SourceLink[] = [
  {
    label: "Translink — plan your journey",
    href: "https://translink.com.au/plan-your-journey",
  },
  { label: "QLD Traffic", href: "https://qldtraffic.qld.gov.au/" },
  { label: "Bureau of Meteorology", href: "https://www.bom.gov.au/qld/" },
];

export const PLAN_RELATED: { label: string; href: string }[] = [
  { label: "Destinations", href: "/destinations" },
  { label: "Stay", href: "/stay" },
  { label: "See & do", href: "/see-do" },
  { label: "What’s on", href: "/whats-on" },
  { label: "Travel & transport", href: "/travel-and-transport" },
];
