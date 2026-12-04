/**
 * Content for the /destinations hub.
 *
 * House rules for this file:
 *   - No distances we cannot source, no opening hours, no prices, no
 *     invented businesses. Where a detail moves, the entry links the
 *     authority that publishes it.
 *   - Photographs come from src/data/photo-library.ts only. Where we hold
 *     no honest image of a place, the entry carries no photograph rather
 *     than a picture of somewhere else.
 */

import { PHOTOS, type LibraryPhoto } from "@/data/photo-library";

export type SourceLink = { label: string; href: string };

export type Destination = {
  id: string;
  /** The kind of place it is, in a couple of words. */
  eyebrow: string;
  name: string;
  standfirst: string;
  body: string[];
  notes: string[];
  photo?: LibraryPhoto;
  check: SourceLink;
};

export const DESTINATIONS_HERO: LibraryPhoto = PHOTOS.headlandView;
export const DESTINATIONS_BAY_PHOTO: LibraryPhoto = PHOTOS.riverTown;
export const DESTINATIONS_TOWN_PHOTOS: [LibraryPhoto, LibraryPhoto] = [
  PHOTOS.hastings2,
  PHOTOS.tewantinMain,
];
export const DESTINATIONS_COUNTRY_PHOTOS: [LibraryPhoto, LibraryPhoto] = [
  PHOTOS.tinbeerwah,
  PHOTOS.cooroy,
];
export const DESTINATIONS_DUSK_PHOTO: LibraryPhoto = PHOTOS.parkSunset;

export const DESTINATIONS_STANDFIRST: string[] = [
  "Noosa is a string of villages rather than a town: the headland and its beach, the river towns behind it, the beach villages to the south, and a hinterland of hills and country towns half an hour inland.",
  "The common mistake is treating the shire as one place. A resort on Hastings Street and a farm stay behind Pomona are both Noosa, and they are forty minutes and a whole mood apart. The other mistake is trying to see all of it in one trip.",
];

export const DESTINATIONS_COAST: string[] = [
  "Start at the point. Noosa Heads sits where the river meets the sea: Main Beach runs north along the bay, the national park wraps the headland to the south and east, and Hastings Street is the strip that joins them. It is the only part of the shire where you can genuinely leave the car parked for a week.",
  "Drive south and the coast turns residential. Sunshine Beach sits under a canopy of trees and pandanus with the surf at one end and the national park at the other, then Sunrise, Castaways and Marcus run on in one long open stretch, and Peregian is the last village before the coast changes hands.",
];

export const DESTINATIONS_COAST_NOTE = {
  text: "The headland is the only bit of the shire where everything is on foot. Everywhere else, the car is part of the day.",
  by: "The editors",
};

export const DESTINATIONS_RIVER: string[] = [
  "Behind the beach, the river does the work. Noosaville is the river town: Gympie Terrace along the water, the ferry stopping at the bank, and the shire's biggest run of self-contained apartments. Tewantin, a few minutes further on, is the older town — the marina, the markets, and the road out to the North Shore and the Cooloola coast.",
  "Noosa Junction is the third piece, a few minutes up the hill from Hastings Street. It is where the shire does its ordinary business: bars, coffee, live music, a bus interchange and a supermarket.",
];

export const DESTINATIONS_RIVER_NOTE =
  "Hastings Street in the late afternoon, and the main street at Tewantin. Two different towns, twenty minutes apart on the same river.";

export const DESTINATIONS_COUNTRY: string[] = [
  "The hinterland is the half of the shire most visitors never see. The Noosa Country drive runs through the villages behind the coast — galleries, working studios, farm gates and country markets — with Pomona at the foot of Mount Cooroora and Kin Kin and Cooran further into the hills.",
  "It is a half-day at least, and the run needs fuel before you leave the coast rather than after. Cooroy is the practical gateway if you are coming without a car: it has a Queensland Rail station with bus connections down to Noosa.",
];

export const DESTINATIONS_COUNTRY_NOTE =
  "Mount Tinbeerwah is the first hill of the hinterland; the Cooroy Hotel is one of the old stops on the run behind it.";

export const DESTINATIONS_DUSK_NOTE =
  "Sunset over the national park. The park wraps the headland, so the last light of the day lands on the trees rather than the sand.";

export const DESTINATIONS_QUOTE = {
  text: "Stay, eat, shop, drink, relax and play in the heart of Noosa Heads, home to some of Australia's favourite restaurants, bars, boutiques and holiday resorts.",
  source: "Visit Noosa — Noosa Heads",
};

export const DESTINATIONS: Destination[] = [
  {
    id: "noosa-heads",
    eyebrow: "The headland",
    name: "Noosa Heads",
    standfirst:
      "Bay, beach, national park and river within walking distance of each other — the place most people mean when they say Noosa.",
    body: [
      "Noosa Heads sits on the point where the river meets the sea. Main Beach runs north along the bay, the national park wraps the headland, and Hastings Street is the strip that joins them.",
      "It is also the busiest and most expensive part of the shire, and the one with the least parking. If walking to the beach and the headland is the point of the trip, this is the base.",
    ],
    notes: [
      "Main Beach is the patrolled, year-round swimming beach",
      "The coastal walk starts at the end of the boardwalk behind Main Beach",
      "Parking is scarce and time-limited — plan to walk, bus or ferry",
      "Check the park alerts before you walk into the headland",
    ],
    photo: PHOTOS.headlandView,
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
      "Beachfront dining, boutiques, the boardwalk and the ferry jetty, all within a few hundred metres.",
    body: [
      "Hastings Street is where Noosa performs. It is the restaurant and boutique strip at the northern end of Noosa Heads, a short stroll from Main Beach, with the boardwalk running alongside the sand and the ferry jetty at the river end.",
      "The cost is the congestion. On-street parking is minimal and time-limited, so most people who stay here do not move the car at all.",
    ],
    notes: [
      "Dining, boutiques and the beach boardwalk within a few hundred metres",
      "The ferry stops at the Hastings Street jetty",
      "On-street parking is minimal and time-limited",
      "Book restaurants ahead in the peak weeks",
    ],
    photo: PHOTOS.hastings2,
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
      "Bars, restaurants, coffee, live music and laneways — the neighbourhood behind the headland, and the bus hub for the coast.",
    body: [
      "A few minutes up the hill from Hastings Street, Noosa Junction is the part of Noosa Heads that locals use. It has the everyday services a resort strip does not: supermarkets, a taxi rank, a bus interchange.",
      "It suits people who want to eat and drink without the beachfront price, and it is the practical base if you are relying on buses.",
    ],
    notes: [
      "The neighbourhood hub for eating, coffee and live music",
      "A bus interchange and a taxi rank — useful without a car",
      "Everyday services and supermarkets are here, not on Hastings Street",
      "Markets and events in the laneways are occasional — check the calendar",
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
      "The river winding through the middle of it, Gympie Terrace's restaurants along the bank, and the shire's biggest run of apartments.",
    body: [
      "Noosaville is the river town. Gympie Terrace runs along the water with restaurants and cafes on one side and the river on the other, the ferry stops here, and the apartment blocks along the frontage are where most families and longer stays end up.",
      "It is flatter, calmer and easier to park than Hastings Street. The trade-off is that the beach is a ferry ride or a drive away rather than a walk.",
    ],
    notes: [
      "Gympie Terrace: riverfront dining and the ferry stops",
      "Most of the shire's self-contained apartments are along the river",
      "The Sunday farmers market is on this side of the river",
      "Easier parking than Hastings Street; the beach is a ferry ride away",
    ],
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
      "A seaside village at the southern end of the Noosa coast, with a patrolled beach and a market twice a month.",
    body: [
      "You reach Peregian by driving south past Sunshine Beach, Sunrise Beach, Castaways Beach and Marcus Beach. It is the last of the Noosa beach villages before the coast changes hands.",
      "It has the village-square feel the bigger strips have lost: a patrolled beach, a park, a cluster of cafes, and the Peregian Beach Markets on the first and third Sunday of the month.",
    ],
    notes: [
      "Peregian Beach Markets: first and third Sunday, Kingfisher Park",
      "A patrolled beach — swim between the flags",
      "The southern end of the beach is on-lead for dogs",
      "A quieter, more residential base than Noosa Heads",
    ],
    photo: PHOTOS.peregian,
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
      "A beachfront village under a canopy of trees and pandanus, with the surf at one end and the national park at the other.",
    body: [
      "Sunshine Beach sits just south of the headland and feels like a different town from Hastings Street: residential streets, a village strip, and a beach that is more surf than swim.",
      "It suits walkers and surfers, and anyone who wants the headland without the Hastings Street price.",
    ],
    notes: [
      "The northern end butts against Noosa National Park",
      "A residential village feel with a surf beach",
      "Close to the headland walks and the coastal track",
      "Check the council's current dog rules before you take the dog down",
    ],
    photo: PHOTOS.sunshine,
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
      "The coast is more than Main Beach. Inside the headland, the national park bays are foot-access only along the coastal walk — no road, no car park, often no one else.",
      "At the northern end, the Noosa Spit sits at the river mouth. South of Sunshine Beach the sand runs through Sunrise, Castaways and Marcus in one long open stretch.",
    ],
    notes: [
      "National park bays are foot-access only, via the coastal walk",
      "The Noosa Spit has a dog beach on the river side",
      "Numbered beach entries are how the council defines dog areas",
      "Check the council's beach pages before you go",
    ],
    photo: PHOTOS.alexandriaBay,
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
      "One of the area's earliest settled towns, where the river widens, the ferry terminates and the marina markets run twice a month.",
    body: [
      "Follow the river a few minutes on from Noosaville and you reach Tewantin, the working end of the river: the Noosa Marina on Parkyn Court, the ferry terminus, and the road out to the North Shore and the Cooloola coast.",
      "The marina is the draw for visitors. The Noosa Marina Markets run on the second and fourth Sunday of the month, and the Twilight Markets on the first Saturday evening.",
    ],
    notes: [
      "Noosa Marina Markets: second and fourth Sunday of the month",
      "Noosa Twilight Markets: first Saturday of the month, early evening",
      "The ferry terminates at the marina",
      "The road north leads to the North Shore and the Cooloola coast",
    ],
    photo: PHOTOS.tewantinMain,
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
      "The Noosa Country drive is the hinterland loop: the villages behind the coast, with galleries, working studios, farm gates and country markets. Pomona sits at the foot of Mount Cooroora; Kin Kin is further into the hills.",
      "The country also holds the water. The Noosa Everglades, reached by boat or kayak, are described by Queensland's tourism authorities as one of only two everglades systems on Earth.",
    ],
    notes: [
      "Pomona Country Markets: Saturdays. Kin Kin Creation Markets: first Sunday",
      "The Noosa Country Show is held at the Pomona Showgrounds each September",
      "The Noosa Everglades are reached by boat or kayak — ask an operator",
      "Cooroy has a Queensland Rail station with bus connections to Noosa",
    ],
    photo: PHOTOS.tinbeerwah,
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
      "Noosa works as a base for things that are not in Noosa. The big one is K'Gari, the world's largest sand island and World Heritage-listed — a full day, and a booking.",
      "Closer in, the Cooloola Recreation Area and the Great Sandy National Park are four-wheel-drive country with beach driving permits. South and west, the Eumundi markets run on Saturdays and Wednesdays.",
    ],
    notes: [
      "K'Gari is World Heritage-listed — book the day trip",
      "Cooloola and the Great Sandy National Park need a four-wheel-drive and a permit",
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
    ids: [
      "noosa-heads",
      "hastings-street",
      "sunshine-beach",
      "peregian-beach",
      "other-beaches",
    ],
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
    standfirst:
      "The hinterland villages, the everglades, and the day trips past the shire boundary.",
    ids: ["noosa-country", "noosa-surrounds"],
  },
] as const;

/**
 * A closing rail of photographs, each captioned for what it actually shows.
 */
export const DESTINATION_PHOTO_RAIL: { photo: LibraryPhoto; note: string }[] = [
  {
    photo: PHOTOS.riverTown,
    note: "Noosa Heads across the river from the North Shore.",
  },
  {
    photo: PHOTOS.riverBoats,
    note: "The river ferry links Hastings Street with Noosaville and Tewantin.",
  },
  {
    photo: PHOTOS.tinbeerwah,
    note: "The first hill of the hinterland, half an hour behind the coast.",
  },
  {
    photo: PHOTOS.sunshineClub,
    note: "The surf club at Sunshine Beach, at the southern end of the headland.",
  },
];

export const DESTINATIONS_SOURCES: SourceLink[] = [
  {
    label: "Visit Noosa — Destinations",
    href: "https://www.visitnoosa.com.au/destinations",
  },
  {
    label: "Visit Noosa — Noosa Surrounds",
    href: "https://www.visitnoosa.com.au/noosa-surrounds",
  },
  { label: "Visit Noosa — Markets", href: "https://www.visitnoosa.com.au/markets" },
  {
    label: "Visit Noosa — Getting around",
    href: "https://www.visitnoosa.com.au/getting-around",
  },
  {
    label: "Noosa Shire Council — Beaches & beach safety",
    href: "https://www.noosa.qld.gov.au/Community/About-Noosa/Noosa-Beaches-Beach-Safety",
  },
  {
    label: "QPWS — Noosa National Park",
    href: "https://parks.qld.gov.au/parks/noosa",
  },
];

export const DESTINATIONS_RELATED: {
  label: string;
  href: string;
  description: string;
}[] = [
  {
    label: "Stay",
    href: "/stay",
    description: "Where to sleep, village by village.",
  },
  {
    label: "See & do",
    href: "/see-do",
    description: "What to do with the days once you have chosen a base.",
  },
  {
    label: "Plan",
    href: "/plan",
    description: "Getting here, getting around, and when to come.",
  },
  {
    label: "What's on",
    href: "/whats-on",
    description: "The calendar, and who holds the real dates.",
  },
  {
    label: "Surf & weather",
    href: "/surf-and-weather",
    description: "Live swell, wind, tide and UV.",
  },
];
