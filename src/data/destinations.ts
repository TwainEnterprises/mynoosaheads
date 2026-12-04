/**
 * MSN-3200 v3 rework — /destinations content module.
 *
 * OWNER: victor (content-pages lane). Pages import from here; nothing else
 * edits it.
 *
 * Ten destinations, grouped into three bands (coast / river & town /
 * hinterland & beyond). Same editorial policy as the other v3 modules: no
 * distances we cannot source, no opening hours, no prices, no invented
 * businesses. Where we hold no honest photograph of a place, the card is
 * text-only rather than reusing an unrelated image.
 */

import { CATEGORY_PHOTOS, type WikimediaPhoto } from "@/data/photos";

export type SourceLink = { label: string; href: string };

export type Destination = {
  id: string;
  /** Small label above the name — the kind of place it is. */
  eyebrow: string;
  name: string;
  standfirst: string;
  body: string[];
  /** Short "worth knowing" points. */
  notes: string[];
  photo?: WikimediaPhoto;
  /** Where to verify the detail this card leans on. */
  check: SourceLink;
};

const webcams = CATEGORY_PHOTOS["webcams"];
const thingsToDo = CATEGORY_PHOTOS["things-to-do"];
const accommodation = CATEGORY_PHOTOS["accommodation"];
const park = CATEGORY_PHOTOS["noosa-national-park"];
const boats = CATEGORY_PHOTOS["boats-and-watercraft"];

export const DESTINATIONS_HERO: WikimediaPhoto = webcams.hero;

export const DESTINATIONS_INTRO = {
  eyebrow: "Destinations · Noosa",
  title: "Ten places, one shire",
  standfirst:
    "Noosa is a string of villages rather than a town: the headland and its beach, the river towns behind it, the beach villages to the south, and a hinterland of hills and country towns. Here is what each one is, and who it suits.",
  paragraphs: [
    "The most common mistake in planning a Noosa trip is treating the shire as one place. A resort on Hastings Street and a farm stay in the hills behind Pomona are both ‘Noosa’, and they are forty minutes and a whole mood apart. The other mistake is trying to see all of it — the shire is small, but the coast and the hinterland want different days.",
    "Everything below is grouped the way the geography works: the coast first, then the river and the town, then the country and the day trips beyond it. Each card links to the authority that can tell you what is open when you arrive.",
  ],
  jumpLabel: "Jump to a band",
} as const;

export const DESTINATIONS: Destination[] = [
  {
    id: "noosa-heads",
    eyebrow: "The headland",
    name: "Noosa Heads",
    standfirst:
      "Bay, beach, national park and river within walking distance of each other — the place most people mean when they say Noosa.",
    body: [
      "Noosa Heads sits on the point where the river meets the sea. Main Beach runs north along the bay, the national park wraps the headland to the south and east, and Hastings Street is the strip that joins them. It is the only part of the shire where you can genuinely leave the car parked for a week.",
      "It is also the busiest and most expensive part of the shire, and the one with the least parking. If walking to the beach and the headland is the point of the trip, this is the base. If you want a yard, a driveway and a quiet street, look at the villages instead.",
    ],
    notes: [
      "Main Beach is the patrolled, year-round swimming beach",
      "The coastal walk starts at the end of the boardwalk behind Main Beach",
      "Parking is scarce and time-limited — plan to walk, bus or ferry",
      "Check the QPWS alerts before you walk into the park",
    ],
    photo: thingsToDo.hero,
    check: {
      label: "Visit Noosa — Noosa Heads",
      href: "https://www.visitnoosa.com.au/destinations/noosa-heads",
    },
  },
  {
    id: "hastings-street",
    eyebrow: "The strip",
    name: "Hastings Street",
    standfirst:
      "The heart of Noosa Heads: beachfront dining, boutiques, the boardwalk and the ferry jetty, all within a few hundred metres.",
    body: [
      "Hastings Street is where Noosa performs. It is the restaurant and boutique strip at the northern end of Noosa Heads, a short stroll from Main Beach, with the boardwalk running alongside the sand and the ferry jetty at the river end. For a first visit it is the easiest place to be, because everything you came for is on foot.",
      "The cost is the congestion. On-street parking is minimal and time-limited, the Lions Park car park opens for a flat fee in peak periods, and the nearby Bay Village has paid parking. Most people who stay here do not move the car at all.",
    ],
    notes: [
      "Dining, boutiques and the beach boardwalk within a few hundred metres",
      "The Noosa Ferry stops at the Hastings Street (Sofitel) jetty",
      "On-street parking is minimal and time-limited; paid parking is nearby",
      "Book restaurants ahead in the peak weeks",
    ],
    photo: accommodation.hero,
    check: {
      label: "Visit Noosa — Hastings Street",
      href: "https://www.visitnoosa.com.au/destinations/hastings-street",
    },
  },
  {
    id: "noosa-junction",
    eyebrow: "The village heart",
    name: "Noosa Junction",
    standfirst:
      "Bars, restaurants, coffee, live music and laneways — the neighbourhood behind the headland, and the bus hub for the whole coast.",
    body: [
      "A few minutes up the hill from Hastings Street, Noosa Junction is the part of Noosa Heads that locals use. Visit Noosa describes it as a mix of bars, restaurants, live music, coffee shops, fashion boutiques and laneways, and it has the everyday services — supermarkets, a taxi rank, a bus interchange — that a resort strip does not.",
      "It suits people who want to eat and drink without the beachfront price tag, and it is the practical base if you are relying on buses: the coast services run through here. Occasional night markets and events pop up in the laneways — check the Visit Noosa events calendar rather than assuming a fixture.",
    ],
    notes: [
      "The neighbourhood hub for eating, coffee and live music",
      "A bus interchange and a taxi rank — useful if you are not driving",
      "Everyday services and supermarkets are here, not on Hastings Street",
      "Events and night markets are occasional — check the events calendar",
    ],
    check: {
      label: "Visit Noosa — Noosa Junction",
      href: "https://www.visitnoosa.com.au/destinations/noosa-junction",
    },
  },
  {
    id: "noosaville",
    eyebrow: "The river",
    name: "Noosaville",
    standfirst:
      "The Noosa River winding through the middle of it, Gympie Terrace’s restaurants along the bank, and the biggest concentration of self-contained apartments in the shire.",
    body: [
      "Noosaville is the river town. Gympie Terrace runs along the water with restaurants and cafés on one side and the river on the other, the ferry stops here, and the apartment blocks along the frontage are where most families and longer stays end up. It is flatter, calmer and better value than Hastings Street, and the parking is easier.",
      "It is also where the Sunday morning ritual happens: the Noosa Farmers Market runs at the Noosa AFL Club on Weyba Road. The trade-off is that the beach is a ferry ride or a drive away rather than a walk.",
    ],
    notes: [
      "Gympie Terrace: riverfront dining and the ferry stops",
      "Most of the shire’s self-contained apartments are along the river",
      "Noosa Farmers Market — Sundays at the Noosa AFL Club, Weyba Road",
      "Easier parking than Hastings Street; the beach is a ferry ride or a drive",
    ],
    photo: accommodation.inline[3],
    check: {
      label: "Visit Noosa — Noosaville",
      href: "https://www.visitnoosa.com.au/destinations/noosaville",
    },
  },
  {
    id: "peregian-beach",
    eyebrow: "South of the headland",
    name: "Peregian Beach",
    standfirst:
      "A seaside village at the southern end of the Noosa coast, with a patrolled beach, a market on the first and third Sunday, and a quieter feel than the headland.",
    body: [
      "You reach Peregian by driving south past Sunshine Beach, Sunrise Beach, Castaways Beach and Marcus Beach. It is the last of the Noosa beach villages before the coast changes hands, and it has the village-square feel that the bigger strips have lost: a patrolled beach, a park, a cluster of cafés, and the Peregian Beach Markets on the first and third Sunday of the month at Kingfisher Park.",
      "Dogs are part of the Peregian story too — the southern end of the beach, from beach entry 59 to 67, is on-lead. Check the council’s current rules before you take the dog down, because the boundaries are numbered and specific.",
    ],
    notes: [
      "Peregian Beach Markets: 1st & 3rd Sunday, Kingfisher Park, Kingfisher Parade",
      "A patrolled beach — swim between the flags",
      "Southern end (beach entries 59–67) is on-lead for dogs",
      "A quieter, more residential base than Noosa Heads",
    ],
    check: {
      label: "Visit Noosa — Peregian Beach",
      href: "https://www.visitnoosa.com.au/destinations/peregian-beach",
    },
  },
  {
    id: "sunshine-beach",
    eyebrow: "South of the headland",
    name: "Sunshine Beach",
    standfirst:
      "A chilled beachfront village under a canopy of trees and pandanus, with the surf at one end and the national park at the other.",
    body: [
      "Sunshine Beach sits just south of the headland, and it feels like a different town from Hastings Street: residential streets, a village strip, and a beach that is more surf than swim. Visit Noosa describes it as a beachfront village set beneath a canopy of green trees and pandanus palms, and the northern end of the beach butts against the national park.",
      "It suits walkers and surfers, and anyone who wants the headland without the Hastings Street price. The northern end of the beach, from beach entry 27 north, is off-leash for dogs — again, check the council’s rules before you go.",
    ],
    notes: [
      "The northern end butts against Noosa National Park",
      "Off-leash dog area from beach entry 27 north",
      "A residential village feel with a surf beach",
      "Close to the headland walks and the coastal track",
    ],
    check: {
      label: "Visit Noosa — Sunshine Beach",
      href: "https://www.visitnoosa.com.au/destinations/sunshine-beach",
    },
  },
  {
    id: "other-beaches",
    eyebrow: "The rest of the coast",
    name: "Other beaches",
    standfirst:
      "The national park bays you can only reach on foot, the long sand south of Sunrise, and the Spit at the river mouth.",
    body: [
      "The coast is more than Main Beach. Inside the headland, the national park bays are foot-access only along the coastal walk — no road, no car park, often no one else. South of Sunshine Beach, the sand runs through Sunrise Beach, Castaways Beach and Marcus Beach, a long, open stretch with numbered beach entries that the council uses to define dog areas: Castaways and Marcus, from beach entry 38 to 47, are off-leash at all times.",
      "At the northern end, the Noosa Spit sits at the river mouth, with the dog beach on the river side of Claude Batten Drive. Each of these has its own character and its own rules, and the council’s beach pages are the place to check them.",
    ],
    notes: [
      "National park bays are foot-access only, via the coastal walk",
      "Castaways & Marcus Beach: off-leash from beach entry 38 to 47",
      "The Noosa Spit has a dog beach on the river side",
      "Numbered beach entries are how the council defines dog areas — check them",
    ],
    photo: park.inline[0],
    check: {
      label: "Visit Noosa — Other Beaches",
      href: "https://www.visitnoosa.com.au/destinations/other-beaches",
    },
  },
  {
    id: "tewantin",
    eyebrow: "Up the river",
    name: "Tewantin",
    standfirst:
      "One of the area’s earliest settled towns, where the river widens, the ferry terminates and the marina markets run twice a month.",
    body: [
      "Follow the river a few minutes on from Noosaville and you reach Tewantin, which Visit Noosa describes as one of the Noosa area’s earliest settled towns. It is the working end of the river: the Noosa Marina on Parkyn Court, the ferry terminus, and the road out to the Noosa North Shore and the Cooloola coast.",
      "The marina is the draw for visitors. The Noosa Marina Markets run on the second and fourth Sunday of the month, and the Noosa Twilight Markets run on the first Saturday evening of the month. Both are the kind of thing that is worth planning a day around — and worth checking before you drive.",
    ],
    notes: [
      "Noosa Marina Markets: 2nd & 4th Sunday of the month",
      "Noosa Twilight Markets: 1st Saturday of the month, early evening",
      "The Noosa Ferry terminates at the marina",
      "The road north leads to the Noosa North Shore and the Cooloola coast",
    ],
    check: {
      label: "Visit Noosa — Tewantin",
      href: "https://www.visitnoosa.com.au/destinations/tewantin",
    },
  },
  {
    id: "noosa-country",
    eyebrow: "The hinterland",
    name: "Noosa Country",
    standfirst:
      "Hills, country towns and the Noosa Everglades — arts, craft, local produce and a mountain you can climb, half an hour behind the coast.",
    body: [
      "The Noosa Country drive is the hinterland loop: the villages behind the coast, with galleries, working studios, farm gates and country markets. Pomona sits at the foot of Mt Cooroora and hosts the Pomona Country Markets every Saturday and the Noosa Country Show at the Pomona Showgrounds each September. Kin Kin, further into the hills, runs the Kin Kin Creation Markets on the first Sunday of the month.",
      "The country also holds the water. The Noosa Everglades, reached by boat or kayak, are described by Queensland’s tourism authorities as one of only two everglades systems on Earth. Cooroy, on the rail line, is the practical gateway to the hinterland if you are coming without a car.",
    ],
    notes: [
      "Pomona Country Markets: Saturdays. Kin Kin Creation Markets: 1st Sunday",
      "The Noosa Country Show is held at the Pomona Showgrounds each September",
      "The Noosa Everglades are reached by boat or kayak — ask an operator",
      "Cooroy has a Queensland Rail station with bus connections to Noosa",
    ],
    check: {
      label: "Visit Noosa — Noosa Country",
      href: "https://www.visitnoosa.com.au/destinations/noosa-country",
    },
  },
  {
    id: "noosa-surrounds",
    eyebrow: "Beyond the shire",
    name: "Noosa Surrounds",
    standfirst:
      "Day and overnight trips from a Noosa base: a World Heritage sand island, the Cooloola coast, the Eumundi markets and the Sunshine Coast hinterland.",
    body: [
      "Noosa works as a base for things that are not in Noosa. The big one is K’Gari (Fraser Island), the world’s largest sand island, inscribed on the UNESCO World Heritage List in 1992 — a full day, and a booking. Closer in, the Cooloola Recreation Area and the Great Sandy National Park are four-wheel-drive country with beach driving permits.",
      "South and west, the Eumundi markets run on Saturdays and Wednesdays, and the Sunshine Coast hinterland — Maleny, Montville, the Glass House Mountains — is a different landscape again. The point of all of them is that you can be back in Noosa in time for dinner.",
    ],
    notes: [
      "K’Gari (Fraser Island) is UNESCO World Heritage-listed — book the day trip",
      "Cooloola and Great Sandy National Park need a 4WD and a vehicle access permit",
      "Eumundi markets: Saturdays and Wednesdays",
      "The Sunshine Coast hinterland is a longer drive south — plan a whole day",
    ],
    check: {
      label: "Visit Noosa — Noosa Surrounds",
      href: "https://www.visitnoosa.com.au/noosa-surrounds",
    },
  },
];

export const DESTINATION_BANDS = [
  {
    id: "destinations-coast",
    title: "The coast",
    standfirst: "The headland, the strip, and the beach villages running south.",
    ids: ["noosa-heads", "hastings-street", "sunshine-beach", "peregian-beach", "other-beaches"],
  },
  {
    id: "destinations-river",
    title: "The river and the town",
    standfirst: "Where the shire lives when it is not on the beach.",
    ids: ["noosa-junction", "noosaville", "tewantin"],
  },
  {
    id: "destinations-country",
    title: "The country and beyond",
    standfirst: "The hinterland villages, the everglades, and the day trips past the shire boundary.",
    ids: ["noosa-country", "noosa-surrounds"],
  },
] as const;

/**
 * A closing photo rail. Every image is captioned for what it actually shows —
 * none of them is presented as a picture of a place it is not.
 */
export const DESTINATION_PHOTO_RAIL: { photo: WikimediaPhoto; note: string }[] = [
  {
    photo: CATEGORY_PHOTOS["things-to-do"].inline[2],
    note: "Noosaville hosts the shire’s Sunday farmers market.",
  },
  {
    photo: boats.hero,
    note: "The river ferry links Hastings Street with Noosaville and Tewantin.",
  },
  {
    photo: park.inline[3],
    note: "Inland water at Lake Macdonald, behind the coast.",
  },
  {
    photo: CATEGORY_PHOTOS["travel-and-transport"].inline[2],
    note: "The road-trip mode — most of the shire is easier with a car.",
  },
];

export const DESTINATIONS_SOURCES: SourceLink[] = [
  { label: "Visit Noosa — Destinations", href: "https://www.visitnoosa.com.au/destinations" },
  { label: "Visit Noosa — Noosa Surrounds", href: "https://www.visitnoosa.com.au/noosa-surrounds" },
  { label: "Visit Noosa — Markets", href: "https://www.visitnoosa.com.au/markets" },
  { label: "Visit Noosa — Getting around", href: "https://www.visitnoosa.com.au/getting-around" },
  { label: "Noosa Shire Council — Beaches & beach safety", href: "https://www.noosa.qld.gov.au/Community/About-Noosa/Noosa-Beaches-Beach-Safety" },
  { label: "Noosa Shire Council — Dogs", href: "https://www.noosa.qld.gov.au/Community/Animals-and-Pets/Dogs" },
  { label: "QPWS — park alerts", href: "https://parks.qld.gov.au/park-alerts" },
  { label: "UNESCO World Heritage Centre — K’gari", href: "https://whc.unesco.org/en/list/630/" },
  { label: "Queensland Rail — station information", href: "https://www.queenslandrail.com.au/" },
  { label: "Translink — plan your journey", href: "https://translink.com.au/plan-your-journey" },
];

export const DESTINATIONS_RELATED: { label: string; href: string; description: string }[] = [
  { label: "Stay", href: "/stay", description: "Eight ways to sleep, and what to ask before you book." },
  { label: "See & do", href: "/see-do", description: "What to fill the days with, coast to hinterland." },
  { label: "Plan", href: "/plan", description: "Getting here, getting around, maps and accessibility." },
  { label: "What’s on", href: "/whats-on", description: "Events, markets and school-holiday guides." },
  { label: "Travel & transport", href: "/travel-and-transport", description: "Live road conditions, the airport and the ferry." },
  { label: "Surf & weather", href: "/surf-and-weather", description: "Live swell, wind, tide and UV." },
];
