/**
 * Content for the /stay hub.
 *
 * House rules for this file:
 *   - No prices, no star ratings, no availability, no invented operator
 *     names, no phone numbers, no opening hours.
 *   - Where a figure would normally sit, the entry carries a link to the
 *     authority that publishes it instead.
 *   - Every photograph is a verified Wikimedia Commons image from
 *     src/data/photo-library.ts. Nothing else is hot-linked.
 */

import { PHOTOS, type LibraryPhoto } from "@/data/photo-library";

export type SourceLink = { label: string; href: string };

/** One way of sleeping in the shire, with the authority that lists it. */
export type StayStyle = {
  name: string;
  note: string;
  check: SourceLink;
};

export type StayBase = {
  name: string;
  body: string;
};

export const STAY_HERO: LibraryPhoto = PHOTOS.hastings;
export const STAY_RIVER_PHOTO: LibraryPhoto = PHOTOS.tewahant;
export const STAY_VILLAGE_PHOTOS: [LibraryPhoto, LibraryPhoto] = [
  PHOTOS.sunshine,
  PHOTOS.peregian,
];

export const STAY_STANDFIRST: string[] = [
  "Noosa does not have one accommodation market. It has a strip of resorts on Hastings Street, a river full of self-contained apartments at Noosaville, holiday houses in the streets behind the headland, and a few places that are not a room at all.",
  "The useful order is village first, bed second. A resort on Hastings Street and a house in Sunshine Beach are both Noosa, and they are different trips. What follows is what each kind of stay suits, and the question worth asking before a deposit goes anywhere.",
];

export const STAY_BASES: StayBase[] = [
  {
    name: "Hastings Street and the beach frontage",
    body: "Walk to Main Beach, the boardwalk and dinner. Parking here is scarce and time-limited, so a car is a liability rather than a convenience. If you are bringing one, ask whether the property has a space and what it costs.",
  },
  {
    name: "Noosa Junction",
    body: "A few minutes up the hill from Hastings Street. Bars, coffee, a bus interchange and a supermarket, without the beachfront price. The sensible base if you are not driving.",
  },
  {
    name: "Noosaville",
    body: "The river side. Gympie Terrace runs along the water with restaurants on one side and the ferry on the other, and the biggest concentration of self-contained apartments in the shire sits along this bank.",
  },
  {
    name: "Sunshine Beach and Peregian",
    body: "The beach villages south of the headland. Residential streets, a surf beach, a village strip and a quieter week, with the headland walks still close.",
  },
  {
    name: "Tewantin and the river towns",
    body: "The working end of the river: the marina, the markets, and the road out to the North Shore. Flatter, easier to park, and further from the sand.",
  },
];

export const STAY_BASE_NOTE = {
  text: "If you are here for a week, park the car on the first day and leave it. Everything on the headland is a walk or a ferry ride away.",
  by: "The editors",
};

export const STAY_RIVER_NOTE =
  "Tewantin and the Noosa Harbour from the far bank. The river towns are where the shire lives when it is not on the beach, and they are a different pace from the strip.";

export const STAY_VILLAGE_NOTE =
  "South of the headland the coast turns residential: Sunshine Beach at one end, Peregian further on.";

export const STAY_STYLES: StayStyle[] = [
  {
    name: "Hotels & resorts",
    note: "A front desk, a pool and somebody to sort out the car. Concentrated around Hastings Street and the Main Beach frontage.",
    check: {
      label: "Visit Noosa — Hotels & Resorts",
      href: "https://www.visitnoosa.com.au/stay/hotels-resorts",
    },
  },
  {
    name: "Self-contained apartments",
    note: "A kitchen and a laundry, which is why families and longer stays gravitate to the river. Ask whether it is a full kitchen or a kitchenette.",
    check: {
      label: "Visit Noosa — Self Contained Apartments",
      href: "https://www.visitnoosa.com.au/stay/self-contained-apartments",
    },
  },
  {
    name: "Houses & holiday letting",
    note: "A whole house, through a letting agent or a platform. These are residential streets: read the rules on noise, parties and extra guests before you book.",
    check: {
      label: "Visit Noosa — Houses & Holiday Letting",
      href: "https://www.visitnoosa.com.au/stay/holiday-letting-agents",
    },
  },
  {
    name: "Caravan & camping",
    note: "Parks on the river in town, beach campgrounds on the North Shore and the Cooloola coast. Beach driving needs a high-clearance four-wheel-drive and a vehicle access permit.",
    check: {
      label: "Visit Noosa — Caravan & Camping",
      href: "https://www.visitnoosa.com.au/stay/caravan-camping",
    },
  },
  {
    name: "Youth hostels & budget",
    note: "The thinnest slice of the market, and the first to go in a school-holiday week. Budget properties change hands more often than the resorts do, so check the listing is current.",
    check: {
      label: "Visit Noosa — Youth Hostels & Budget",
      href: "https://www.visitnoosa.com.au/stay/youth-hostels-budget",
    },
  },
  {
    name: "Retreats & bed and breakfast",
    note: "The hinterland and the villages. Small operators, so the useful question is not the rate but what is open in the season you are coming.",
    check: {
      label: "Visit Noosa — Retreats, Bed & Breakfast",
      href: "https://www.visitnoosa.com.au/stay/retreats-bed-breakfast",
    },
  },
  {
    name: "Accessible accommodation",
    note: "Book on the operator's own description of the access, not on the photograph. Ask about the threshold, the door and bathroom clearances, and whether the lift reaches your floor.",
    check: {
      label: "Visit Noosa — Accessible Accommodation",
      href: "https://www.visitnoosa.com.au/stay/accessible",
    },
  },
  {
    name: "Pet-friendly",
    note: "Where the dog may sleep and where it may run are two different questions. Ask the operator first, then read the council's beach rules.",
    check: {
      label: "Visit Noosa — Pet Friendly",
      href: "https://www.visitnoosa.com.au/stay/pet-friendly",
    },
  },
  {
    name: "Unique stays",
    note: "A houseboat on the river, a bed in the hills, canvas with a proper mattress. Some of these are on unsealed roads, and some of them are seasonal.",
    check: {
      label: "Visit Noosa — Unique Noosa Accommodation",
      href: "https://www.visitnoosa.com.au/stay/unique-stays",
    },
  },
];

export const STAY_CHECKS: string[] = [
  "Whether parking is on site, whether it is charged, and whether you have to book it.",
  "The minimum stay over school holidays and the Easter long weekend.",
  "The cancellation window, in writing, before the deposit goes.",
  "What is actually included: linen, towels, the cleaning fee, the bond and how it is released.",
  "For a house, who you are contracting with, and the rules on noise, parties and extra guests.",
  "For a dog, the operator's own terms and the council's current beach rules.",
  "For a boat, the operator's licence, the route, and whether the river bar is in scope.",
];

export const STAY_CHECK_NOTE = {
  text: "None of these are trick questions. They are the five minutes that stop a week going wrong on the first night.",
  by: "The editors",
};

export const STAY_QUOTE = {
  text: "Surrounded by bay, beach, National Park and river, Noosa Heads has a laidback coastal vibe where your journey to holiday relaxation starts.",
  source: "Visit Noosa — Noosa Heads",
};

export const STAY_SOURCES: SourceLink[] = [
  { label: "Visit Noosa — Stay", href: "https://www.visitnoosa.com.au/stay" },
  {
    label: "Noosa Shire Council — Dogs",
    href: "https://www.noosa.qld.gov.au/Community/Animals-and-Pets/Dogs",
  },
  {
    label: "Noosa Shire Council — Beaches & beach safety",
    href: "https://www.noosa.qld.gov.au/Community/About-Noosa/Noosa-Beaches-Beach-Safety",
  },
  { label: "Noosa Holiday Parks", href: "https://www.noosaholidayparks.com.au/" },
  { label: "QPWS — park alerts", href: "https://parks.qld.gov.au/park-alerts" },
  {
    label: "Marine Safety Queensland — bar crossings",
    href: "https://www.msq.qld.gov.au/Safety/Bar-crossings-and-coastal-conditions",
  },
  {
    label: "Visit Noosa — Accessible Noosa",
    href: "https://www.visitnoosa.com.au/accessible-noosa-holiday",
  },
];

export const STAY_RELATED: { label: string; href: string; description: string }[] = [
  {
    label: "Destinations",
    href: "/destinations",
    description: "The villages, coast to hinterland, and what each one suits.",
  },
  {
    label: "See & do",
    href: "/see-do",
    description: "How to spend the days once the bed is sorted.",
  },
  {
    label: "Plan",
    href: "/plan",
    description: "Getting here, getting around, and when to come.",
  },
  {
    label: "What's on",
    href: "/whats-on",
    description: "The shape of the calendar, and who to ask for the dates.",
  },
  {
    label: "Surf & weather",
    href: "/surf-and-weather",
    description: "Live swell, wind, tide and UV before you head for the beach.",
  },
];
