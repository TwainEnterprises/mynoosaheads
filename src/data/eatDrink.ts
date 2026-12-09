/**
 * The four places to eat in the shire, as /eat-drink/[slug] consumes them.
 *
 * One shape for all four, so a page cannot drift: a hero with a script kicker,
 * a short introduction, three or four editorial sections, the places to eat we
 * hold there, then where to stay and how to get there. The questions are asked
 * in the same order on every page; the rhythm is not, because each section
 * carries its photograph in a different shape.
 *
 * House rules this file keeps:
 *   - No price, no rating, no opening hour, no phone number and no address.
 *     Where a figure would sit, the entry points at the authority that
 *     publishes it.
 *   - Photographs are keys from ALL_PHOTOS, never a caption written here: the
 *     library owns the caption and the credit.
 *   - No photograph appears twice on a page.
 *   - First person, plain Australian English, and short.
 */

import type { PhotoRatio, Source } from "@/components/site";

export type EatingLink = { label: string; href: string };

/** Where the photograph sits in the flow of the section. */
export type EatingLayout = "lead" | "pair" | "below";

export type EatingSection = {
  /** Conversational, not a label. */
  heading: string;
  body: string[];
  photoKey?: string;
  ratio?: PhotoRatio;
  layout?: EatingLayout;
};

export type EatingBand = {
  heading: string;
  line: string;
  links: EatingLink[];
};

export type EatingOperators = {
  heading: string;
  line: string;
  /** Slugs from OPERATORS, so the page cannot invent an operator. */
  slugs: string[];
};

export type Eating = {
  slug: string;
  /** The label the navigation uses. */
  navLabel: string;
  /** The hero's script line. The page's one script accent. */
  kicker: string;
  /** The page's only h1. */
  title: string;
  /** One line under the h1. */
  line: string;
  /** The short introduction under the hero. */
  standfirst: string;
  heroKey: string;
  sections: EatingSection[];
  /** Where to eat: the operators we hold in this area. */
  operators: EatingOperators;
  stay: EatingBand;
  getting: EatingBand;
  /** The margin note. Rendered plain, because the hero kicker is the accent. */
  note: string;
  sources: Source[];
};

/** The date a person last read these pages against their sources. */
export const EATING_CHECKED = "7 December 2026";

/* ────────────────────────────────────────────────────────────────
 * Sources and links, named once and reused
 * ──────────────────────────────────────────────────────────────── */

const VISIT_NOOSA = "https://www.visitnoosa.com.au/destinations";
const COUNCIL_PARKING =
  "https://www.noosa.qld.gov.au/Services-and-Facilities/Parking-and-Transport";
const COUNCIL_FERRY =
  "https://www.noosa.qld.gov.au/Community/About-Noosa/Noosa-North-Shore-Ferry";
const COUNCIL_ABOUT = "https://www.noosa.qld.gov.au/Community/About-Noosa";
const FARMERS_MARKET = "https://noosafarmersmarket.com.au/";
const EUMUNDI_MARKETS = "https://eumundimarkets.com.au/";

const STAY_HASTINGS = { label: "Hastings Street", href: "/stay?place=hastings-street" };
const STAY_HEADS = { label: "Noosa Heads", href: "/stay?place=noosa-heads" };
const STAY_JUNCTION = { label: "Noosa Junction", href: "/stay?place=noosa-junction" };
const STAY_NOOSAVILLE = { label: "Noosaville", href: "/stay?place=noosaville" };
const STAY_PEREGIAN = { label: "Peregian Beach", href: "/stay?place=peregian-beach" };
const STAY_TEWANTIN = { label: "Tewantin", href: "/stay?place=tewantin" };

const PLAN_AROUND = { label: "Getting around", href: "/plan/getting-around" };
const PLAN_PARKING = { label: "Parking", href: "/plan/parking" };
const SEE_WATER = { label: "On the water", href: "/see-do/water" };
const EAT_NOOSAVILLE = { label: "Noosaville", href: "/eat-drink/noosaville" };

/* ────────────────────────────────────────────────────────────────
 * The four
 * ──────────────────────────────────────────────────────────────── */

const hastingsStreet: Eating = {
  slug: "hastings-street",
  navLabel: "Hastings Street",
  kicker: "The strip, and the sand at the end of it",
  title: "Hastings Street",
  line: "One street between the river and the beach, and most of the shire's best-known rooms.",
  standfirst:
    "I eat on the strip a few times a year, and I book the lunch rather than the dinner. The street is one long run of tables between the national park and the river mouth, and the beach is a few steps off most of them. In December you queue. In May you get the table by the window.",
  heroKey: "townHastingsStreetNoosa6",
  sections: [
    {
      heading: "The tables are on the footpath, and that is the point",
      body: [
        "The pandanus shade the footpath and the tables sit under them, so the street is the dining room. You eat outside in January and outside in July, and the only thing that changes is whether you are in the sun or the shade.",
        "The strip is short. You can walk the whole of it in ten minutes and read every menu on the way, which is the cheapest way to choose.",
      ],
      photoKey: "townNoosaHeadsboardwalk",
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "Book the lunch, not the dinner",
      body: [
        "Dinner on the strip is the busiest meal in the shire and the one that needs a booking. Lunch is easier, the light is better, and the beach is still open when you finish.",
        "If you have not booked, walk the street at half past twelve and take the first table that suits. The room you have not read about is usually the one with the space.",
      ],
      photoKey: "townBoardwalkBistroon2",
      ratio: "photo",
      layout: "pair",
    },
    {
      heading: "The room is where the money goes",
      body: [
        "The kitchens here are not the cheapest, and the rent is part of the bill. That is the honest version of eating on the strip.",
        "What you are paying for is the address. If the address is not the point, the Junction and the river are ten minutes away and both charge less.",
      ],
      photoKey: "townDiningareaLocale",
      ratio: "photo",
      layout: "below",
    },
    {
      heading: "The street is the queue",
      body: [
        "In the school holidays the footpath is the queue, and the parking is the hard part. Come on the bus, or walk from where you sleep.",
        "The council publishes the parking rules and the routes, and the interchange at the Junction is the one to aim for.",
      ],
      photoKey: "townHastingsStreetNoosa3",
      ratio: "portrait",
      layout: "below",
    },
  ],
  operators: {
    heading: "Where we have checked on the strip",
    line: "Two rooms, both at the park end, each read against its own site. We hold no photograph of their premises, so the cards carry none.",
    slugs: ["locale-noosa", "piccolino-noosa"],
  },
  stay: {
    heading: "Where to stay",
    line: "The strip is the expensive base and the closest to the sand. The Junction is ten minutes up the hill and it charges less.",
    links: [STAY_HASTINGS, STAY_HEADS, STAY_JUNCTION],
  },
  getting: {
    heading: "How to get there",
    line: "In summer the bus is easier than the car. The council publishes the routes and the parking, and each operator publishes its own hours.",
    links: [PLAN_AROUND, PLAN_PARKING],
  },
  note: "In December you queue. In May you get the table by the window.",
  sources: [
    { label: "Visit Noosa — destinations", href: VISIT_NOOSA },
    { label: "Noosa Council — parking and transport", href: COUNCIL_PARKING },
    { label: "Noosa Council — about Noosa", href: COUNCIL_ABOUT },
  ],
};

const noosaJunction: Eating = {
  slug: "noosa-junction",
  navLabel: "Noosa Junction",
  kicker: "The everyday centre, up the hill",
  title: "Noosa Junction",
  line: "The bus interchange, the bars and the coffee, ten minutes from the sand.",
  standfirst:
    "The Junction is where the shire does its ordinary week. It is a few streets of shops on a hill above the Heads, with the interchange at the top and the prices the locals pay. I come here when I do not want to queue, and when I want a table that is not dressed for visitors.",
  heroKey: "townNoosaBusStation",
  sections: [
    {
      heading: "It is the centre of the shire, not the centre of the holiday",
      body: [
        "Everything that is not the beach is up here: the buses, the pharmacy, the supermarket and the bars. The street does not care that you are on holiday, and that is the nicest thing about it.",
        "The walk down to the Heads takes a while and the walk back up takes longer. Take the bus.",
      ],
      photoKey: "townTransLinkbusNo",
      ratio: "photo",
      layout: "pair",
    },
    {
      heading: "The parking is the argument",
      body: [
        "There is parking, and there is a sign telling you what you may not do with it. Read the sign before you walk off, because the time limits are the whole point of the car park.",
        "The council publishes the rules. The bus is often the faster option, and the interchange is a short walk from every table.",
      ],
      photoKey: "townLockItor2",
      ratio: "photo",
      layout: "below",
    },
    {
      heading: "The coffee is the reason to go",
      body: [
        "The cafes here are for the people who live here, which means the coffee is good and nobody is waiting for you to leave. It is also the cheapest meal in the shire, and the one nobody books.",
        "The morning trade has a page of its own, and the four areas are not interchangeable.",
      ],
    },
  ],
  operators: {
    heading: "Where we have checked in the Junction",
    line: "One cafe, read against its own site. We hold no photograph of the premises, so the card carries none.",
    slugs: ["vanillafood-noosa-junction"],
  },
  stay: {
    heading: "Where to stay",
    line: "The Junction suits people who want the bus, the shops and a quieter night. The Heads is a short bus ride down the hill.",
    links: [STAY_JUNCTION, STAY_HEADS, STAY_HASTINGS],
  },
  getting: {
    heading: "How to get there",
    line: "The interchange is the shire's hub, and the council publishes the routes and the parking. From the Heads it is a short bus ride or a long walk uphill.",
    links: [PLAN_AROUND, PLAN_PARKING],
  },
  note: "The Junction is the only place in the shire where nobody is on holiday.",
  sources: [
    { label: "Visit Noosa — destinations", href: VISIT_NOOSA },
    { label: "Noosa Council — parking and transport", href: COUNCIL_PARKING },
    { label: "Noosa Council — about Noosa", href: COUNCIL_ABOUT },
  ],
};

const noosaville: Eating = {
  slug: "noosaville",
  navLabel: "Noosaville",
  kicker: "The river, and the tables that look at it",
  title: "Noosaville",
  line: "Gympie Terrace on the water, and most of the shire's apartments behind it.",
  standfirst:
    "Noosaville is the shire's river suburb, and the Terrace is its main street. The tables look at the boats rather than the sand, the foreshore is where the paddles go out, and the market is the morning. I come here for a long lunch that does not need a booking, and for the light on the water at the end of it.",
  heroKey: "townGympieTerraceNoosaville",
  sections: [
    {
      heading: "The river is the view, and it is free",
      body: [
        "The Terrace runs along the bank with the jetties in front of it, and the boats are the scenery. Nobody charges you for the view, and nobody is in a hurry.",
        "The Boathouse floats on the water at the end of it, and it takes its own bookings. If you want that table, book it. The rest of the Terrace is easier.",
      ],
      photoKey: "waterTheBoathouseFloating",
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "The market is the morning",
      body: [
        "The farmers market is on Weyba Road, and their own page has the day and the hours. Go early, buy the thing you came for, and eat something you did not plan on.",
        "It is the one place in the shire where the morning is the event.",
      ],
      photoKey: "townNoosafarmersmarket",
      ratio: "photo",
      layout: "pair",
    },
    {
      heading: "The Terrace runs on the river's clock",
      body: [
        "In the morning it is the paddlers and the coffee. In the middle of the day it is the boats and the lunch tables. In the evening it is the light on the water and the long dinner.",
        "In a wet week it is a wet road with a river on one side. In a still week it is the best place in the shire to sit.",
      ],
      photoKey: "waterNoosaRiverdownstream",
      ratio: "wide",
      layout: "below",
    },
    {
      heading: "The fish market is five minutes up the river",
      body: [
        "The fish market sits at the marina in Tewantin, a short drive or a longer paddle from the Terrace. It is a market and not a restaurant, so the hours are its own.",
        "Buy the fish and take it home. Do not ask me what was landed today.",
      ],
      photoKey: "waterTewantinNoosaHarbour",
      ratio: "photo",
      layout: "below",
    },
  ],
  operators: {
    heading: "On the river, and five minutes up it",
    line: "The Boathouse, the farmers market and the fish market at Tewantin, each read against its own site. No photograph of their premises, so the cards carry none.",
    slugs: ["noosa-boathouse", "noosa-farmers-market", "noosa-harbour-fish-market"],
  },
  stay: {
    heading: "Where to stay",
    line: "Most of the shire's apartments are here, and they are quieter than the strip. A car is useful and the bus is not.",
    links: [STAY_NOOSAVILLE, STAY_TEWANTIN, STAY_HEADS],
  },
  getting: {
    heading: "How to get there",
    line: "The Terrace is a short drive from the Heads, and the council publishes the parking. The ferry to the North Shore leaves from Tewantin.",
    links: [PLAN_AROUND, PLAN_PARKING, SEE_WATER],
  },
  note: "The river is the only view in the shire that is better in the rain.",
  sources: [
    { label: "Visit Noosa — destinations", href: VISIT_NOOSA },
    { label: "Noosa Council — parking and transport", href: COUNCIL_PARKING },
    { label: "Noosa Council — the North Shore ferry", href: COUNCIL_FERRY },
    { label: "Noosa Farmers Market", href: FARMERS_MARKET },
  ],
};

const coffeeAndBreakfast: Eating = {
  slug: "coffee-and-breakfast",
  navLabel: "Coffee and breakfast",
  kicker: "The one meal nobody books",
  title: "Coffee and breakfast",
  line: "The morning trade runs through every part of the shire, and it is the cheapest way to meet a place.",
  standfirst:
    "Breakfast is the meal that travels. Every part of the shire has a morning trade: the van under the trees at the Heads, the cafes on the Terrace, the square at Peregian and the main street in Tewantin. Nobody books it and nobody dresses for it, which is why it is the cheapest way to meet a place.",
  heroKey: "townMobilecoffeevan",
  sections: [
    {
      heading: "The van under the trees is the first one",
      body: [
        "There is a coffee van under the trees at Noosa Heads, and it serves the people walking the boardwalk. If you are up early, that is the first coffee of the day and the best view of it.",
        "The boardwalk runs along the top of the beach, so the walk after the coffee is already planned.",
      ],
      photoKey: "townNoosaHeadsboardwalk",
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "The villages do it better than the strip",
      body: [
        "Peregian has a square of shops behind the beach, with tables under umbrellas. Tewantin has a main street with shops either side. Both are a short drive, and neither is dressed for visitors.",
        "The strip does breakfast well too, but it is the one place where the morning is a booking.",
      ],
      photoKey: "beachShopsinPeregian",
      ratio: "photo",
      layout: "pair",
    },
    {
      heading: "The markets are breakfast too",
      body: [
        "The farmers market in Noosaville is the morning event, and the Eumundi markets are a drive into the hills. Both keep their own pages with the day and the hours.",
        "Go before the stalls are picked over, and eat something you did not plan on.",
      ],
      photoKey: "townNoosafarmersmarket2",
      ratio: "photo",
      layout: "below",
    },
    {
      heading: "Nobody books it, and that is the point",
      body: [
        "Breakfast is the one meal you can walk into. That is why the queue at the strip in January is the exception rather than the rule.",
        "If a place is good in the morning, it is usually good at night. It is the cheapest test I know.",
      ],
      photoKey: "townMainstreetTewantin",
      ratio: "portrait",
      layout: "below",
    },
  ],
  operators: {
    heading: "Where we have checked for the morning",
    line: "A cafe in the Junction and two markets, each read against its own site. No photograph of their premises, so the cards carry none.",
    slugs: ["vanillafood-noosa-junction", "noosa-farmers-market", "the-original-eumundi-markets"],
  },
  stay: {
    heading: "Where to stay",
    line: "Anywhere works for the morning trade, but the villages make it a walk. The Junction puts you next to the coffee.",
    links: [STAY_JUNCTION, STAY_PEREGIAN, STAY_TEWANTIN],
  },
  getting: {
    heading: "How to get there",
    line: "The villages are short drives, and the council publishes the routes and the parking. The markets publish their own days.",
    links: [PLAN_AROUND, PLAN_PARKING, EAT_NOOSAVILLE],
  },
  note: "Breakfast is the cheapest way to meet a place, and the only meal nobody books.",
  sources: [
    { label: "Visit Noosa — destinations", href: VISIT_NOOSA },
    { label: "Noosa Council — parking and transport", href: COUNCIL_PARKING },
    { label: "Noosa Farmers Market", href: FARMERS_MARKET },
    { label: "The Original Eumundi Markets", href: EUMUNDI_MARKETS },
  ],
};

/* ────────────────────────────────────────────────────────────────
 * The list, the slugs and the lookup
 * ──────────────────────────────────────────────────────────────── */

export const EATING: Eating[] = [
  hastingsStreet,
  noosaJunction,
  noosaville,
  coffeeAndBreakfast,
];

export const EATING_SLUGS = EATING.map((entry) => entry.slug);

export function getEating(slug: string): Eating | undefined {
  return EATING.find((entry) => entry.slug === slug);
}
