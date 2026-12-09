/**
 * The ten places of the shire, as the place page consumes them.
 *
 * The shape is the page, not a pattern library: a hero line, three or four
 * sentences of introduction, FOUR editorial sections with headings a person
 * would actually use, then where to eat, where to stay, how to get there and
 * the guides worth reading. Every place answers the same questions in the same
 * order, and no two places have the same rhythm.
 *
 * House rules this file keeps:
 *   - No price, no rating, no opening hour, no phone number, no address we
 *     have not read from the authority that publishes it.
 *   - Where a figure would sit, the entry links the authority instead.
 *   - Photographs are keys from ALL_PHOTOS, never a caption written here: the
 *     library owns the caption and the credit, so a corrected library corrects
 *     the page.
 *   - No photograph appears twice on a page.
 *   - Nothing here says how the site was made.
 */

import { ALL_PHOTOS, type LibraryPhoto } from "@/data/photo-index";

/** The label and link of a source, or of somewhere to read next. */
export type Source = { label: string; href?: string };

/** The shape a photograph is cut to. Declared here so the data owns nothing of the kit. */
export type PlaceRatio = "wide" | "photo" | "square" | "portrait" | "tall";

/** Which of the kit's non-uniform grids a section uses. Never one repeated grid. */
export type PlaceLayout = "lead" | "pair" | "below";

export type PlaceSection = {
  /** A heading a person would use, not a label. */
  heading: string;
  /** Two or three short paragraphs. */
  body: string[];
  /** Absent where the library holds no honest photograph of the thing. */
  photo?: LibraryPhoto;
  ratio?: PlaceRatio;
  layout?: PlaceLayout;
};

export type PlaceBand = {
  heading: string;
  line: string;
  /** Read next, or the authority that publishes the figure. */
  links: Source[];
};

export type Place = {
  slug: string;
  name: string;
  /** The script line above the hero title. The page's one script accent. */
  kicker: string;
  /** One line under the hero title. */
  line: string;
  heroPhoto: LibraryPhoto;
  /** Three or four sentences. */
  intro: string;
  /** Exactly four. */
  sections: PlaceSection[];
  eat: PlaceBand;
  stay: PlaceBand;
  getting: PlaceBand;
  guides: PlaceBand;
  sources: Source[];
  checked: string;
};

/** The date a person last read these pages against their sources. */
export const PLACES_CHECKED = "5 December 2026";

function photo(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) throw new Error(`places.ts: unknown photograph key "${key}"`);
  return record;
}

/* ────────────────────────────────────────────────────────────────
 * Sources, named once and reused
 * ──────────────────────────────────────────────────────────────── */

const VISIT_NOOSA = "https://www.visitnoosa.com.au/destinations";
const COUNCIL_BEACHES =
  "https://www.noosa.qld.gov.au/Community/About-Noosa/Noosa-Beaches-Beach-Safety";
const COUNCIL_DOGS =
  "https://www.noosa.qld.gov.au/Community/About-Noosa/Animals-and-Pets/Dog-Friendly-Areas";
const COUNCIL_PARKING =
  "https://www.noosa.qld.gov.au/Services-and-Facilities/Parking-and-Transport";
const COUNCIL_FERRY =
  "https://www.noosa.qld.gov.au/Community/About-Noosa/Noosa-North-Shore-Ferry";
const QPWS_NOOSA = "https://parks.qld.gov.au/parks/noosa";
const QPWS_COASTAL = "https://parks.qld.gov.au/parks/noosa/journeys/coastal-walk";
const PEREGIAN_MARKETS = "https://peregiansurfclub.com.au/pages/peregian-markets";
const FERRY_OPERATOR = "https://noosa-northshoreferries.com.au/";
const COOLOOLA = "https://parks.qld.gov.au/parks/cooloola";
const COOLOOLA_DRIVING = "https://parks.qld.gov.au/parks/cooloola/journeys/driving-summary";
const KGARI = "https://parks.qld.gov.au/parks/kgari-fraser";

const source = (label: string, href: string): Source => ({ label, href });
const read = (label: string, href: string): Source => ({ label, href });

/* ────────────────────────────────────────────────────────────────
 * The ten places
 * ──────────────────────────────────────────────────────────────── */

const noosaHeads: Place = {
  slug: "noosa-heads",
  name: "Noosa Heads",
  kicker: "The bay and the point",
  line: "A patrolled beach, a national park over the point, and the river mouth at the end of the street.",
  heroPhoto: photo("headlandView"),
  intro:
    "I live up the hill from the bay, and I still read the sign at the top of the beach before I swim. Main Beach runs north from the headland with the boardwalk and the pandanus behind it, and the surf club sits about halfway along. Behind the sand the national park takes over the point. Everything here starts from the same street, which is the whole argument for staying here.",
  sections: [
    {
      heading: "The beach is the reason, and it is patrolled",
      body: [
        "Main Beach is the patrolled one, and the sign at the top of the sand lists the warnings for the day. The timber boardwalk behind it runs under the pandanus, with benches and the odd cafe table, and on a hot afternoon that shade is the best seat in the shire.",
        "Little Cove, around the corner, has no lifesaving service and a sign that says so.",
      ],
      photo: photo("beachNoosaHeadsSLSC2"),
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "The walk worth doing",
      body: [
        "The coastal track leaves the headland car park and follows the coast south, past Hell's Gates, to bays you can only reach on foot. Turn back whenever you like.",
        "I read the park's alerts on the morning I go. A closed track is closed for a reason.",
      ],
      photo: photo("beachNoosaHeadlandbeach"),
      ratio: "portrait",
      layout: "pair",
    },
    {
      heading: "Where the coffee is",
      body: [
        "The Junction is ten minutes up the hill, with more cafes, shorter queues and none of the beachfront prices. Hastings Street is at the end of the road and it does a good breakfast too.",
        "I would cross the hill for a coffee. I would not cross the shire for one.",
      ],
      photo: photo("townNoosaHeadsboardwalk"),
      ratio: "photo",
      layout: "below",
    },
    {
      heading: "What nobody tells you",
      body: [
        "The headland car park fills early in summer. The walk back from the far end of the beach is longer than it looks. The sand at the river end moves with the tide and the dredging, so the beach you saw last year is not quite the beach you get. None of that stops me going; it decides what time I set off.",
      ],
    },
  ],
  eat: {
    heading: "Where to eat",
    line: "Hastings Street is the eating strip and it starts at the bottom of the hill. The Junction is the same distance in the other direction and the prices are not the same.",
    links: [
      read("Eating on Hastings Street", "/eat-drink/hastings-street"),
      read("Eating in Noosa Junction", "/eat-drink/noosa-junction"),
      read("Coffee and breakfast", "/eat-drink/coffee-and-breakfast"),
    ],
  },
  stay: {
    heading: "Where to stay",
    line: "The beachfront strip is the expensive base. The streets up the hill are quieter at night and still a walk from the sand.",
    links: [read("What we hold at the Heads", "/stay?place=noosa-heads")],
  },
  getting: {
    heading: "How to get there",
    line: "The bus interchange is at Noosa Junction, a short walk up the hill, and the council publishes the routes, the fares and the parking rules. The ferry crosses the river from Tewantin.",
    links: [
      source("Parking and transport", COUNCIL_PARKING),
      read("Getting around", "/plan/getting-around"),
      source("Beach safety and patrol hours", COUNCIL_BEACHES),
    ],
  },
  guides: {
    heading: "Read next",
    line: "The pages worth reading before you arrive.",
    links: [
      read("Noosa National Park", "/see-do/national-park"),
      read("The beaches", "/see-do/beaches"),
      read("Walks", "/see-do/walks"),
      read("The coastal walk", "/guides/coastal-walk"),
      read("Surf", "/see-do/surf"),
      read("On the water", "/see-do/water"),
      read("With kids", "/see-do/with-kids"),
      read("When it rains", "/see-do/rainy-day"),
      read("Fishing", "/see-do/fishing"),
    ],
  },
  sources: [
    source("Visit Noosa — destinations", VISIT_NOOSA),
    source("Noosa Council — beaches and beach safety", COUNCIL_BEACHES),
    source("Noosa Council — parking and transport", COUNCIL_PARKING),
    source("QPWS — Noosa National Park", QPWS_NOOSA),
    source("QPWS — the coastal walk", QPWS_COASTAL),
  ],
  checked: PLACES_CHECKED,
};

const hastingsStreet: Place = {
  slug: "hastings-street",
  name: "Hastings Street",
  kicker: "One street, and the sand",
  line: "From the river jetty to the national park, with the beach on one side and the shops on the other.",
  heroPhoto: photo("hastings"),
  intro:
    "Hastings Street is the one street in the shire that everyone walks. It runs from the river jetty at the western end to the national park at the eastern end, and the whole thing takes ten minutes end to end. The footpath is wide, the tables are outside, and the pandanus and poinciana shade it. It is also the most expensive street in the shire, and in the school holidays it is the busiest.",
  sections: [
    {
      heading: "It is short, and that is the charm",
      body: [
        "The street is a few hundred metres. Most people walk it twice a day and think nothing of it.",
        "The interesting parts are the lanes and the arcades off it, where the shops are smaller and the prices are not quite the same.",
        "Walk it once for the look and once for the shops. By the second morning you will have a bench you sit on and a coffee you order without looking, and the street stops feeling like an attraction.",
      ],
      photo: photo("townHastingsStreetNoosa2"),
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "The tables are the point",
      body: [
        "The restaurants put their tables on the footpath and the beach is a few steps away. In December you will wait for one. In May you will get the one by the window.",
      ],
      photo: photo("townBoardwalkBistroon2"),
      ratio: "photo",
      layout: "pair",
    },
    {
      heading: "The car is the problem",
      body: [
        "Parking on the street is time-limited and the car parks fill early. The bus interchange at Noosa Junction is a short walk up the hill, and the walk down is easier than the walk back. If you are staying on the strip, leave the car where it is and take the bus.",
      ],
      photo: photo("townHastingsStreetNoosa4"),
      ratio: "portrait",
      layout: "below",
    },
    {
      heading: "Go early, or go in May",
      body: [
        "The street is at its best before nine, when the tables are empty and the light is on the pandanus. In the Christmas and Easter weeks it is the busiest place in the shire, and you will queue for a table and for a park. I would not book a table here in the second week of January.",
      ],
    },
  ],
  eat: {
    heading: "Where to eat",
    line: "This is the eating strip, and the menus are priced for it. The Junction and the river are ten minutes away and cheaper.",
    links: [
      read("Eating on Hastings Street", "/eat-drink/hastings-street"),
      read("Coffee and breakfast", "/eat-drink/coffee-and-breakfast"),
    ],
  },
  stay: {
    heading: "Where to stay",
    line: "The beachfront is the most expensive base in the shire and the only one where the car stays parked all week.",
    links: [read("What we hold on the strip", "/stay?place=hastings-street")],
  },
  getting: {
    heading: "How to get there",
    line: "Walk it, and leave the car somewhere you can leave it. The council publishes the current parking rules and the time limits.",
    links: [
      source("Parking and transport", COUNCIL_PARKING),
      read("Getting around", "/plan/getting-around"),
      read("Parking", "/plan/parking"),
    ],
  },
  guides: {
    heading: "Read next",
    line: "The pages worth reading before you arrive.",
    links: [
      read("Eating on Hastings Street", "/eat-drink/hastings-street"),
      read("Coffee and breakfast", "/eat-drink/coffee-and-breakfast"),
      read("The beaches", "/see-do/beaches"),
      read("Noosa National Park", "/see-do/national-park"),
      read("Walks", "/see-do/walks"),
      read("With kids", "/see-do/with-kids"),
      read("When it rains", "/see-do/rainy-day"),
      read("A first week", "/guides/first-week"),
      read("Surf", "/see-do/surf"),
    ],
  },
  sources: [
    source("Visit Noosa — destinations", VISIT_NOOSA),
    source("Noosa Council — parking and transport", COUNCIL_PARKING),
    source("Noosa Council — beaches and beach safety", COUNCIL_BEACHES),
    source("QPWS — Noosa National Park", QPWS_NOOSA),
  ],
  checked: PLACES_CHECKED,
};

const noosaJunction: Place = {
  slug: "noosa-junction",
  name: "Noosa Junction",
  kicker: "The shire's everyday centre",
  line: "The bus interchange, the bars, the coffee and the shops people actually use.",
  heroPhoto: photo("townNoosaBusStation"),
  intro:
    "Noosa Junction is the part of Noosa Heads that does not sell itself. It sits up the hill from Hastings Street, around the bus interchange, and it is where the shire's shops, bars, cafes and services are. The street names are different and so are the prices. The sand is a walk or a bus ride down the hill.",
  sections: [
    {
      heading: "The interchange is the reason to stay here",
      body: [
        "The bus interchange is the shire's hub. From it the buses run to Hastings Street, to Noosaville, to Tewantin and down the coast. If you are here for a week and you do not want to drive, this is the base that makes the rest of the shire reachable.",
        "The council publishes the routes and the fares, and the operator publishes the timetable. We print neither, because both change. Ask at the interchange, because the routes move more often than the maps do.",
      ],
      photo: photo("townTransLinkbusNo"),
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "It is where the shire eats",
      body: [
        "The restaurants here are priced for locals, not for the strip, and the coffee culture does not close in winter.",
        "Our eating guide covers the Junction alongside the beachfront and the river, and says what each one is for.",
        "I eat here more often than on the strip. The room is louder and the bill is smaller.",
      ],
    },
    {
      heading: "Read the sign, not the car",
      body: [
        "The car parks around the Junction are time-limited and the signs say exactly how long. The lock-it-or-lose-it signs are not decoration: take the valuables out of the car, and check the time limit before you walk off.",
      ],
      photo: photo("townLockItor2"),
      ratio: "photo",
      layout: "pair",
    },
    {
      heading: "It is not the beach, and it does not pretend to be",
      body: [
        "What you get instead is a street of shops that stay open in the evening and a base that costs less than the beachfront. The traffic is real and the signage is not always pretty. That is the trade. If the beach is the reason you came, stay at the beach; if the shire is the reason, stay here.",
      ],
    },
  ],
  eat: {
    heading: "Where to eat",
    line: "The Junction's restaurants are not the ones on the beachfront, and the prices are not either.",
    links: [
      read("Eating in Noosa Junction", "/eat-drink/noosa-junction"),
      read("Coffee and breakfast", "/eat-drink/coffee-and-breakfast"),
    ],
  },
  stay: {
    heading: "Where to stay",
    line: "We hold no place to stay in the Junction itself yet. The streets between the Junction and the beach are a walk either way, and the beachfront is ten minutes down the hill.",
    links: [
      read("Everything we hold", "/stay"),
      read("What we hold at the Heads", "/stay?place=noosa-heads"),
    ],
  },
  getting: {
    heading: "How to get there",
    line: "The interchange is the shire's bus hub and the walk down to the beach is short. The council publishes the routes, the fares and the parking rules.",
    links: [
      read("Getting around", "/plan/getting-around"),
      read("Parking", "/plan/parking"),
      source("Parking and transport", COUNCIL_PARKING),
    ],
  },
  guides: {
    heading: "Read next",
    line: "The pages worth reading before you arrive.",
    links: [
      read("Eating in Noosa Junction", "/eat-drink/noosa-junction"),
      read("Coffee and breakfast", "/eat-drink/coffee-and-breakfast"),
      read("Getting around", "/plan/getting-around"),
      read("The beaches", "/see-do/beaches"),
      read("With kids", "/see-do/with-kids"),
      read("When it rains", "/see-do/rainy-day"),
      read("A first week", "/guides/first-week"),
      read("Surf", "/see-do/surf"),
      read("Parking", "/plan/parking"),
    ],
  },
  sources: [
    source("Visit Noosa — destinations", VISIT_NOOSA),
    source("Noosa Council — parking and transport", COUNCIL_PARKING),
    source("Noosa Council — beaches and beach safety", COUNCIL_BEACHES),
  ],
  checked: PLACES_CHECKED,
};

const noosaville: Place = {
  slug: "noosaville",
  name: "Noosaville",
  kicker: "The river",
  line: "Gympie Terrace on the water, the marina, the ferry, and most of the shire's apartments.",
  heroPhoto: photo("waterNoosaRiverupstream"),
  intro:
    "Noosaville is the river town. Gympie Terrace runs along the northern bank with jetties, marinas, cafes and apartments on the water side and the road on the other. This is where most of the shire's self-contained apartments are, and where the ferry from Tewantin lands. The beach is a bus ride or a drive away, and that is the trade.",
  sections: [
    {
      heading: "The river is the street",
      body: [
        "Boats moor at the jetties, kayaks and paddle boards go out from the foreshore, and the Boathouse floats on the water. If you want to be on the river rather than beside it, this is the place.",
        "In the late afternoon the light on the water is the best in the shire.",
      ],
      photo: photo("waterNoosawaters"),
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "It is the apartment base",
      body: [
        "Most of the shire's self-contained apartments are here, and they usually cost less than the beachfront. The trade is the distance to the sand.",
        "A week here is a week of river, and the beach becomes a trip rather than a doorstep.",
        "The apartments look at the water rather than the surf. You will spend the first morning finding the boat ramp and the last one watching the light go.",
      ],
      photo: photo("townNoosaQuays"),
      ratio: "photo",
      layout: "pair",
    },
    {
      heading: "The market is on Weyba Road, not on the river",
      body: [
        "The Noosa Farmers Market sets up on Weyba Road, a short drive from Gympie Terrace. The market's own page carries the day and the trading hours, and we do not print either here because they change with the season. Go early, buy the bread, and be gone before the car park fills.",
      ],
      photo: photo("townNoosafarmersmarket2"),
      ratio: "square",
      layout: "below",
    },
    {
      heading: "A wet week is a wet road",
      body: [
        "The Terrace is a road as much as a promenade. On a still evening the water is worth it. In a wet week it is a wet road, and the shire's best wet-weather plan is somewhere else. The rain does not stop the river, and the river is the reason to be here at all.",
      ],
    },
  ],
  eat: {
    heading: "Where to eat",
    line: "The Terrace is the eating strip here, and the Boathouse is the table on the water.",
    links: [
      read("Eating in Noosaville", "/eat-drink/noosaville"),
      read("Coffee and breakfast", "/eat-drink/coffee-and-breakfast"),
    ],
  },
  stay: {
    heading: "Where to stay",
    line: "Apartments on the riverfront, resorts near the marina, and a holiday park on the bank. All of them are a bus ride from the sand.",
    links: [read("What we hold on the river", "/stay?place=noosaville")],
  },
  getting: {
    heading: "How to get there",
    line: "The ferry lands at Noosaville from Tewantin, the buses run to Hastings Street and the Junction, and the council publishes the routes and the fares. Parking on the Terrace is signed and time-limited.",
    links: [
      read("Getting around", "/plan/getting-around"),
      source("Parking and transport", COUNCIL_PARKING),
      source("Noosa Council — the North Shore ferry", COUNCIL_FERRY),
    ],
  },
  guides: {
    heading: "Read next",
    line: "The pages worth reading before you arrive.",
    links: [
      read("Eating in Noosaville", "/eat-drink/noosaville"),
      read("On the water", "/see-do/water"),
      read("The river", "/guides/noosa-river"),
      read("Fishing", "/see-do/fishing"),
      read("With kids", "/see-do/with-kids"),
      read("When it rains", "/see-do/rainy-day"),
      read("Getting around", "/plan/getting-around"),
      read("The beaches", "/see-do/beaches"),
      read("A first week", "/guides/first-week"),
    ],
  },
  sources: [
    source("Visit Noosa — destinations", VISIT_NOOSA),
    source("Noosa Council — the North Shore ferry", COUNCIL_FERRY),
    source("Noosa Council — parking and transport", COUNCIL_PARKING),
  ],
  checked: PLACES_CHECKED,
};

const sunshineBeach: Place = {
  slug: "sunshine-beach",
  name: "Sunshine Beach",
  kicker: "South of the headland",
  line: "An exposed surf beach, a surf club on the rise, and the coastal walk at the northern end.",
  heroPhoto: photo("sunshine"),
  intro:
    "Sunshine Beach is the surf beach south of the headland. It faces the open ocean rather than the bay, so the swell is bigger and the wind matters more. The surf club sits on the rise above the sand, and the coastal walk from Noosa Heads comes out at the northern end. Behind the beach the streets are houses, not resorts.",
  sections: [
    {
      heading: "This is a surf beach, not a bay",
      body: [
        "The swell comes straight in from the ocean. On a big day the flags move and the sand is the only safe place to stand.",
        "The patrolled section is a section of a long beach rather than the whole thing, and if the flags are not up, the beach is not being watched. Read the board at the top of the sand, not the forecast.",
      ],
      photo: photo("beachNoosaQueenslandSunshine"),
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "The walk ends here",
      body: [
        "The coastal walk from the Noosa Heads car park finishes at Sunshine Beach. Do it in the morning, stop at the surf club for lunch, and take the bus back rather than walking the road. That is the sensible version. The bus stop is at the bottom of the hill, and the operator publishes the timetable.",
      ],
      photo: photo("sunshineClub"),
      ratio: "photo",
      layout: "pair",
    },
    {
      heading: "The village is residential",
      body: [
        "Behind the beach the streets are houses. That is the appeal for a week and the reason there is less to do after dark. The shops and cafes are a short strip, and they are enough for a morning.",
        "There is no resort here and no strip to speak of. A week is sand, a walk, a book and lunch at the club.",
      ],
      photo: photo("beachCastawaystoLake"),
      ratio: "square",
      layout: "below",
    },
    {
      heading: "The hill is the last thing you do",
      body: [
        "The walk back up from the sand is a hill, and it is steeper than it looks from the top. Park high or park early. In summer the spaces near the surf club go quickly. The club is at the top of the hill, which is the reward for the climb.",
      ],
    },
  ],
  eat: {
    heading: "Where to eat",
    line: "A short strip of cafes behind the beach, and the surf club for a long lunch.",
    links: [read("Coffee and breakfast", "/eat-drink/coffee-and-breakfast")],
  },
  stay: {
    heading: "Where to stay",
    line: "We hold no place to stay at Sunshine Beach yet. The streets behind the beach are houses, and the next bases north are Peregian and Noosa Heads.",
    links: [
      read("Everything we hold", "/stay"),
      read("Peregian Beach", "/destinations/peregian-beach"),
    ],
  },
  getting: {
    heading: "How to get there",
    line: "The buses run along the coast road between Peregian, Sunshine Beach and Noosa Heads, and the council publishes the routes and the fares. Parking near the surf club is limited in summer.",
    links: [
      read("Getting around", "/plan/getting-around"),
      source("Beach safety and patrol hours", COUNCIL_BEACHES),
    ],
  },
  guides: {
    heading: "Read next",
    line: "The pages worth reading before you arrive.",
    links: [
      read("Surf", "/see-do/surf"),
      read("The coastal walk", "/guides/coastal-walk"),
      read("Walks", "/see-do/walks"),
      read("The beaches", "/see-do/beaches"),
      read("With kids", "/see-do/with-kids"),
      read("Fishing", "/see-do/fishing"),
      read("On the water", "/see-do/water"),
      read("When it rains", "/see-do/rainy-day"),
      read("A first week", "/guides/first-week"),
    ],
  },
  sources: [
    source("Visit Noosa — destinations", VISIT_NOOSA),
    source("Noosa Council — beaches and beach safety", COUNCIL_BEACHES),
    source("QPWS — the coastal walk", QPWS_COASTAL),
  ],
  checked: PLACES_CHECKED,
};

const peregianBeach: Place = {
  slug: "peregian-beach",
  name: "Peregian Beach",
  kicker: "The village south of the point",
  line: "A patrolled beach, a square of shops, and a market twice a month.",
  heroPhoto: photo("beachPeregianBeach"),
  intro:
    "Peregian Beach is the village south of Sunshine Beach. It has a patrolled beach, a square of shops and cafes behind it, and a market on the first and third Sunday of the month. It is smaller than Noosa Heads and it feels like a neighbourhood rather than a resort. A week here is a week of beach, walks and the square.",
  sections: [
    {
      heading: "The square is the village",
      body: [
        "A few streets of shops and cafes behind the beach, with tables outside. It is small enough to learn in a day and quiet enough to read in.",
        "Walk it once, find the coffee and the bakery, and the rest of the week arranges itself.",
        "The square is the whole village. Sit down with a coffee and you will see the same faces twice before you finish it.",
      ],
      photo: photo("beachShopsinPeregian"),
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "The market is the fortnightly fixture",
      body: [
        "The Peregian Beach Markets run on the first and third Sunday of the month, run by the surf club. It is the village's busiest morning and the easiest way to meet the place. It is the one morning the whole village turns up.",
        "The club's own page carries the trading hours, and it is the authority if the two ever disagree.",
      ],
      photo: photo("peregian"),
      ratio: "photo",
      layout: "pair",
    },
    {
      heading: "The sand runs for kilometres",
      body: [
        "The beach runs north towards Sunshine Beach and south towards Coolum, with dune scrub and casuarinas behind it. The patrolled section is marked and the rest is not. The dunes are low, so the wind comes through. The sand is long enough to walk off a week of breakfasts.",
      ],
      photo: photo("beachPeregianBeach3"),
      ratio: "portrait",
      layout: "below",
    },
    {
      heading: "It is a drive from Noosa",
      body: [
        "Peregian is about ten minutes south of Noosa Heads by car and a bus ride along the coast road. Anything that is not here is a drive. That is the point for a week and the problem for a weekend. I would not do it as a day trip from the strip; it is a place to stay.",
      ],
    },
  ],
  eat: {
    heading: "Where to eat",
    line: "The square is where you eat, and it is a short walk from the sand.",
    links: [read("Coffee and breakfast", "/eat-drink/coffee-and-breakfast")],
  },
  stay: {
    heading: "Where to stay",
    line: "We hold no place to stay at Peregian yet. The village streets are houses and apartments within a walk of the beach, and a week is the usual booking.",
    links: [
      read("Everything we hold", "/stay"),
      read("Sunshine Beach", "/destinations/sunshine-beach"),
    ],
  },
  getting: {
    heading: "How to get there",
    line: "The buses run along the coast road between Coolum, Peregian, Sunshine Beach and Noosa Heads. The beach is patrolled in a marked section; the rest is not.",
    links: [
      read("Getting around", "/plan/getting-around"),
      source("Beach safety and patrol hours", COUNCIL_BEACHES),
    ],
  },
  guides: {
    heading: "Read next",
    line: "The pages worth reading before you arrive.",
    links: [
      read("The beaches", "/see-do/beaches"),
      read("Surf", "/see-do/surf"),
      read("Walks", "/see-do/walks"),
      read("With kids", "/see-do/with-kids"),
      read("Fishing", "/see-do/fishing"),
      read("Coffee and breakfast", "/eat-drink/coffee-and-breakfast"),
      read("When it rains", "/see-do/rainy-day"),
      read("A first week", "/guides/first-week"),
      read("Getting around", "/plan/getting-around"),
    ],
  },
  sources: [
    source("Visit Noosa — destinations", VISIT_NOOSA),
    source("Noosa Council — beaches and beach safety", COUNCIL_BEACHES),
    source("Peregian Beach Surf Life Saving Club — the markets", PEREGIAN_MARKETS),
  ],
  checked: PLACES_CHECKED,
};

const otherBeaches: Place = {
  slug: "other-beaches",
  name: "The park bays and the Spit",
  kicker: "The rest of the coast",
  line: "Little Cove, Granite Bay, Hell's Gates and Alexandria Bay: the sand you can only reach on foot.",
  heroPhoto: photo("hellsGate"),
  intro:
    "Past the end of Hastings Street the coast stops being a beach with a road behind it. Little Cove is the first of the small bays, then Granite Bay under the headland, then Hell's Gates and Alexandria Bay, which is the biggest and the furthest on foot. None of them is patrolled. The Spit, at the river mouth, is the other end of the story.",
  sections: [
    {
      heading: "There is no lifesaving service",
      body: [
        "Little Cove, Granite Bay and Alexandria Bay are not patrolled, and the signs on the beaches say so. Take the water seriously, and swim at Main Beach if you want the flags.",
        "The water in the bays is clear and the sand is often empty, which is the whole reason to walk in. They stay quiet even on a busy day, and that is the trade for the walk.",
      ],
      photo: photo("beachLittleCoveNoosa6"),
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "The bays are the reward for the walk",
      body: [
        "The coastal track passes each of them, one after the other, and each one is quieter than the last. The park's own journey page gives the distance and the current alerts, and it is the authority on closures.",
        "Alexandria Bay is the furthest and the biggest, and most people turn back before it. I take the first bay on a hot day and the last one when I have the morning.",
      ],
      photo: photo("beachGraniteBayRocks"),
      ratio: "photo",
      layout: "pair",
    },
    {
      heading: "The Spit is a different place",
      body: [
        "At the river mouth the sand is managed, the dog beach is a council matter and the shoreline changes with the tide and the dredging. Check the council's map rather than last year's advice. It is the one stretch of sand on this page with a road beside it.",
      ],
    },
    {
      heading: "Carry water, and check the alerts",
      body: [
        "There is no kiosk in the bays and no tap on the track. Fill a bottle before you leave the car park, and read the park's alerts on the morning you go. A closed track is closed for a reason.",
      ],
      photo: photo("beachAlexandriaBayand"),
      ratio: "portrait",
      layout: "below",
    },
  ],
  eat: {
    heading: "Where to eat",
    line: "There is nowhere to eat in the bays. Hastings Street is five minutes from Little Cove, and the park edge has nothing.",
    links: [
      read("Eating on Hastings Street", "/eat-drink/hastings-street"),
      read("Coffee and breakfast", "/eat-drink/coffee-and-breakfast"),
    ],
  },
  stay: {
    heading: "Where to stay",
    line: "There is nowhere to stay in the bays. Little Cove has houses and apartments around a small beach, and Hastings Street is the closest base to the walk.",
    links: [
      read("What we hold at the Heads", "/stay?place=noosa-heads"),
      read("What we hold on the strip", "/stay?place=hastings-street"),
    ],
  },
  getting: {
    heading: "How to get there",
    line: "The tracks start at the Noosa Heads car park and at the end of Hastings Street. The park publishes the distances and the alerts; the council publishes the dog areas and the beach safety rules.",
    links: [
      source("QPWS — the coastal walk", QPWS_COASTAL),
      source("Noosa Council — dog friendly areas", COUNCIL_DOGS),
      source("Beach safety and patrol hours", COUNCIL_BEACHES),
    ],
  },
  guides: {
    heading: "Read next",
    line: "The pages worth reading before you arrive.",
    links: [
      read("Noosa National Park", "/see-do/national-park"),
      read("The coastal walk", "/guides/coastal-walk"),
      read("Walks", "/see-do/walks"),
      read("The beaches", "/see-do/beaches"),
      read("Surf", "/see-do/surf"),
      read("Fishing", "/see-do/fishing"),
      read("With kids", "/see-do/with-kids"),
      read("Travelling with a dog", "/plan/pets"),
      read("When it rains", "/see-do/rainy-day"),
    ],
  },
  sources: [
    source("Visit Noosa — destinations", VISIT_NOOSA),
    source("QPWS — Noosa National Park", QPWS_NOOSA),
    source("QPWS — the coastal walk", QPWS_COASTAL),
    source("Noosa Council — beaches and beach safety", COUNCIL_BEACHES),
    source("Noosa Council — dog friendly areas", COUNCIL_DOGS),
  ],
  checked: PLACES_CHECKED,
};

const tewantin: Place = {
  slug: "tewantin",
  name: "Tewantin",
  kicker: "Up the river",
  line: "The marina, the main street, the ferry to the North Shore, and the town the timber came through.",
  heroPhoto: photo("tewantinMain"),
  intro:
    "Tewantin sits up the river from Noosaville, where the Noosa River meets Lake Doonella and the marina at Noosa Harbour. It is the older town: the main street is a working street, and the ferry to the North Shore leaves from the end of Moorindil Street. It is also the easiest place in the shire to park. It is not a beach town, and it does not pretend to be.",
  sections: [
    {
      heading: "The ferry is the front door",
      body: [
        "Two car ferries cross from the end of Moorindil Street to the North Shore. The operator's own page carries the timetable and the fares, and the board at the ramp shows the current fare.",
        "We print neither, because both change. The crossing is what most visitors come for, and the reason this is not a beach town.",
      ],
      photo: photo("waterNoosaNorthShore7"),
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "The marina is the working end",
      body: [
        "Noosa Harbour has the marina, the fish market and the boats. It is a working harbour rather than a promenade, and the walk along it is short. The fish market is the reason to stop. It is a lunch, not a stroll.",
      ],
      photo: photo("waterTewantinNoosaHarbour"),
      ratio: "photo",
      layout: "pair",
    },
    {
      heading: "The timber is the history",
      body: [
        "The river carried timber from the hills to the wharves here, and the State Library photographs show logs stacked beside the river in 1889 and the ship Noosa at a wharf. The town has been a working river port for a long time, and the main street still behaves like one. The photographs are the record and the street is the argument.",
      ],
      photo: photo("townStateLibQld6"),
      ratio: "portrait",
      layout: "below",
    },
    {
      heading: "The North Shore is a different shire",
      body: [
        "Cross the ferry and the road runs north through bush to Teewah and the long beach. Vehicle access on that sand needs a permit, and the park publishes the rules and the conditions. Do not take last year's advice out there. Cross with a full tank and a plan, or stay on this side and look at the water.",
      ],
    },
  ],
  eat: {
    heading: "Where to eat",
    line: "The fish market at the marina and the main street. The Terrace at Noosaville is ten minutes down the river.",
    links: [read("Eating in Noosaville", "/eat-drink/noosaville")],
  },
  stay: {
    heading: "Where to stay",
    line: "Motels and apartments around the main street, and a caravan park across the river on the North Shore.",
    links: [read("What we hold at Tewantin", "/stay?place=tewantin")],
  },
  getting: {
    heading: "How to get there",
    line: "The ferry crosses from Moorindil Street, the operator publishes the timetable and the fares, and the council publishes the service. The North Shore road beyond it needs a permit for beach driving, and the park holds that rule.",
    links: [
      source("Noosa Council — the North Shore ferry", COUNCIL_FERRY),
      source("Noosa North Shore Ferries", FERRY_OPERATOR),
      read("Getting around", "/plan/getting-around"),
    ],
  },
  guides: {
    heading: "Read next",
    line: "The pages worth reading before you arrive.",
    links: [
      read("The river", "/guides/noosa-river"),
      read("On the water", "/see-do/water"),
      read("Fishing", "/see-do/fishing"),
      read("Getting around", "/plan/getting-around"),
      read("The beaches", "/see-do/beaches"),
      read("The hinterland", "/guides/hinterland"),
      read("When it rains", "/see-do/rainy-day"),
      read("With kids", "/see-do/with-kids"),
      read("A first week", "/guides/first-week"),
    ],
  },
  sources: [
    source("Visit Noosa — destinations", VISIT_NOOSA),
    source("Noosa Council — the North Shore ferry", COUNCIL_FERRY),
    source("Noosa North Shore Ferries", FERRY_OPERATOR),
    source("QPWS — Cooloola Recreation Area", COOLOOLA),
  ],
  checked: PLACES_CHECKED,
};

const noosaCountry: Place = {
  slug: "noosa-country",
  name: "Noosa Country",
  kicker: "The hinterland",
  line: "Cooroy, Pomona and the hills behind the coast, with the lake at the far end of the river.",
  heroPhoto: photo("wildMountTinbeerwah"),
  intro:
    "Noosa Country is the half of the shire most visitors never see. Cooroy is the town on the highway with the clock in the roundabout and the old bank building on the corner, and Pomona is further north with the hotel on the corner and Mount Tuchekoi behind it. Between them the hills start. This is a drive, not a walk, and the reward is quiet roads and water that is not the ocean.",
  sections: [
    {
      heading: "The towns are small and real",
      body: [
        "Cooroy and Pomona are working towns with a main street, a hotel and a post office. They are not resorts, and the shops close early.",
        "The clock in the Cooroy roundabout is the landmark, and once you have seen it you can navigate the whole town from it. They are the kind of town where the butcher remembers what you bought last week.",
      ],
      photo: photo("wildCooroyClockRoundabout"),
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "The hills are the view",
      body: [
        "Mount Tinbeerwah looks over the river mouth and the coast, and the lookout is in Tewantin National Park. The park publishes the track and the conditions.",
        "Go on a clear morning, because the view is the whole reason. Take the camera, because the coast is a thin line from up there.",
      ],
      photo: photo("wildTewantinNationalPark"),
      ratio: "portrait",
      layout: "pair",
    },
    {
      heading: "The lake is the far water",
      body: [
        "Lake Cootharaba is the big water beyond Tewantin, and the Noosa Everglades sit in the Cooloola Recreation Area at the far end of it. Getting there is a boat trip or a long drive, and the park holds the rules for both. It is the quietest water in the shire and the hardest to reach.",
      ],
      photo: photo("wildCooloolaRegionGreat4"),
      ratio: "photo",
      layout: "below",
    },
    {
      heading: "Fill the tank before you leave the highway",
      body: [
        "The country roads are quiet and the distances are longer than they look on a map. There is a main street in Cooroy and a hotel in Pomona, and not much in between. A wrong turn costs twenty minutes, not five. I fill up in Cooroy and I do not plan a second stop.",
      ],
    },
  ],
  eat: {
    heading: "Where to eat",
    line: "A country hotel with a bistro in Cooroy, and a main street in Pomona. The coast is half an hour away for anything else.",
    links: [read("Coffee and breakfast", "/eat-drink/coffee-and-breakfast")],
  },
  stay: {
    heading: "Where to stay",
    line: "We hold no place to stay in the country yet. Cooroy and Pomona have a main street each, and the lake has camping under the park's rules.",
    links: [read("Everything we hold", "/stay")],
  },
  getting: {
    heading: "How to get there",
    line: "Cooroy and Pomona are on the highway north of the coast, and the lake is beyond Tewantin. The park publishes the access rules for the Cooloola Recreation Area and the conditions on the day.",
    links: [
      source("QPWS — Cooloola Recreation Area", COOLOOLA),
      read("Getting here", "/plan/getting-here"),
      read("Getting around", "/plan/getting-around"),
    ],
  },
  guides: {
    heading: "Read next",
    line: "The pages worth reading before you arrive.",
    links: [
      read("The hinterland", "/guides/hinterland"),
      read("The river", "/guides/noosa-river"),
      read("On the water", "/see-do/water"),
      read("Walks", "/see-do/walks"),
      read("When it rains", "/see-do/rainy-day"),
      read("Fishing", "/see-do/fishing"),
      read("With kids", "/see-do/with-kids"),
      read("Coffee and breakfast", "/eat-drink/coffee-and-breakfast"),
      read("A first week", "/guides/first-week"),
    ],
  },
  sources: [
    source("Visit Noosa — destinations", VISIT_NOOSA),
    source("QPWS — Cooloola Recreation Area", COOLOOLA),
    source("QPWS — Noosa National Park", QPWS_NOOSA),
  ],
  checked: PLACES_CHECKED,
};

const noosaSurrounds: Place = {
  slug: "noosa-surrounds",
  name: "Noosa Surrounds",
  kicker: "Beyond the shire",
  line: "Teewah and Double Island Point, the Cooloola coast, K'Gari and the markets at Eumundi.",
  heroPhoto: photo("beachScolou"),
  intro:
    "North of the river the coast changes character. Teewah Beach runs south from Double Island Point, the Coloured Sands are in the cliffs behind it, and the wreck of the Cherry Venture has sat on the sand since 1973. This is four-wheel-drive country: the beach is a road and the permits are real. None of it is a casual trip.",
  sections: [
    {
      heading: "The beach needs a permit",
      body: [
        "Vehicle access on Teewah and the Cooloola beaches requires a permit, and the park publishes the zones and the conditions. The driving summary on the park's own site is the authority. The sand is a road, and the road has rules.",
        "The wrong preparation turns a good day into a recovery. The permit is the cheap half of the trip.",
      ],
      photo: photo("beachCherryVentureTeewah"),
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "The conditions change daily",
      body: [
        "Sand, tides and creek crossings move. The park publishes a conditions report, and a road that was fine last week can be closed this week. Nothing out here is a casual trip.",
        "Bluebottles wash up on the northern beaches in season, and the sand tracks close after rain. If the report is bad, the beach is shut to you whatever the sun is doing.",
      ],
      photo: photo("beachBlueBottleJellyfish"),
      ratio: "photo",
      layout: "pair",
    },
    {
      heading: "K'Gari is a day or a week, not an hour",
      body: [
        "The island is a national park with its own rules, permits and campgrounds. Treat it as a trip in its own right, and read the park's page before you plan it.",
        "The boardwalk through the rainforest at Central Station is the part most people remember. Give it the time it asks for, because a day trip from the coast is a long drive for a short look.",
      ],
      photo: photo("wildCentralStationon"),
      ratio: "portrait",
      layout: "below",
    },
    {
      heading: "The markets are the easy half",
      body: [
        "Eumundi is in the hills behind the coast, on the highway, and the markets there need no permit and no four-wheel drive. If the sand is closed, the hills are open. It is the fallback I would take over a closed beach, every time.",
      ],
    },
  ],
  eat: {
    heading: "Where to eat",
    line: "There is nothing to eat out on the sand. Eumundi is the easy stop on the way, and the markets are the reason to break the drive.",
    links: [read("Coffee and breakfast", "/eat-drink/coffee-and-breakfast")],
  },
  stay: {
    heading: "Where to stay",
    line: "Camping zones along the beach, managed by the park, and campgrounds on K'Gari. We hold no operator out here yet.",
    links: [read("Everything we hold", "/stay")],
  },
  getting: {
    heading: "How to get there",
    line: "The park publishes the driving rules, the permits and the conditions for Cooloola and K'Gari. The council publishes beach safety, and the ferry operator publishes the crossing.",
    links: [
      source("QPWS — the Cooloola driving summary", COOLOOLA_DRIVING),
      source("QPWS — Cooloola Recreation Area", COOLOOLA),
      source("QPWS — K'Gari", KGARI),
      source("Beach safety and patrol hours", COUNCIL_BEACHES),
    ],
  },
  guides: {
    heading: "Read next",
    line: "The pages worth reading before you arrive.",
    links: [
      read("The river", "/guides/noosa-river"),
      read("On the water", "/see-do/water"),
      read("Fishing", "/see-do/fishing"),
      read("The beaches", "/see-do/beaches"),
      read("The hinterland", "/guides/hinterland"),
      read("Getting here", "/plan/getting-here"),
      read("With kids", "/see-do/with-kids"),
      read("When it rains", "/see-do/rainy-day"),
      read("A first week", "/guides/first-week"),
    ],
  },
  sources: [
    source("Visit Noosa — destinations", VISIT_NOOSA),
    source("QPWS — Cooloola Recreation Area", COOLOOLA),
    source("QPWS — the Cooloola driving summary", COOLOOLA_DRIVING),
    source("QPWS — K'Gari", KGARI),
    source("Noosa Council — beaches and beach safety", COUNCIL_BEACHES),
  ],
  checked: PLACES_CHECKED,
};

/* ────────────────────────────────────────────────────────────────
 * The set
 * ──────────────────────────────────────────────────────────────── */

export const PLACES: Place[] = [
  noosaHeads,
  hastingsStreet,
  noosaJunction,
  noosaville,
  sunshineBeach,
  peregianBeach,
  otherBeaches,
  tewantin,
  noosaCountry,
  noosaSurrounds,
];

export const PLACE_SLUGS = PLACES.map((place) => place.slug);

export function getPlace(slug: string): Place | undefined {
  return PLACES.find((place) => place.slug === slug);
}
