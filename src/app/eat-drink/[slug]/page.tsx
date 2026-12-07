import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  Byline,
  Figure,
  LocalNote,
  PageShell,
  Photo,
  PhotoCredit,
  PhotoStrip,
  SectionTitle,
  SourceList,
} from "@/components/site";
import { OperatorDirectory } from "@/app/_components/OperatorDirectory";
import { NO_AGREEMENT_DISCLOSURE } from "@/data/commercial";
import {
  OPERATORS,
  OPERATORS_CHECKED,
  type OperatorRecord,
} from "@/data/operators";
import { ALL_PHOTOS, type LibraryPhoto } from "@/data/photo-index";
import { SITE } from "@/data/site";

/**
 * /eat-drink/[slug] — one eating area, on the place template's shape.
 *
 * What it is like, the photographs, the one thing to know, the operators we
 * hold there, three things worth knowing, where to stay and how to get there.
 * Nine patterns, each used once.
 *
 * The slug set is the one the navigation and the ten place pages already link
 * to, so every one of those links resolves.
 */

/** The date a person last read these pages against their sources. */
const CHECKED = "7 December 2026";

type Link_ = { label: string; href: string };

type Eating = {
  slug: string;
  /** The label the navigation uses. */
  navLabel: string;
  eyebrow: string;
  /** The page's only h1. */
  title: string;
  standfirst: string;
  heroKey: string;
  heroFocal?: [number, number];
  intro: string[];
  strip: { label: string; keys: string[] };
  lead: { kicker: string; title: string; body: string[]; key: string };
  /** How the operators on this page are chosen. */
  operators: {
    kicker: string;
    title: string;
    intro: string;
    pick: (operator: OperatorRecord) => boolean;
  };
  know: { kicker: string; title: string; items: { heading: string; body: string }[] };
  stay: {
    kicker: string;
    title: string;
    items: { name: string; line: string; href: string; key: string }[];
  };
  note: { accent: string; body: string };
  close: { kicker: string; title: string; body: string; action: Link_ };
  practical: Link_[];
  sources: Link_[];
};

function photo(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) {
    throw new Error(`eat-drink: ${key} is not in the photograph library`);
  }
  return record;
}

const COUNCIL_PARKING =
  "https://www.noosa.qld.gov.au/Services-and-Facilities/Parking-and-Transport";
const COUNCIL_FERRY =
  "https://www.noosa.qld.gov.au/Community/About-Noosa/Noosa-North-Shore-Ferry";
const COUNCIL_BEACHES =
  "https://www.noosa.qld.gov.au/Community/About-Noosa/Noosa-Beaches-Beach-Safety";
const QPWS_NOOSA = "https://parks.qld.gov.au/parks/noosa";
const FARMERS_MARKET = "https://noosafarmersmarket.com.au/";
const EUMUNDI_MARKETS = "https://eumundimarkets.com.au/";
const VISIT_NOOSA = "https://www.visitnoosa.com.au/destinations";

const PRACTICAL_PARKING = { label: "Parking", href: "/plan/parking" };
const PRACTICAL_AROUND = { label: "Getting around", href: "/plan/getting-around" };
const PRACTICAL_ACCESS = { label: "Access", href: "/plan/accessibility" };
const PRACTICAL_SEASONS = { label: "When to come", href: "/plan/seasons" };
const PRACTICAL_DOGS = { label: "Dogs", href: "/plan/pets" };

/* ────────────────────────────────────────────────────────────────
 * The four eating areas
 * ──────────────────────────────────────────────────────────────── */

const hastingsStreet: Eating = {
  slug: "hastings-street",
  navLabel: "Hastings Street",
  eyebrow: "The strip",
  title: "Eating on Hastings Street, and what the strip is for",
  standfirst:
    "The tables are on the footpath, the beach is a few steps away, and the prices are the highest in the shire.",
  heroKey: "townHastingsStreetNoosa2",
  intro: [
    "Hastings Street holds most of the shire's best-known rooms. The restaurants put their tables on the footpath, the beach is a few steps from the door, and the pandanus shade the walk between them. It is the eating strip, and in December it is the busiest place in the shire.",
    "What it is good for is the long lunch and the table with a view. What it is not good for is the cheap dinner, the quick coffee or the school-holiday week without a booking. The Junction and Noosaville are ten minutes away and both are cheaper.",
    "The honest part: the menus are priced for the strip, and the parking is time-limited and scarce. A table on the footpath at eight in the evening is a queue unless you booked. In the quiet months the same tables are easy to get.",
    "The strip also changes by the hour. At eight in the morning the tables are empty and the coffee is the reason to be there. By one o'clock the footpath is full and the lunch bookings are the ones that got the good tables. After eight in the evening the street is the busiest place in the shire, and the walk back to the car is the slow part of the night.",
  ],
  strip: {
    label: "The strip, the tables and the street",
    keys: [
      "townHastingsStreetNoosa3",
      "townBoardwalkBistroon",
      "townHastingsStreetNoosa4",
      "townGrilledfishat",
      "hastings2",
      "townBarLocaleRestaurant",
      "townHastingsStreetNoosa6",
      "townDiningareaLocale",
      "townStateLibQld5",
      "townPiccolinoRestaurantHastings",
    ],
  },
  lead: {
    kicker: "What it is like",
    title: "The view is part of the price, and so is the walk",
    body: [
      "The rooms on the beach side of the street look at the sand, and the ones on the other side look at the street. Both charge for the address. The boardwalk behind Main Beach is a few steps from most of them, which is the reason to eat here rather than somewhere cheaper up the hill.",
      "Locale and Piccolino are the two we hold on the strip, and both publish their own menus and their own booking terms. We print neither, because both change.",
      "Both rooms publish their own hours as well, and those change with the season. If you are coming in a school-holiday week, the booking is the whole difference between a table and a queue, and the terms are on the restaurant's own page.",
    ],
    key: "townBoardwalkBistroon2",
  },
  operators: {
    kicker: "The operators we hold",
    title: "Every place to eat we have checked on the strip",
    intro:
      "We hold no photographs of these rooms, so the cards carry none, and no commercial relationship with either, so no link here earns us anything.",
    pick: (operator) => operator.placeSlug === "hastings-street",
  },
  know: {
    kicker: "Before you book",
    title: "Three things worth knowing about the strip",
    items: [
      {
        heading: "Book the school holidays",
        body: "The Queensland school holiday weeks are the busiest of the year. The Department of Education publishes the dates, and each restaurant publishes its own terms, so ask when you book.",
      },
      {
        heading: "The lunch is the better meal",
        body: "The tables are shaded at midday and the beach is empty of the evening crowd. Dinner is the harder booking and the higher bill.",
      },
      {
        heading: "The car is the problem",
        body: "The bays on the street are time-limited and the car parks fill early. The interchange at Noosa Junction is a short walk up the hill, and the bus takes less.",
      },
    ],
  },
  stay: {
    kicker: "Where to stay",
    title: "Four bases, and the walk each one gives you",
    items: [
      {
        name: "On the strip",
        line: "Apartments above and behind the shops, with the tables and the sand both a two-minute walk.",
        href: "/stay?place=hastings-street",
        key: "townBeachfronthotelHastings2",
      },
      {
        name: "The lanes behind",
        line: "Smaller buildings and holiday lets a street back, with the same walk and a quieter night.",
        href: "/stay?place=hastings-street",
        key: "townHotelHastingsStreet",
      },
      {
        name: "Noosa Hill",
        line: "Resorts and villas above the street, with the park at the end of the road and the strip below.",
        href: "/stay?place=noosa-heads",
        key: "townOceanfronthotel",
      },
      {
        name: "Noosa Junction instead",
        line: "Ten minutes up the hill, with the bus, the bars and a lower price. The beach is a walk or a ride.",
        href: "/stay?place=noosa-junction",
        key: "townNoosaBusStation",
      },
    ],
  },
  note: {
    accent: "The table is the view.",
    body: "On the strip you are paying for the address as much as the kitchen. If the address does not matter, the same money buys a better meal ten minutes up the hill.",
  },
  close: {
    kicker: "Getting there",
    title: "The strip is a walk, and the parking is the constraint",
    body: "The whole street is a few hundred metres, and the parking is time-limited. The interchange at Noosa Junction is a short walk up the hill, and the council publishes the current parking rules and the routes. The walk from the car is the part to plan.",
    action: { label: "Parking and transport", href: COUNCIL_PARKING },
  },
  practical: [PRACTICAL_PARKING, PRACTICAL_AROUND, PRACTICAL_ACCESS, PRACTICAL_SEASONS],
  sources: [
    { label: "Locale Noosa", href: "https://www.localenoosa.com.au/" },
    { label: "Piccolino Noosa", href: "https://piccolinonoosa.com/" },
    { label: "Noosa Council — parking and transport", href: COUNCIL_PARKING },
    { label: "Visit Noosa — destinations", href: VISIT_NOOSA },
  ],
};

const noosaJunction: Eating = {
  slug: "noosa-junction",
  navLabel: "Noosa Junction",
  eyebrow: "The everyday centre",
  title: "Eating in Noosa Junction, where the shire actually eats",
  standfirst:
    "The bus interchange, the bars, the coffee and the prices that are not the beachfront's.",
  heroKey: "townNoosaBusStation",
  intro: [
    "Noosa Junction is the shire's everyday centre, and it eats like one. The cafes open early for the people who work here, the bars fill after work, and the prices are the ones the locals pay. It sits up the hill from Hastings Street, around the bus interchange, and the walk down to the beach takes a few minutes.",
    "What it is good for is the coffee, the casual dinner and the night that does not need a booking. What it is not good for is the view: there is no sand outside the window, and the street is a street.",
    "The honest part: the traffic is real, the car parks are signed and time-limited, and the signage is not pretty. It is a working town centre, and that is the appeal.",
    "The Junction also runs on a different clock from the strip. The cafes open for the people who work in the shire, the shops close at the end of the working day, and the bars fill after work rather than after the beach. It is the part of Noosa Heads that does not sell itself, and the prices follow from that. The walk down to the sand is a few minutes and the bus back is less.",
  ],
  strip: {
    label: "The Junction, the bus and the streets around it",
    keys: [
      "townTransLinkbusNo",
      "townNoosaQueenslandBeach",
      "townLockItor",
      "townLockItor2",
      "waterManwithstand",
      "beachNoosaMainBeach",
      "sunset",
      "townNoosaHeadsSurf",
      "noosa2008",
      "beachNoosaHeadsMain4",
    ],
  },
  lead: {
    kicker: "The coffee",
    title: "The Junction is where the morning starts",
    body: [
      "The coffee here is cheaper and faster than on the strip, and the cafes open for the people who live here rather than the people who are on holiday. VanillaFood is the one we hold, and its own page carries the hours and the menu.",
      "The other reason to come up the hill is the bus. The interchange is the shire's hub, and the routes run down to Hastings Street and along the coast road to Peregian. The council publishes the routes, the fares and the parking rules.",
      "The routes also run up to the river towns, which makes the Junction the base for a week without a car. The timetable is worth checking before you plan a day around it, because the last bus back from the beach is earlier than most people expect.",
    ],
    key: "townMobilecoffeevan",
  },
  operators: {
    kicker: "The operators we hold",
    title: "Every place to eat we have checked in the Junction",
    intro:
      "We hold one operator here, and we add the others as we check them against their own sites. We hold no photograph of the room, so the card carries none.",
    pick: (operator) => operator.placeSlug === "noosa-junction",
  },
  know: {
    kicker: "Before you book",
    title: "Three things worth knowing about the Junction",
    items: [
      {
        heading: "It is a working centre",
        body: "The shops are the ones people use every day, not the ones that sell postcards. It is not dressed for visitors, and that is the reason it is cheaper.",
      },
      {
        heading: "The bus is the reason to base here",
        body: "The interchange is the shire's hub. If you are not driving, the Junction is the base that lets you leave the car where it is.",
      },
      {
        heading: "The walk down is short and steep",
        body: "Hastings Street is a few minutes on foot down the hill and a longer walk back up. The bus takes less, and the council publishes the routes.",
      },
    ],
  },
  stay: {
    kicker: "Where to stay",
    title: "Four bases, and the walk to the sand from each",
    items: [
      {
        name: "Noosa Junction",
        line: "The bus at the door, the bars and the coffee downstairs, and the beach a ride away.",
        href: "/stay?place=noosa-junction",
        key: "townOceanfronthotel",
      },
      {
        name: "Noosa Heads, up the hill",
        line: "Resorts and apartments between the Junction and the strip, with both in reach.",
        href: "/stay?place=noosa-heads",
        key: "townHolidayresorton",
      },
      {
        name: "Hastings Street, below",
        line: "The beachfront, with the Junction's prices a ten-minute walk up the hill.",
        href: "/stay?place=hastings-street",
        key: "beachNoosaHeadsMain5",
      },
      {
        name: "Noosaville, on the river",
        line: "The river and the Terrace, with the bus back to the Junction and the beach.",
        href: "/stay?place=noosaville",
        key: "waterHousesinNoosa",
      },
    ],
  },
  note: {
    accent: "The Junction is the shire's everyday.",
    body: "If you want the beachfront, stay on the strip. If you want the coffee, the bus and the price, stay up the hill. Both are Noosa Heads, and they are ten minutes apart.",
  },
  close: {
    kicker: "Getting there",
    title: "The interchange is the hub, and the hill is short",
    body: "The buses run from the Junction down to Hastings Street and along the coast road. The council publishes the routes, the fares and the parking, and the walk down the hill takes a few minutes. The interchange is a short walk from the cafes, the hill down to the beach is a few minutes on foot, and the walk back up is the part to plan.",
    action: { label: "Parking and transport", href: COUNCIL_PARKING },
  },
  practical: [PRACTICAL_AROUND, PRACTICAL_PARKING, PRACTICAL_ACCESS, PRACTICAL_SEASONS],
  sources: [
    { label: "VanillaFood — Noosa Junction", href: "https://www.vanillafood.com.au/noosa-junction-cafe" },
    { label: "Noosa Council — parking and transport", href: COUNCIL_PARKING },
    { label: "Noosa Council — beaches and beach safety", href: COUNCIL_BEACHES },
  ],
};

const noosaville: Eating = {
  slug: "noosaville",
  navLabel: "Noosaville",
  eyebrow: "The river",
  title: "Eating in Noosaville, on the water",
  standfirst:
    "Gympie Terrace runs along the river, and the tables look at the boats rather than the sand.",
  heroKey: "townGympieTerraceNoosaville",
  intro: [
    "Noosaville eats on the river. Gympie Terrace runs along the northern bank with jetties, marinas and cafes on the water side and the road on the other, and the tables face the boats. It is the shire's apartment base, so the eating is built for people who are staying a week.",
    "What it is good for is the long dinner on the water, the coffee before a paddle and the afternoon that turns into the evening. What it is not good for is the beach: the sand is a bus ride or a drive away.",
    "The honest part: the Terrace is a road as much as a promenade, the parking is signed and time-limited, and in a wet week it is a wet road. On a still evening the water is the best light in the shire.",
    "The Terrace also runs on the river's clock rather than the beach's. The morning is the paddlers and the coffee, and the middle of the day is the boats and the lunch tables. The evening is the light on the water and the long dinner. In a wet week it is a wet road with a river on one side, and in a still week it is the best place in the shire to sit.",
  ],
  strip: {
    label: "The Terrace, the jetties and the boats",
    keys: [
      "townNoosaBoathouseNoosaville",
      "waterTheBoathouseFloating",
      "waterNoosaRiverupstream",
      "townNoosaBoathouseNoosaville3",
      "waterSunsetsoverNoosa",
      "waterNoosavillefromNoosa",
      "townNoosafarmersmarket",
      "waterNoosaRiverdownstream",
      "waterNoosavillefromNoosa2",
      "waterNoosawaters",
    ],
  },
  lead: {
    kicker: "The room on the water",
    title: "The Boathouse floats, and that is the whole argument",
    body: [
      "The Noosa Boathouse sits on the river at Noosaville, with its own table bookings, and the boats moor in front of it. It is the one room in the shire where the water is the floor plan rather than the view.",
      "The rest of the Terrace is cafes, fish and chips and the foreshore, and the farmers market is on Weyba Road a short drive away. The market's own page carries the day and the hours, because both change with the season.",
      "The Boathouse takes its own table bookings and publishes its own menu, and the market publishes its own day and hours. Neither is printed here. The Terrace itself is a road, and the parking on it is signed and time-limited, so the walk from the car is part of the plan.",
    ],
    key: "townNoosaBoathouseNoosaville2",
  },
  operators: {
    kicker: "The operators we hold",
    title: "Every place to eat we have checked on the river",
    intro:
      "We hold one restaurant here and one market a short drive away. Neither carries a photograph, because we hold none of their premises.",
    pick: (operator) =>
      operator.placeSlug === "noosaville" &&
      (operator.category === "eat" || operator.type === "market"),
  },
  know: {
    kicker: "Before you book",
    title: "Three things worth knowing about the Ville",
    items: [
      {
        heading: "The river is the view",
        body: "The tables look at boats, jetties and the far bank. There is no surf, no swell and no sand, and for a lot of people that is the point.",
      },
      {
        heading: "It is the apartment base",
        body: "Most of the shire's self-contained apartments are here, so the eating is built for people who are staying a week rather than a night.",
      },
      {
        heading: "The market is not on the river",
        body: "The Noosa Farmers Market sets up on Weyba Road, a short drive from the Terrace. The market's own page carries the day and the trading hours.",
      },
    ],
  },
  stay: {
    kicker: "Where to stay",
    title: "Four bases, and the river each one sits on",
    items: [
      {
        name: "On the Terrace",
        line: "Apartments on the water side of Gympie Terrace, with the jetties and the tables downstairs.",
        href: "/stay?place=noosaville",
        key: "townNoosaQuays",
      },
      {
        name: "The marina side",
        line: "A resort on the river near the marina and Lake Doonella, a short walk from the Terrace.",
        href: "/stay?place=noosaville",
        key: "waterHousesinNoosa",
      },
      {
        name: "Weyba Road",
        line: "The holiday park on the river bank, a few minutes from the Terrace and the market.",
        href: "/stay?place=noosaville",
        key: "townNoosafarmersmarket2",
      },
      {
        name: "Tewantin, up the river",
        line: "The marina, the fish market and the ferry, ten minutes up the water.",
        href: "/stay?place=tewantin",
        key: "waterTewantinNoosaHarbour",
      },
    ],
  },
  note: {
    accent: "Book the water, not the street.",
    body: "The rooms on the river side of the Terrace are the ones worth asking for. The ones across the road look at the road, and they cost the same.",
  },
  close: {
    kicker: "Getting there",
    title: "The Terrace is a bus ride from the sand and a ferry ride from the North Shore",
    body: "The ferry lands at Noosaville from Tewantin, and the buses run from the Terrace to Hastings Street and the Junction. The council publishes the routes, the fares and the parking on the Terrace. The jetties are a short walk from the Terrace, and the far bank is close enough to paddle to and come back in an hour. The ferry lands a few hundred metres up the river.",
    action: { label: "The council's ferry page", href: COUNCIL_FERRY },
  },
  practical: [PRACTICAL_AROUND, PRACTICAL_PARKING, PRACTICAL_ACCESS, PRACTICAL_DOGS],
  sources: [
    { label: "Noosa Boathouse", href: "https://www.noosaboathouse.com.au/" },
    { label: "Noosa Farmers Market", href: FARMERS_MARKET },
    { label: "Noosa Council — the North Shore ferry", href: COUNCIL_FERRY },
    { label: "Noosa Council — parking and transport", href: COUNCIL_PARKING },
  ],
};

const coffeeAndBreakfast: Eating = {
  slug: "coffee-and-breakfast",
  navLabel: "Coffee and breakfast",
  eyebrow: "The morning trade",
  title: "Coffee and breakfast, from the strip to the country towns",
  standfirst:
    "The morning trade is the one meal the shire does well everywhere, and it is the cheapest way to meet a place.",
  heroKey: "townMobilecoffeevan",
  intro: [
    "Breakfast is the meal that travels. Every part of the shire has a morning trade. There is the coffee van under the trees at the Heads, the cafes on Gympie Terrace and the square at Peregian. The main street in Tewantin has one, and so do the country towns behind the coast. It is also the cheapest way to meet a place, because nobody books it and nobody dresses for it.",
    "What it is good for is the start of a day that is already planned. What it is not good for is the long brunch on the strip in January, when the queue starts before the kitchen does.",
    "The honest part: we hold one cafe in the Junction and three markets across the shire, and we print no hours, because they change with the season and the day. The operator's own page is the current version.",
    "The morning trade also tells you what a place is. The coffee van under the trees at the Heads serves the people walking the boardwalk. The cafes on the Terrace serve the people about to paddle. The square at Peregian serves the village, and the main street in Tewantin serves the town. None of them is dressed for visitors, and that is why they are worth the walk.",
  ],
  strip: {
    label: "The morning trade, from the Heads to the hills",
    keys: [
      "townNoosafarmersmarket",
      "beachShopsinPeregian",
      "townHastingsStreetNoosa4",
      "wildCooroyPostOffice3",
      "townGympieTerraceNoosaville",
      "peregianShops",
      "townMainstreetTewantin",
      "wildCooroyCWAHall",
      "townBoardwalkBistroon",
      "beachSunsetoverNoosa",
    ],
  },
  lead: {
    kicker: "The market",
    title: "The farmers market is the shire's biggest breakfast",
    body: [
      "The Noosa Farmers Market sets up on Weyba Road in Noosaville, under the trees, with stalls and shoppers and the smell of coffee at the edge of it. It is the closest thing the shire has to a weekly morning ritual, and the market's own page carries the day and the trading hours.",
      "The other markets are the same idea in different places: Eumundi in the hills, Peregian on the first and third Sunday, and the marina at Tewantin. Each one publishes its own days, and the calendar page collects them.",
      "Come early, because the best stalls go first and the parking fills. The market's own page is the authority on the day, and if a third-party listing and the organiser disagree, the organiser is right.",
    ],
    key: "townNoosafarmersmarket2",
  },
  operators: {
    kicker: "The operators we hold",
    title: "The cafes and the markets we have checked",
    intro:
      "The markets are not restaurants, but they are where the shire eats on a weekend morning, so they are listed here. We hold no photograph of any of them.",
    pick: (operator) => operator.type === "cafe" || operator.type === "market",
  },
  know: {
    kicker: "Before you go",
    title: "Three things worth knowing about the morning",
    items: [
      {
        heading: "Nobody books breakfast",
        body: "It is the one meal you can walk into. That is why it is the cheapest way to meet a place, and why the queue at the strip in January is the exception rather than the rule.",
      },
      {
        heading: "The hours change with the season",
        body: "Cafes open later in winter and earlier in summer, and the markets move their days. We print no hours, because the operator's own page is the current version.",
      },
      {
        heading: "The market is the ritual",
        body: "The farmers market on Weyba Road, Eumundi in the hills and the square at Peregian are the shire's weekly mornings. The calendar page collects the days.",
      },
    ],
  },
  stay: {
    kicker: "Where to stay",
    title: "Four bases for a morning person",
    items: [
      {
        name: "Hastings Street",
        line: "The coffee van under the trees and the boardwalk behind the sand, both a walk from the door.",
        href: "/stay?place=hastings-street",
        key: "townBeachfronthotelHastings3",
      },
      {
        name: "Noosa Junction",
        line: "The cafes that open for the people who live here, and the bus at the door.",
        href: "/stay?place=noosa-junction",
        key: "townNoosaBusStation",
      },
      {
        name: "Noosaville",
        line: "The Terrace for the coffee and Weyba Road for the market, both a short drive apart.",
        href: "/stay?place=noosaville",
        key: "townNoosaQuays",
      },
      {
        name: "The country towns",
        line: "Cooroy and Pomona, where the morning starts on a main street with a post office on the corner.",
        href: "/stay?place=noosa-country",
        key: "wildCooroyHotel",
      },
    ],
  },
  note: {
    accent: "Breakfast is the cheapest way to meet a place.",
    body: "Nobody books it, nobody dresses for it, and every part of the shire has one. If you have one morning, spend it at a counter rather than a table.",
  },
  close: {
    kicker: "Getting there",
    title: "Every morning trade is on a bus route or a short drive",
    body: "The coffee van and the cafes at the Heads are a walk from Hastings Street, the Terrace is a bus ride from the Junction, and the country towns are on the highway. The council publishes the routes and the parking. The coffee van at the Heads is a few minutes from the boardwalk, and the markets are a short drive from most bases.",
    action: { label: "Parking and transport", href: COUNCIL_PARKING },
  },
  practical: [PRACTICAL_AROUND, PRACTICAL_PARKING, PRACTICAL_ACCESS, PRACTICAL_SEASONS],
  sources: [
    { label: "VanillaFood — Noosa Junction", href: "https://www.vanillafood.com.au/noosa-junction-cafe" },
    { label: "Noosa Farmers Market", href: FARMERS_MARKET },
    { label: "The Original Eumundi Markets", href: EUMUNDI_MARKETS },
    { label: "Noosa Council — parking and transport", href: COUNCIL_PARKING },
    { label: "QPWS — Noosa National Park", href: QPWS_NOOSA },
  ],
};

const EATING: Eating[] = [
  hastingsStreet,
  noosaJunction,
  noosaville,
  coffeeAndBreakfast,
];

const EATING_SLUGS = EATING.map((entry) => entry.slug);

function getEating(slug: string): Eating | undefined {
  return EATING.find((entry) => entry.slug === slug);
}

export function generateStaticParams() {
  return EATING_SLUGS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const entry = getEating(params.slug);
  if (!entry) return { title: "Eat & Drink" };
  return {
    title: entry.title,
    description: entry.standfirst,
    alternates: { canonical: `/eat-drink/${entry.slug}` },
    openGraph: {
      title: `${entry.title} · ${SITE.brand}`,
      description: entry.standfirst,
      url: `/eat-drink/${entry.slug}`,
      type: "article",
    },
  };
}

export default function EatingPage({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams?: { place?: string; type?: string };
}) {
  const entry = getEating(params.slug);
  if (!entry) notFound();

  const operators = OPERATORS.filter(entry.operators.pick);
  const active = {
    place: typeof searchParams?.place === "string" ? searchParams.place : undefined,
    type: typeof searchParams?.type === "string" ? searchParams.type : undefined,
  };
  const [focalX = 0.5, focalY = 0.5] = entry.heroFocal ?? [];

  return (
    <PageShell
      pattern="P01"
      kicker={entry.eyebrow}
      title={entry.title}
      standfirst={entry.standfirst}
      hero={
        <Photo
          photo={photo(entry.heroKey)}
          ratio="wide"
          priority
          caption={false}
          credit={false}
          sizes="100vw"
          focalX={focalX}
          focalY={focalY}
        />
      }
      heroCredit={<PhotoCredit photo={photo(entry.heroKey)} />}
      breadcrumbs={[{ label: "Eat & Drink", href: "/eat-drink" }, { label: entry.navLabel }]}
    >
      <section className="pat-intro">
        <div className="page">
          <div className="pat-intro__body copy stack-24">
            {entry.intro.map((paragraph) => (
              <p className="type-b2" key={paragraph.slice(0, 32)}>
                {paragraph}
              </p>
            ))}
            <Byline author={SITE.editor.name} role={SITE.editor.role} checked={CHECKED} />
            <SourceList sources={entry.sources} retrieved={CHECKED} />
          </div>
        </div>
      </section>

      <section className="pat-strip">
        <div className="page">
          <PhotoStrip
            label={entry.strip.label}
            photos={entry.strip.keys.map(photo)}
            ratio="photo"
          />
        </div>
      </section>

      <section className="pat-lead">
        <div className="page pat-lead__grid">
          <div>
            <Figure
              photo={photo(entry.lead.key)}
              ratio="wide"
              sizes="(max-width: 1023px) 100vw, 856px"
            />
          </div>
          <div className="pat-lead__text">
            <p className="kicker type-l1">{entry.lead.kicker}</p>
            <h2 className="type-d3">{entry.lead.title}</h2>
            {entry.lead.body.map((paragraph) => (
              <p className="type-b2" key={paragraph.slice(0, 32)}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="pat-directory">
        <div className="page">
          <SectionTitle
            kicker={entry.operators.kicker}
            title={entry.operators.title}
            intro={<p>{entry.operators.intro}</p>}
          />
          <OperatorDirectory
            operators={operators}
            basePath={`/eat-drink/${entry.slug}`}
            active={active}
            noun="places to eat"
          />
          <p className="type-c2" style={{ marginTop: "24px", maxWidth: "var(--v4-text)" }}>
            {NO_AGREEMENT_DISCLOSURE} Details taken from each operator&apos;s own site on{" "}
            {OPERATORS_CHECKED}.
          </p>
        </div>
      </section>

      <section className="pat-pair">
        <div className="page">
          <SectionTitle
            kicker={entry.know.kicker}
            title={entry.know.title}
            intro={<p>None of these is a rule. All of them change the meal.</p>}
          />
          <div className="pat-pair__grid">
            {entry.know.items.map((item) => (
              <div key={item.heading} className="stack-12">
                <h3 className="type-h2">{item.heading}</h3>
                <p className="type-b3">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pat-grid">
        <div className="page">
          <SectionTitle kicker={entry.stay.kicker} title={entry.stay.title} />
          <ul className="image-grid image-grid--4">
            {entry.stay.items.map((item) => (
              <li key={item.name} className="stack-12">
                <Figure photo={photo(item.key)} ratio="card" zoom />
                <h3 className="type-h2">{item.name}</h3>
                <p className="type-b3">{item.line}</p>
                <Link className="link type-b3" href={item.href}>
                  See where to stay
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pat-note">
        <div className="page pat-note__grid">
          <LocalNote accent={entry.note.accent}>
            <p>{entry.note.body}</p>
          </LocalNote>
        </div>
      </section>

      <section className="pat-cta">
        <div className="page">
          <div className="stack-24" style={{ maxWidth: "var(--v4-wide)" }}>
            <p className="kicker type-l1">{entry.close.kicker}</p>
            <h2 className="type-d2">{entry.close.title}</h2>
            <p className="type-b2">{entry.close.body}</p>
            <div>
              <a
                className="button button--primary"
                href={entry.close.action.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {entry.close.action.label}
              </a>
            </div>
            <nav aria-label="Practical information" className="stack-12">
              <p className="kicker type-l1">Before you go</p>
              <ul
                className="index-list__items"
                style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}
              >
                {entry.practical.map((item) => (
                  <li key={item.href}>
                    <Link className="link type-b3" href={item.href}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
