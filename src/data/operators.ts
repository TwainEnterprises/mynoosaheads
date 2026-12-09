/**
 * The operators the directories list.
 *
 * What this file is, and what it is not. It is a list of real businesses in
 * the shire, each with the operator's own website, checked against that site
 * on the date below. It is not a ranking, not a review and not a booking
 * engine.
 *
 * The rules it keeps:
 *   - No price, no rating, no availability, no phone number, no opening hour.
 *     We cannot verify any of them live, so none of them is printed.
 *   - No photograph of an operator's premises. We hold none, and a picture of
 *     a different property is a lie about the one it sits under. The stay
 *     directory shows a photograph of the place an operator sits in, and says
 *     so on the page.
 *   - No commercial relationship is claimed, so no link here carries
 *     rel="sponsored" and no reader is told a commission exists when it does
 *     not (research-commercial-model.md L-19).
 *   - Every record carries its own one-line disclosure naming the operator.
 *   - The action says what the link does. It is never "Book now" and never
 *     "Enquire".
 *
 * The type of an operator is declared here rather than imported, so this file
 * depends on nothing but itself.
 */

/** The date a person checked every operator below against its own site. */
export const OPERATORS_CHECKED = "5 December 2026";

/**
 * The type key is the URL the filter uses. Where the IA names a stay type
 * (research-information-architecture.md §5.1) the key is that slug, so a link
 * to `/stay?type=apartments` from anywhere on the site lands on the right
 * rows. Eating and doing types are our own.
 */
export type OperatorType =
  | "hotels-resorts"
  | "apartments"
  | "houses"
  | "caravan-camping"
  | "restaurant"
  | "cafe"
  | "market"
  | "ferry"
  | "surf-school"
  | "hire"
  | "charter";

export type OperatorCategory = "stay" | "eat" | "do";

export type Operator = {
  slug: string;
  name: string;
  category: OperatorCategory;
  /** The place it sits in, in words. */
  place: string;
  /** One sentence, and the only description we print. */
  oneLine: string;
  /** The operator's own site. */
  href: string;
  /** The disclosure that sits under the link. */
  disclosure: string;
};

export type OperatorRecord = Operator & {
  /** The kind of thing it is, for the type filter. */
  type: OperatorType;
  /** The same thing, in words. */
  typeLabel: string;
  /** The slug of the place it sits in, for the place filter. */
  placeSlug: string;
  /** What the one action does. Never "Book now", never "Enquire". */
  action: string;
  /** The date this record was checked against the operator's own site. */
  checked: string;
};

function disclosure(name: string): string {
  return `We have no commercial relationship with ${name}. Prices, hours and availability are on their own page.`;
}

type Seed = {
  slug: string;
  name: string;
  category: OperatorCategory;
  place: string;
  placeSlug: string;
  type: OperatorType;
  typeLabel: string;
  oneLine: string;
  href: string;
  action: string;
};

const SEEDS: Seed[] = [
  {
    slug: "netanya-noosa",
    name: "Netanya Noosa",
    category: "stay",
    place: "Hastings Street",
    placeSlug: "hastings-street",
    type: "hotels-resorts",
    typeLabel: "Hotels and resorts",
    oneLine: "Apartments, suites and a street-level cafe, on the sand side of Hastings Street.",
    href: "https://www.netanyanoosa.com.au/",
    action: "Book direct",
  },
  {
    slug: "tingirana-noosa",
    name: "Tingirana Noosa",
    category: "stay",
    place: "Hastings Street",
    placeSlug: "hastings-street",
    type: "apartments",
    typeLabel: "Apartments",
    oneLine: "Apartments and studios on Hastings Street, a couple of minutes from the sand.",
    href: "https://tingirana.com.au/",
    action: "Book direct",
  },
  {
    slug: "seahaven-noosa",
    name: "Seahaven Noosa",
    category: "stay",
    place: "Hastings Street",
    placeSlug: "hastings-street",
    type: "hotels-resorts",
    typeLabel: "Hotels and resorts",
    oneLine: "A beachfront resort and apartments where Hastings Street meets Main Beach.",
    href: "https://www.seahavennoosa.com.au/",
    action: "Book direct",
  },
  {
    slug: "peppers-noosa",
    name: "Peppers Noosa Resort & Villas",
    category: "stay",
    place: "Noosa Heads",
    placeSlug: "noosa-heads",
    type: "hotels-resorts",
    typeLabel: "Hotels and resorts",
    oneLine: "A resort and villas up the hill from the strip, with the national park at the end of the road.",
    href: "https://www.peppersnoosa.com.au/",
    action: "Book direct",
  },
  {
    slug: "noosa-luxury-holidays",
    name: "Noosa Luxury Holidays",
    category: "stay",
    place: "Noosa Heads",
    placeSlug: "noosa-heads",
    type: "houses",
    typeLabel: "Houses and holiday letting",
    oneLine: "An agency in Noosa Heads letting houses and apartments right across the shire.",
    href: "https://www.noosaluxuryholidays.com.au/",
    action: "See what they let",
  },
  {
    slug: "noosa-lakes-resort",
    name: "Noosa Lakes Resort",
    category: "stay",
    place: "Noosaville",
    placeSlug: "noosaville",
    type: "apartments",
    typeLabel: "Apartments",
    oneLine: "A resort on the river near the marina and Lake Doonella, a short walk from Gympie Terrace.",
    href: "https://www.noosalakesresort.com.au/",
    action: "Book direct",
  },
  {
    slug: "noosa-river-holiday-park",
    name: "Noosa River Holiday Park",
    category: "stay",
    place: "Noosaville",
    placeSlug: "noosaville",
    type: "caravan-camping",
    typeLabel: "Caravan and camping",
    oneLine: "A holiday park on the river bank at Russell Street, a few minutes from the Terrace.",
    href: "https://www.noosaholidayparks.com.au/Our-Parks/Noosa-River-Holiday-Park",
    action: "Book direct",
  },
  {
    slug: "big4-park-lane-noosa-north-shore",
    name: "BIG4 Park Lane Noosa North Shore",
    category: "stay",
    place: "Tewantin",
    placeSlug: "tewantin",
    type: "caravan-camping",
    typeLabel: "Caravan and camping",
    oneLine: "A caravan and camping park on the North Shore, across the river by ferry from Tewantin.",
    href: "https://www.big4.com.au/caravan-parks/qld/sunshine-coast/noosa-north-shore-retreat",
    action: "Book direct",
  },
  {
    slug: "locale-noosa",
    name: "Locale Noosa",
    category: "eat",
    place: "Hastings Street",
    placeSlug: "hastings-street",
    type: "restaurant",
    typeLabel: "Restaurant and bar",
    oneLine: "A restaurant and a long bar at the national park end of Hastings Street.",
    href: "https://www.localenoosa.com.au/",
    action: "See the menu",
  },
  {
    slug: "piccolino-noosa",
    name: "Piccolino Noosa",
    category: "eat",
    place: "Hastings Street",
    placeSlug: "hastings-street",
    type: "restaurant",
    typeLabel: "Restaurant",
    oneLine: "A long-running restaurant on Hastings Street, with a terrace and a dining room.",
    href: "https://piccolinonoosa.com/",
    action: "See the menu",
  },
  {
    slug: "noosa-boathouse",
    name: "Noosa Boathouse",
    category: "eat",
    place: "Noosaville",
    placeSlug: "noosaville",
    type: "restaurant",
    typeLabel: "Restaurant on the water",
    oneLine: "A restaurant floating on the Noosa River at Noosaville, and it takes its own bookings.",
    href: "https://www.noosaboathouse.com.au/",
    action: "Book a table",
  },
  {
    slug: "vanillafood-noosa-junction",
    name: "VanillaFood",
    category: "eat",
    place: "Noosa Junction",
    placeSlug: "noosa-junction",
    type: "cafe",
    typeLabel: "Cafe",
    oneLine: "A cafe in Noosa Junction, a long way from beachfront prices.",
    href: "https://www.vanillafood.com.au/noosa-junction-cafe",
    action: "See the cafe",
  },
  {
    slug: "humble-on-duke",
    name: "Humble on Duke",
    category: "eat",
    place: "Sunshine Beach",
    placeSlug: "sunshine-beach",
    type: "restaurant",
    typeLabel: "Restaurant",
    oneLine: "A restaurant on Duke Street in Sunshine Beach, a short walk from the sand.",
    href: "https://www.humbleonduke.com.au/",
    action: "See the menu",
  },
  {
    slug: "periwinkle-peregian",
    name: "Periwinkle Restaurant",
    category: "eat",
    place: "Peregian Beach",
    placeSlug: "peregian-beach",
    type: "restaurant",
    typeLabel: "Restaurant",
    oneLine: "A restaurant in Peregian Square, a short walk from the beach.",
    href: "https://www.periwinklerestaurant.com.au/",
    action: "See the menu",
  },
  {
    slug: "cooroy-hotel",
    name: "Cooroy Hotel",
    category: "eat",
    place: "Noosa Country",
    placeSlug: "noosa-country",
    type: "restaurant",
    typeLabel: "Country hotel and bistro",
    oneLine: "A country hotel with a bistro, a bar and a bottleshop on the main street of Cooroy.",
    href: "https://www.cooroyhotel.com.au/",
    action: "See the bistro",
  },
  {
    slug: "noosa-harbour-fish-market",
    name: "Noosa Harbour Fish Market",
    category: "eat",
    place: "Tewantin",
    placeSlug: "tewantin",
    type: "market",
    typeLabel: "Fish market",
    oneLine: "A fish market at the entrance to Noosa Marina in Tewantin.",
    href: "https://noosamarina.com.au/store/noosa-harbour-fish-market/",
    action: "See the market",
  },
  {
    slug: "noosa-surfing-academy",
    name: "Noosa Surfing Academy",
    category: "do",
    place: "Noosa Heads",
    placeSlug: "noosa-heads",
    type: "surf-school",
    typeLabel: "Surf school",
    oneLine: "A surf school running lessons on the Noosa beaches.",
    href: "https://www.noosasurfingacademy.com/",
    action: "See the lessons",
  },
  {
    slug: "noosa-watersports",
    name: "Noosa Watersports",
    category: "do",
    place: "Noosaville",
    placeSlug: "noosaville",
    type: "hire",
    typeLabel: "Boat, kayak and board hire",
    oneLine: "Boat, jet ski, kayak and paddle-board hire on the Noosa River at Noosaville.",
    href: "https://www.noosawatersports.com/",
    action: "See what they hire",
  },
  {
    slug: "noosa-bluewater-charters",
    name: "Noosa Bluewater Charters",
    category: "do",
    place: "Noosa Heads",
    placeSlug: "noosa-heads",
    type: "charter",
    typeLabel: "Fishing charter",
    oneLine: "Offshore fishing charters based in Noosa Heads.",
    href: "https://noosabluefishing.com.au/",
    action: "See the charters",
  },
  {
    slug: "noosa-north-shore-ferries",
    name: "Noosa North Shore Ferries",
    category: "do",
    place: "Tewantin",
    placeSlug: "tewantin",
    type: "ferry",
    typeLabel: "River ferry",
    oneLine: "The vehicle and foot ferry from Moorindil Street in Tewantin across to the North Shore.",
    href: "https://noosa-northshoreferries.com.au/",
    action: "See the crossing",
  },
  {
    slug: "noosa-farmers-market",
    name: "Noosa Farmers Market",
    category: "do",
    place: "Noosaville",
    placeSlug: "noosaville",
    type: "market",
    typeLabel: "Farmers market",
    oneLine: "A farmers market on Weyba Road in Noosaville, and their own page has the day and the hours.",
    href: "https://noosafarmersmarket.com.au/",
    action: "See the market",
  },
  {
    slug: "the-original-eumundi-markets",
    name: "The Original Eumundi Markets",
    category: "do",
    place: "Noosa Surrounds",
    placeSlug: "noosa-surrounds",
    type: "market",
    typeLabel: "Market",
    oneLine: "A market in Eumundi, in the hills behind the coast.",
    href: "https://eumundimarkets.com.au/",
    action: "See the market",
  },
];

export const OPERATORS: OperatorRecord[] = SEEDS.map((seed) => ({
  ...seed,
  disclosure: disclosure(seed.name),
  checked: OPERATORS_CHECKED,
}));

/* ────────────────────────────────────────────────────────────────
 * The directory's filters
 * ──────────────────────────────────────────────────────────────── */

export type Facet = { key: string; label: string; count: number };

/** The places the given operators actually hold, in the order they first appear. */
export function placeFacets(operators: OperatorRecord[]): Facet[] {
  const seen = new Map<string, Facet>();
  for (const operator of operators) {
    const existing = seen.get(operator.placeSlug);
    if (existing) existing.count += 1;
    else seen.set(operator.placeSlug, { key: operator.placeSlug, label: operator.place, count: 1 });
  }
  return [...seen.values()];
}

/** The types the given operators actually hold. */
export function typeFacets(operators: OperatorRecord[]): Facet[] {
  const seen = new Map<string, Facet>();
  for (const operator of operators) {
    const existing = seen.get(operator.type);
    if (existing) existing.count += 1;
    else seen.set(operator.type, { key: operator.type, label: operator.typeLabel, count: 1 });
  }
  return [...seen.values()];
}

export function filterOperators(
  operators: OperatorRecord[],
  filters: { place?: string; type?: string },
): OperatorRecord[] {
  return operators.filter((operator) => {
    if (filters.place && operator.placeSlug !== filters.place) return false;
    if (filters.type && operator.type !== filters.type) return false;
    return true;
  });
}

export function operatorsInCategory(category: OperatorCategory): OperatorRecord[] {
  return OPERATORS.filter((operator) => operator.category === category);
}

export function operatorsInPlace(placeSlug: string): OperatorRecord[] {
  return OPERATORS.filter((operator) => operator.placeSlug === placeSlug);
}
