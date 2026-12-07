/**
 * The ten places of the shire, as the place template (T2) consumes them.
 *
 * The shape follows the build contract §6: slug, name, eyebrow, standfirst,
 * heroPhoto, photos[], sections[], practical[]. The sections are the named
 * patterns of the contract, each used at most once per page, and the order in
 * `sections` is the order they render in — which is how two place pages get
 * different rhythms without inventing a template.
 *
 * House rules this file keeps:
 *   - No price, no rating, no opening hour, no phone number, no address we
 *     have not read from the authority that publishes it.
 *   - Where a figure would sit, the entry links the authority instead.
 *   - Photographs are keys from ALL_PHOTOS, never a caption written here: the
 *     library owns the caption and the credit, so a corrected library corrects
 *     the page.
 *   - No photograph appears twice on a page.
 */

import { ALL_PHOTOS, type LibraryPhoto } from "@/data/photo-index";
import type { Source } from "@/components/site/types";

export type { Source };

function photo(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) throw new Error(`places.ts: unknown photograph key "${key}"`);
  return record;
}

function photos(keys: string[]): LibraryPhoto[] {
  return keys.map(photo);
}

/* ────────────────────────────────────────────────────────────────
 * The sections
 * ──────────────────────────────────────────────────────────────── */

export type PlaceLink = { label: string; href: string };

export type PlaceSection =
  /** P10, intro only. The honest answer to "what is this place". */
  | { kind: "intro"; paragraphs: string[]; figures?: LibraryPhoto[] }
  /** P09, the place in pictures. At least eight slides, all of this place. */
  | { kind: "strip"; label: string; photos: LibraryPhoto[] }
  /** P04, one large image with the detail beside it. Used where the library
   *  holds fewer than eight photographs of the place. */
  | { kind: "lead"; kicker: string; title: string; body: string[]; photo: LibraryPhoto }
  /** P05, three short columns. */
  | {
      kind: "three-up";
      kicker: string;
      title: string;
      intro?: string;
      items: { heading: string; body: string }[];
    }
  /** P12, a quiet band with one image and one action. */
  | {
      kind: "band";
      kicker: string;
      title: string;
      body: string;
      /** Absent only where the library holds no honest image of the place. */
      photo?: LibraryPhoto;
      action: PlaceLink;
    }
  /** P06, the guides worth reading from here. */
  | {
      kind: "guides";
      kicker: string;
      title: string;
      items: { href: string; label: string; line: string; photo: LibraryPhoto }[];
    }
  /** P07, where to base yourself near this place. */
  | {
      kind: "stay";
      kicker: string;
      title: string;
      items: { name: string; line: string; href: string; photo: LibraryPhoto }[];
    }
  /** The one hand-written aside on the page. */
  | { kind: "note"; accent: string; body: string }
  /** P11, the closing statement and the practical links. */
  | { kind: "close"; kicker: string; title: string; body: string; action: PlaceLink };

export type Place = {
  slug: string;
  name: string;
  eyebrow: string;
  standfirst: string;
  heroPhoto: LibraryPhoto;
  /** Declared focal point, 0–1. Nothing is centre-cropped by accident. */
  heroFocal?: [number, number];
  /** Every photograph the page uses, hero included. */
  photos: LibraryPhoto[];
  sections: PlaceSection[];
  /** The four practical links in the closing band. */
  practical: PlaceLink[];
  sources: Source[];
  checked: string;
};

/** The date a person last read these pages against their sources. */
export const PLACES_CHECKED = "5 December 2026";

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
const QPWS_NOOSA = "https://parks.qld.gov.au/parks/noosa";
const QPWS_COASTAL = "https://parks.qld.gov.au/parks/noosa/journeys/coastal-walk";
const COUNCIL_FERRY =
  "https://www.noosa.qld.gov.au/Community/About-Noosa/Noosa-North-Shore-Ferry";
const PEREGIAN_MARKETS = "https://peregiansurfclub.com.au/pages/peregian-markets";
const SUNSHINE_SLSC = "https://surfclub.sunshinebeachslsc.com.au/";
const NOOSA_SLSC = "https://www.noosasurfclub.au/";
const FERRY_OPERATOR = "https://noosa-northshoreferries.com.au/";
const COOLOOLA = "https://parks.qld.gov.au/parks/cooloola";
const COOLOOLA_DRIVING = "https://parks.qld.gov.au/parks/cooloola/journeys/driving-summary";
const KGARI = "https://parks.qld.gov.au/parks/kgari-fraser";

/* ────────────────────────────────────────────────────────────────
 * The ten places
 * ──────────────────────────────────────────────────────────────── */

const noosaHeads: Place = {
  slug: "noosa-heads",
  name: "Noosa Heads",
  eyebrow: "The headland",
  standfirst:
    "A patrolled beach along the bay, a national park over the point behind it, and the river mouth at the end of the street.",
  heroPhoto: photo("headlandView"),
  heroFocal: [0.5, 0.45],
  photos: photos([
    "headlandView",
    "beachNoosaHeadsSLSC",
    "beachLittleCoveNoosa4",
    "beachNoosaHeadsMain",
    "beachNoosaHeadsMain2",
    "beachNoosaHeadsMain3",
    "beachNoosaHeadsMain5",
    "beachLittleCoveNoosa2",
    "beachGraniteBayBeach",
    "beachNoosaHeadlandbeach",
    "wildNoosaNationalPark3",
    "beachNoosaHeadsSLSC2",
    "beachNoosaHeadsbeach",
    "beachNoosaHeadsSurf",
    "beachQueenslandStateArchives8",
    "beachSunsetinNoosa",
    "parkWalk",
    "laguna",
    "wildNoosaNationalPark4",
    "beachWalkinNoosa",
    "wildFlickrbrewbooksBanksia",
    "beachNoosaHeadsMain4",
    "beachNoosabeachraffi",
    "townNoosaHeadsboardwalk",
    "townNoosaHeadsMain2",
  ]),
  sections: [
    {
      kind: "intro",
      paragraphs: [
        "Noosa Heads is the point where the bay, the beach and the park meet. Main Beach runs north from the headland for a kilometre and a bit, with the boardwalk and the pandanus behind it and the surf club about halfway. Behind the beach the national park takes over the headland, and the coastal track leaves from the car park at the top of the hill.",
        "People come for the swimming and the walking, and for the fact that both start from the same street. Main Beach is the patrolled one; the flags and the sign at the top of the beach are the authority on the day, not this page. Little Cove, around the corner, has no lifesaving service and a sign that says so.",
        "The honest part: the headland car park fills early in summer, the walk back from the far end of the beach is longer than it looks, and the sand at the river end goes in and out with the tide and the dredging.",
      ],
      figures: photos(["beachNoosaHeadsSLSC", "beachLittleCoveNoosa4"]),
    },
    {
      kind: "strip",
      label: "Noosa Heads in pictures",
      photos: photos([
        "beachNoosaHeadsMain",
        "beachNoosaHeadsMain2",
        "beachNoosaHeadsMain3",
        "beachNoosaHeadsMain5",
        "beachLittleCoveNoosa2",
        "beachGraniteBayBeach",
        "beachNoosaHeadlandbeach",
        "wildNoosaNationalPark3",
      ]),
    },
    {
      kind: "three-up",
      kicker: "What it is like",
      title: "Three things you only get at the Heads",
      items: [
        {
          heading: "The boardwalk behind the sand",
          body: "A timber boardwalk runs behind Main Beach under the pandanus, with benches and the odd cafe table on it. It is the shade line on a hot afternoon and the reason the beach does not feel like a car park.",
        },
        {
          heading: "A park you walk into from town",
          body: "The national park starts where Hastings Street ends. The coastal track leaves the car park at the top of the hill and reaches Hell's Gates and the bays beyond on foot. QPWS publishes the distances and the alerts.",
        },
        {
          heading: "The river mouth at the end",
          body: "At the northern end of the beach the river meets the sea. The sand there shifts with the tide and the dredging, and the dog beach on the Spit is a council matter, so check the current map before you take a dog.",
        },
      ],
    },
    {
      kind: "band",
      kicker: "Before you swim",
      title: "The sign at the top of the beach is the authority",
      body: "Main Beach is patrolled, and the sign at the top of the sand lists the warnings for the day. Little Cove, Granite Bay and the bays past the point are not patrolled. The council's beach safety page holds the current patrol hours and the closed-water rules.",
      photo: photo("beachNoosaHeadsSLSC2"),
      action: { label: "Beach safety and patrol hours", href: COUNCIL_BEACHES },
    },
    {
      kind: "guides",
      kicker: "Read next",
      title: "Nine things worth reading before you arrive",
      items: [
        { href: "/see-do/national-park", label: "Noosa National Park", line: "The tracks, the alerts and the bays.", photo: photo("beachNoosaHeadsbeach") },
        { href: "/see-do/beaches", label: "The beaches", line: "Bay by bay, with the flags.", photo: photo("beachNoosaHeadsSurf") },
        { href: "/see-do/walks", label: "Walks", line: "From the boardwalk to the wild coast.", photo: photo("beachWalkinNoosa") },
        { href: "/guides/coastal-walk", label: "The coastal walk", line: "What the last kilometre is like.", photo: photo("wildNoosaNationalPark4") },
        { href: "/see-do/surf", label: "Surf", line: "Where the swell wraps the point.", photo: photo("beachQueenslandStateArchives8") },
        { href: "/see-do/water", label: "On the water", line: "The river, the ferry and the hire.", photo: photo("parkWalk") },
        { href: "/see-do/with-kids", label: "With kids", line: "The calm water and the short walks.", photo: photo("beachSunsetinNoosa") },
        { href: "/see-do/rainy-day", label: "When it rains", line: "What still works in a downpour.", photo: photo("laguna") },
        { href: "/see-do/fishing", label: "Fishing", line: "The bar, the beach and the rules.", photo: photo("wildFlickrbrewbooksBanksia") },
      ],
    },
    {
      kind: "stay",
      kicker: "Where to stay",
      title: "Four ways to base yourself at the Heads",
      items: [
        {
          name: "The beach frontage",
          line: "Hotels and apartments on the sand side of Hastings Street. Walk to the beach and to dinner; parking is time-limited.",
          href: "/stay?place=noosa-heads",
          photo: photo("beachNoosaHeadsMain4"),
        },
        {
          name: "The streets behind",
          line: "Holiday houses and apartments a few minutes up the hill. Quieter at night, and a walk down to the sand.",
          href: "/stay?place=noosa-heads",
          photo: photo("townNoosaHeadsboardwalk"),
        },
        {
          name: "Noosa Hill and the park edge",
          line: "Resorts and villas near the park entrance, with the track at the end of the road.",
          href: "/stay?place=noosa-heads",
          photo: photo("beachNoosabeachraffi"),
        },
        {
          name: "Little Cove",
          line: "A pocket of houses and apartments around a small beach with no lifesaving service.",
          href: "/stay?place=noosa-heads",
          photo: photo("townNoosaHeadsMain2"),
        },
      ],
    },
    {
      kind: "note",
      accent: "Park once, then walk.",
      body: "The car parks at the headland and along Hastings Street are the scarce thing here. If you are staying, leave the car and use the bus, the ferry and your feet. The council publishes the current parking rules and the time limits.",
    },
    {
      kind: "close",
      kicker: "Getting here and around",
      title: "Everything at the Heads is within a walk, if you pick the right base",
      body: "The bus interchange is at Noosa Junction, a short walk up the hill, and the ferry crosses the river from Tewantin. The council publishes parking, dogs, access and beach safety, and each of those pages is dated.",
      action: { label: "Parking and transport", href: COUNCIL_PARKING },
    },
  ],
  practical: [
    { label: "Parking", href: "/plan/parking" },
    { label: "Access", href: "/plan/accessibility" },
    { label: "Dogs", href: "/plan/pets" },
    { label: "Beach safety", href: "/plan/safety" },
  ],
  sources: [
    { label: "Visit Noosa — destinations", href: VISIT_NOOSA },
    { label: "Noosa Council — beaches and beach safety", href: COUNCIL_BEACHES },
    { label: "QPWS — Noosa National Park", href: QPWS_NOOSA },
    { label: "Noosa Heads Surf Life Saving Club", href: NOOSA_SLSC },
  ],
  checked: PLACES_CHECKED,
};

const hastingsStreet: Place = {
  slug: "hastings-street",
  name: "Hastings Street",
  eyebrow: "The strip",
  standfirst:
    "One street between the river jetty and the national park, with the sand on one side and the shops on the other.",
  heroPhoto: photo("hastings"),
  heroFocal: [0.5, 0.5],
  photos: photos([
    "hastings",
    "townHastingsStreetNoosa2",
    "townHastingsStreetNoosa4",
    "hastings2",
    "townHastingsStreetNoosa3",
    "townHastingsStreetNoosa5",
    "townHastingsStreetNoosa6",
    "hastingsLights",
    "longboards",
    "market",
    "townBoardwalkBistroon",
    "townPiccolinoRestaurantHastings",
    "townDiningareaLocale",
    "townBarLocaleRestaurant",
    "townBeachfronthotelHastings",
    "townBeachfronthotelHastings2",
    "townHotelHastingsStreet",
    "townMobilecoffeevan",
    "townStateLibQld5",
    "townGrilledfishat",
    "townInteriorofPiccolino",
    "townBoardwalkBistroon2",
    "beachNoosaHeadsMain2",
    "beachNoosaHeadsMain5",
  ]),
  sections: [
    {
      kind: "intro",
      paragraphs: [
        "Hastings Street is the one street in the shire that everyone walks. It runs from the river jetty at the western end to the national park at the eastern end, with Main Beach on the northern side and the shops, the restaurants and the hotels on the other.",
        "It is a walking street in the way a mall is: the footpath is wide, the tables are outside, and the pandanus and poinciana shade it. The surf club sits at the beach end, and the boardwalk behind the sand starts opposite it.",
        "The honest part: it is expensive, it is busy in the school holidays, and the parking is time-limited and scarce. In the quiet months it is a different street, and the same tables are easy to get.",
      ],
      figures: photos(["townHastingsStreetNoosa2", "townHastingsStreetNoosa4"]),
    },
    {
      kind: "strip",
      label: "Hastings Street in pictures",
      photos: photos([
        "hastings2",
        "townHastingsStreetNoosa3",
        "townHastingsStreetNoosa5",
        "townHastingsStreetNoosa6",
        "hastingsLights",
        "longboards",
        "market",
        "townBoardwalkBistroon",
      ]),
    },
    {
      kind: "three-up",
      kicker: "What it is like",
      title: "Three things to know before you walk it",
      items: [
        {
          heading: "It is short",
          body: "The whole street is a few hundred metres. You can walk it end to end in ten minutes, and most people do, twice a day. The interesting parts are the lanes and the arcades off it.",
        },
        {
          heading: "The tables are the point",
          body: "The restaurants put their tables on the footpath and the beach is a few steps away. In December you will wait for one. In May you will not.",
        },
        {
          heading: "The car is the problem",
          body: "Parking on the street is time-limited and the car parks fill early. The bus interchange at Noosa Junction is a short walk up the hill.",
        },
      ],
    },
    {
      kind: "band",
      kicker: "Eating here",
      title: "The street is the eating strip, and it is not the whole of Noosa",
      body: "Hastings Street holds most of the shire's best-known restaurants, and the menus are priced for the strip. Noosa Junction and Noosaville are ten minutes away and cheaper. Our eating guide covers the street, the Junction and the river, and says what each is good for.",
      photo: photo("townDiningareaLocale"),
      action: { label: "Read the Hastings Street eating guide", href: "/eat-drink/hastings-street" },
    },
    {
      kind: "guides",
      kicker: "Read next",
      title: "Nine things worth reading before you arrive",
      items: [
        { href: "/eat-drink/hastings-street", label: "Eating on Hastings Street", line: "What the strip is good for.", photo: photo("townBarLocaleRestaurant") },
        { href: "/eat-drink/coffee-and-breakfast", label: "Coffee and breakfast", line: "Where the morning starts.", photo: photo("townMobilecoffeevan") },
        { href: "/see-do/beaches", label: "The beaches", line: "Main Beach, and the bays past it.", photo: photo("beachNoosaHeadsMain2") },
        { href: "/see-do/national-park", label: "Noosa National Park", line: "The park starts at the end of the street.", photo: photo("townHotelHastingsStreet") },
        { href: "/see-do/walks", label: "Walks", line: "The boardwalk and the headland track.", photo: photo("townBeachfronthotelHastings2") },
        { href: "/see-do/with-kids", label: "With kids", line: "The patrolled sand and the short walks.", photo: photo("townBeachfronthotelHastings") },
        { href: "/see-do/rainy-day", label: "When it rains", line: "The street in a downpour.", photo: photo("townPiccolinoRestaurantHastings") },
        { href: "/guides/first-week", label: "A first week", line: "Seven days, and what to book early.", photo: photo("townInteriorofPiccolino") },
        { href: "/see-do/surf", label: "Surf", line: "The point and the beach break.", photo: photo("longboards") },
      ],
    },
    {
      kind: "stay",
      kicker: "Where to stay",
      title: "Four ways to stay on or near the strip",
      items: [
        {
          name: "On the beachfront",
          line: "Hotels and resorts with the sand across the road. The most expensive base in the shire, and the only one where the car stays parked.",
          href: "/stay?place=hastings-street",
          photo: photo("townBoardwalkBistroon2"),
        },
        {
          name: "Apartments on the strip",
          line: "Self-contained apartments above and behind the shops. Good for a week, and the beach is a two-minute walk.",
          href: "/stay?place=hastings-street",
          photo: photo("townGrilledfishat"),
        },
        {
          name: "The lanes behind",
          line: "Smaller buildings and holiday lets a street back, with the same walk to the sand and a quieter night.",
          href: "/stay?place=hastings-street",
          photo: photo("townStateLibQld5"),
        },
        {
          name: "Noosa Junction instead",
          line: "Ten minutes up the hill, with the bus interchange, the bars and a lower price. The beach is a walk or a bus ride.",
          href: "/stay?place=noosa-junction",
          photo: photo("beachNoosaHeadsMain5"),
        },
      ],
    },
    {
      kind: "note",
      accent: "Go early, or go in May.",
      body: "The street is at its best before nine in the morning, when the tables are empty and the light is on the pandanus. In the Christmas and Easter weeks it is the busiest place in the shire, and you will queue for a table and for a park.",
    },
    {
      kind: "close",
      kicker: "Getting here and around",
      title: "Walk it, and leave the car somewhere you can leave it",
      body: "The street is a few hundred metres end to end, and the parking is time-limited. The bus interchange at Noosa Junction is a short walk up the hill, and the council publishes the current parking rules.",
      action: { label: "Parking and transport", href: COUNCIL_PARKING },
    },
  ],
  practical: [
    { label: "Parking", href: "/plan/parking" },
    { label: "Access", href: "/plan/accessibility" },
    { label: "Dogs", href: "/plan/pets" },
    { label: "Beach safety", href: "/plan/safety" },
  ],
  sources: [
    { label: "Visit Noosa — destinations", href: VISIT_NOOSA },
    { label: "Noosa Council — parking and transport", href: COUNCIL_PARKING },
    { label: "Noosa Council — beaches and beach safety", href: COUNCIL_BEACHES },
  ],
  checked: PLACES_CHECKED,
};

const noosaJunction: Place = {
  slug: "noosa-junction",
  name: "Noosa Junction",
  eyebrow: "The village heart",
  standfirst:
    "The shire's everyday centre: the bus interchange, the bars, the coffee and the shops people actually use.",
  heroPhoto: photo("townNoosaBusStation"),
  photos: photos([
    "townNoosaBusStation",
    "townLockItor",
    "townLockItor2",
    "townTransLinkbusNo",
    "sunset",
    "mainBeach",
    "noosaBeachWide",
    "noosa2008",
    "townNoosaQueenslandBeach",
    "townNoosaHeadsSurf",
    "beachNoosaMainBeach",
    "beachSandcastleat",
    "waterHousesinNoosa",
    "waterManwithstand",
    "townHolidayresorton",
    "townOceanfronthotel",
    "waterNoosaHarbourResort",
  ]),
  sections: [
    {
      kind: "intro",
      paragraphs: [
        "Noosa Junction is the part of Noosa Heads that does not sell itself. It sits up the hill from Hastings Street, around the bus interchange, and it is where the shire's shops, bars, cafes and services are. The street names are different and so are the prices.",
        "People come here for the food and the coffee, for the bus, and for a base that costs less than the beachfront. The walk down to Main Beach takes a few minutes on foot and the bus takes less.",
        "The honest part: it is a working town centre rather than a destination. The traffic is real, the car parks are signed and time-limited, and the signage is not always pretty.",
      ],
      figures: photos(["townLockItor", "townLockItor2"]),
    },
    {
      kind: "lead",
      kicker: "Getting around",
      title: "The interchange is the reason to base yourself here",
      body: [
        "The bus interchange at Noosa Junction is the shire's hub. From it the buses run to Hastings Street, to Noosaville, to Tewantin and down the coast. If you are staying for a week and you do not want to drive, this is the base that makes the rest of the shire reachable.",
        "The council publishes the routes and the fares, and the operator publishes the timetable. We do not print either, because both change.",
      ],
      photo: photo("townTransLinkbusNo"),
    },
    {
      kind: "three-up",
      kicker: "What it is like",
      title: "Three things to know about the Junction",
      items: [
        {
          heading: "It is not the beach",
          body: "The sand is a walk or a bus ride down the hill. What you get instead is a street of shops that stay open in the evening and a coffee culture that does not close in winter.",
        },
        {
          heading: "The parking is signed, and enforced",
          body: "The car parks around the Junction are time-limited and the signs are explicit about it. Read the sign rather than the car beside you.",
        },
        {
          heading: "It is where the shire eats",
          body: "The Junction's restaurants and cafes are priced for locals. Our eating guide covers the Junction alongside Hastings Street and the river, and says what each is for.",
        },
      ],
    },
    {
      kind: "band",
      kicker: "Eating here",
      title: "The Junction is where the shire eats on a Tuesday",
      body: "The restaurants here are not the ones on the beachfront, and the prices are not either. Our guide to eating in the Junction covers what the street is good for and links the venues' own pages, because menus and hours move.",
      action: { label: "Read the Noosa Junction eating guide", href: "/eat-drink/noosa-junction" },
    },
    {
      kind: "guides",
      kicker: "Read next",
      title: "Nine things worth reading before you arrive",
      items: [
        { href: "/eat-drink/noosa-junction", label: "Eating in the Junction", line: "The street, and what it costs.", photo: photo("townNoosaQueenslandBeach") },
        { href: "/eat-drink/coffee-and-breakfast", label: "Coffee and breakfast", line: "Where the morning starts.", photo: photo("townNoosaHeadsSurf") },
        { href: "/plan/getting-around", label: "Getting around", line: "The bus, the ferry and the walk.", photo: photo("noosa2008") },
        { href: "/see-do/beaches", label: "The beaches", line: "Main Beach, ten minutes down the hill.", photo: photo("mainBeach") },
        { href: "/see-do/with-kids", label: "With kids", line: "Short walks and calm water.", photo: photo("beachSandcastleat") },
        { href: "/see-do/rainy-day", label: "When it rains", line: "What still works in a downpour.", photo: photo("sunset") },
        { href: "/guides/first-week", label: "A first week", line: "Seven days, and what to book early.", photo: photo("noosaBeachWide") },
        { href: "/see-do/surf", label: "Surf", line: "The point and the beach break.", photo: photo("waterManwithstand") },
        { href: "/plan/parking", label: "Parking", line: "The signs, and what they mean.", photo: photo("beachNoosaMainBeach") },
      ],
    },
    {
      kind: "stay",
      kicker: "Where to stay",
      title: "Four bases within reach of the Junction",
      items: [
        {
          name: "The Junction itself",
          line: "Apartments and motels around the interchange. The bus is at the door and the beach is a walk down the hill.",
          href: "/stay?place=noosa-junction",
          photo: photo("waterHousesinNoosa"),
        },
        {
          name: "Noosa Hill",
          line: "The streets between the Junction and the beach. Houses and apartments, with a walk either way.",
          href: "/stay?place=noosa-heads",
          photo: photo("townHolidayresorton"),
        },
        {
          name: "The beach frontage",
          line: "Hastings Street, ten minutes away on foot. The most expensive base, and the car stays parked.",
          href: "/stay?place=hastings-street",
          photo: photo("townOceanfronthotel"),
        },
        {
          name: "Noosaville",
          line: "The river, a short bus ride away, with the shire's apartments and the marina.",
          href: "/stay?place=noosaville",
          photo: photo("waterNoosaHarbourResort"),
        },
      ],
    },
    {
      kind: "note",
      accent: "Read the sign, not the car.",
      body: "The car parks around the Junction are time-limited and the signs say exactly how long. The lock-it-or-lose-it signs are not decoration: take the valuables out of the car, and check the time limit before you walk off.",
    },
    {
      kind: "close",
      kicker: "Getting here and around",
      title: "The Junction is the base that does not need a car",
      body: "The interchange is the shire's bus hub, the walk down to the beach is short, and the council publishes the routes, the fares and the parking rules. Each of those pages is dated.",
      action: { label: "Getting around", href: "/plan/getting-around" },
    },
  ],
  practical: [
    { label: "Parking", href: "/plan/parking" },
    { label: "Getting around", href: "/plan/getting-around" },
    { label: "Access", href: "/plan/accessibility" },
    { label: "Beach safety", href: "/plan/safety" },
  ],
  sources: [
    { label: "Visit Noosa — destinations", href: VISIT_NOOSA },
    { label: "Noosa Council — parking and transport", href: COUNCIL_PARKING },
    { label: "Noosa Council — beaches and beach safety", href: COUNCIL_BEACHES },
  ],
  checked: PLACES_CHECKED,
};

const noosaville: Place = {
  slug: "noosaville",
  name: "Noosaville",
  eyebrow: "The river",
  standfirst:
    "Gympie Terrace on the water, the marina, the ferry, and most of the shire's apartments.",
  heroPhoto: photo("waterNoosaRiverupstream"),
  photos: photos([
    "waterNoosaRiverupstream",
    "townGympieTerraceNoosaville",
    "townNoosafarmersmarket",
    "waterNoosaRiverdownstream",
    "waterTheBoathouseFloating",
    "waterNoosavillefromNoosa",
    "waterNoosavillefromNoosa2",
    "waterNoosawaters",
    "townNoosaBoathouseNoosaville",
    "townNoosaFerryon",
    "waterSunsetsoverNoosa",
    "townNoosafarmersmarket2",
    "townNoosaBoathouseNoosaville2",
    "townNoosaBoathouseNoosaville3",
    "townNoosaFerryon2",
    "waterNoosariver",
    "beachNoosaNo",
    "beachNoosaRUCField",
    "waterHousesinNoosa",
    "townNoosaQuays",
    "riverBoats",
    "waterNoosaHeadsseen",
    "riverTown",
    "waterStateLibQld",
    "waterStateLibQld2",
  ]),
  sections: [
    {
      kind: "intro",
      paragraphs: [
        "Noosaville is the river town. Gympie Terrace runs along the northern bank of the Noosa River, with jetties, marinas, cafes and apartments on the water side and the road on the other. The river is the reason to come, and in the late afternoon it is the best light in the shire.",
        "This is where most of the shire's self-contained apartments are, and where the ferry from Tewantin lands. The farmers market is on Weyba Road, a short drive from the Terrace.",
        "The honest part: the beach is a bus ride or a drive away, and the Terrace is a road as much as a promenade. On a still evening the water is worth it. In a wet week it is a wet road.",
      ],
      figures: photos(["townGympieTerraceNoosaville", "townNoosafarmersmarket"]),
    },
    {
      kind: "strip",
      label: "Noosaville in pictures",
      photos: photos([
        "waterNoosaRiverdownstream",
        "waterTheBoathouseFloating",
        "waterNoosavillefromNoosa",
        "waterNoosavillefromNoosa2",
        "waterNoosawaters",
        "townNoosaBoathouseNoosaville",
        "townNoosaFerryon",
        "waterSunsetsoverNoosa",
      ]),
    },
    {
      kind: "three-up",
      kicker: "What it is like",
      title: "Three things to know about the Ville",
      items: [
        {
          heading: "The river is the street",
          body: "Boats moor at the jetties, kayaks and paddle boards go out from the foreshore, and the Boathouse floats on the water. If you want to be on the river rather than beside it, this is the place.",
        },
        {
          heading: "It is the apartment base",
          body: "Most of the shire's self-contained apartments are here, and they are usually cheaper than the beachfront. The trade is the distance to the sand.",
        },
        {
          heading: "The ferry lands here",
          body: "The Noosa River ferry crosses from Tewantin and the North Shore. The operator's own page carries the timetable and the fares, and the council publishes the service.",
        },
      ],
    },
    {
      kind: "band",
      kicker: "The market",
      title: "The farmers market is on Weyba Road, not on the river",
      body: "The Noosa Farmers Market sets up on Weyba Road, a short drive from Gympie Terrace. The market's own page carries the day and the trading hours, and we do not print either here because they change with the season.",
      photo: photo("townNoosafarmersmarket2"),
      action: { label: "The market's own page", href: "https://noosafarmersmarket.com.au/" },
    },
    {
      kind: "guides",
      kicker: "Read next",
      title: "Nine things worth reading before you arrive",
      items: [
        { href: "/eat-drink/noosaville", label: "Eating in Noosaville", line: "The Terrace, and the water.", photo: photo("townNoosaBoathouseNoosaville2") },
        { href: "/see-do/water", label: "On the water", line: "Hire, the ferry and the ramps.", photo: photo("waterNoosawaters") },
        { href: "/guides/noosa-river", label: "The river", line: "From the bar to the lake.", photo: photo("waterNoosariver") },
        { href: "/see-do/fishing", label: "Fishing", line: "The river, the bar and the rules.", photo: photo("waterStateLibQld") },
        { href: "/see-do/with-kids", label: "With kids", line: "Calm water and short walks.", photo: photo("townNoosaFerryon2") },
        { href: "/see-do/rainy-day", label: "When it rains", line: "The river in a downpour.", photo: photo("beachNoosaNo") },
        { href: "/plan/getting-around", label: "Getting around", line: "The bus and the ferry.", photo: photo("riverBoats") },
        { href: "/see-do/beaches", label: "The beaches", line: "A bus ride from the Terrace.", photo: photo("waterNoosaHeadsseen") },
        { href: "/guides/first-week", label: "A first week", line: "Seven days, and what to book early.", photo: photo("beachNoosaRUCField") },
      ],
    },
    {
      kind: "stay",
      kicker: "Where to stay",
      title: "Four ways to stay on the river",
      items: [
        {
          name: "On Gympie Terrace",
          line: "Apartments and resorts along the riverfront, with jetties and the cafes at the door.",
          href: "/stay?place=noosaville",
          photo: photo("townNoosaQuays"),
        },
        {
          name: "The marina side",
          line: "Resorts near the marina and Lake Doonella, a short walk from the Terrace.",
          href: "/stay?place=noosaville",
          photo: photo("waterHousesinNoosa"),
        },
        {
          name: "The holiday park",
          line: "Caravan and camping on the river bank, a few minutes from the Terrace.",
          href: "/stay?place=noosaville",
          photo: photo("riverTown"),
        },
        {
          name: "Tewantin and the North Shore",
          line: "Across the water, with the ferry at the end of the street and the beach on the far side.",
          href: "/stay?place=tewantin",
          photo: photo("waterStateLibQld2"),
        },
      ],
    },
    {
      kind: "note",
      accent: "The river is the point.",
      body: "Noosaville is not the beach, and it does not try to be. Come for the water, the boats and the light at the end of the day, and treat the sand as a trip rather than a doorstep.",
    },
    {
      kind: "close",
      kicker: "Getting here and around",
      title: "The river is the reason to stay, and the bus is how you leave",
      body: "The ferry lands at Noosaville from Tewantin, the buses run to Hastings Street and the Junction, and the council publishes the routes and the fares. Parking on the Terrace is signed and time-limited.",
      action: { label: "Getting around", href: "/plan/getting-around" },
    },
  ],
  practical: [
    { label: "Parking", href: "/plan/parking" },
    { label: "Getting around", href: "/plan/getting-around" },
    { label: "Access", href: "/plan/accessibility" },
    { label: "Dogs", href: "/plan/pets" },
  ],
  sources: [
    { label: "Visit Noosa — destinations", href: VISIT_NOOSA },
    { label: "Noosa Council — Noosa North Shore ferry", href: COUNCIL_FERRY },
    { label: "Noosa North Shore Ferries — the operator", href: FERRY_OPERATOR },
    { label: "Noosa Farmers Market", href: "https://noosafarmersmarket.com.au/" },
  ],
  checked: PLACES_CHECKED,
};

const sunshineBeach: Place = {
  slug: "sunshine-beach",
  name: "Sunshine Beach",
  eyebrow: "South of the headland",
  standfirst:
    "An exposed surf beach at the end of the coastal walk, with the surf club on the hill and the national park at one end.",
  heroPhoto: photo("sunshine"),
  photos: photos([
    "sunshine",
    "sunshineClub",
    "beachNoosaQueenslandSunshine",
    "beachCastawaystoLake",
    "beachNoosaHeadsMain3",
    "beachNoosaHeadsMain5",
    "beachSunsetoverNoosa",
    "beachSunsetoverNoosa2",
    "beachSunsetoverNoosa3",
    "beachSunsetoverNoosa4",
    "beachIMG6616william",
    "beachNoosaFestivalof",
    "beachStateLibQld2",
    "beachQueenslandStateArchives9",
    "waterHousesinNoosa",
    "townNoosaQuays",
    "noosaBeachWide",
  ]),
  sections: [
    {
      kind: "intro",
      paragraphs: [
        "Sunshine Beach is the surf beach south of the headland. It faces the open ocean rather than the bay, so the swell is bigger and the wind matters more. The surf club sits on the rise above the sand, and the coastal walk from Noosa Heads comes out at the northern end.",
        "People come for the surf, for the walk, and for a quieter week than Hastings Street. The village behind the beach is residential, with a small strip of shops and cafes.",
        "The honest part: the beach is exposed, the patrolled area is a section of a long beach rather than the whole thing, and the walk back up from the sand is a hill.",
      ],
      figures: photos(["sunshineClub", "beachNoosaQueenslandSunshine"]),
    },
    {
      kind: "lead",
      kicker: "The coast here",
      title: "The beach runs north into the park and south into Castaways",
      body: [
        "From the surf club the sand runs north to the national park, where the coastal track climbs back towards Noosa Heads, and south towards Castaways Beach and the lake behind it. The park's own journey page gives the distance of the coastal walk and the current alerts.",
        "The exposure is the difference. This is not the sheltered bay: check the wind and the swell before you swim, and swim between the flags where the flags are.",
      ],
      photo: photo("beachCastawaystoLake"),
    },
    {
      kind: "three-up",
      kicker: "What it is like",
      title: "Three things to know about Sunshine Beach",
      items: [
        {
          heading: "It is a surf beach",
          body: "The swell comes straight in from the ocean. On a big day the flags move and the sand is the only safe place to stand. The surf club's page carries what is happening on the day.",
        },
        {
          heading: "The walk ends here",
          body: "The coastal walk from the Noosa Heads car park finishes at Sunshine Beach. Doing it one way and getting the bus back is the sensible version.",
        },
        {
          heading: "The village is residential",
          body: "Behind the beach the streets are houses, not resorts. That is the appeal for a week, and the reason there is less to do after dark.",
        },
      ],
    },
    {
      kind: "band",
      kicker: "Before you swim",
      title: "The flags are the authority here, more than anywhere else in the shire",
      body: "Sunshine Beach takes the open ocean swell. The patrolled section is marked, the rest is not, and the council's beach safety page holds the current rules and hours. If the flags are not up, the beach is not being watched.",
      action: { label: "Beach safety and patrol hours", href: COUNCIL_BEACHES },
    },
    {
      kind: "guides",
      kicker: "Read next",
      title: "Nine things worth reading before you arrive",
      items: [
        { href: "/see-do/surf", label: "Surf", line: "Where the swell hits, and when.", photo: photo("beachNoosaFestivalof") },
        { href: "/guides/coastal-walk", label: "The coastal walk", line: "The track that ends here.", photo: photo("beachStateLibQld2") },
        { href: "/see-do/walks", label: "Walks", line: "The headland and the coast south.", photo: photo("beachNoosaHeadsMain3") },
        { href: "/see-do/beaches", label: "The beaches", line: "Bay by bay, south to north.", photo: photo("beachSunsetoverNoosa") },
        { href: "/see-do/with-kids", label: "With kids", line: "Where the water is calm.", photo: photo("beachIMG6616william") },
        { href: "/see-do/fishing", label: "Fishing", line: "The beach, the bar and the rules.", photo: photo("beachSunsetoverNoosa3") },
        { href: "/see-do/water", label: "On the water", line: "The lake behind the beach.", photo: photo("waterHousesinNoosa") },
        { href: "/see-do/rainy-day", label: "When it rains", line: "What still works in a downpour.", photo: photo("beachSunsetoverNoosa4") },
        { href: "/guides/first-week", label: "A first week", line: "Seven days, and what to book early.", photo: photo("beachQueenslandStateArchives9") },
      ],
    },
    {
      kind: "stay",
      kicker: "Where to stay",
      title: "Four bases near Sunshine Beach",
      items: [
        {
          name: "The streets behind the beach",
          line: "Houses and apartments a short walk from the sand. Residential, quiet, and a week is the usual booking.",
          href: "/stay?place=sunshine-beach",
          photo: photo("beachSunsetoverNoosa2"),
        },
        {
          name: "Castaways and the lake",
          line: "The coast south of the beach, with the lake behind it and a longer walk to a surf club.",
          href: "/stay?place=sunshine-beach",
          photo: photo("noosaBeachWide"),
        },
        {
          name: "Peregian Beach",
          line: "The next village south, with a patrolled beach, a market and a square of shops.",
          href: "/stay?place=peregian-beach",
          photo: photo("beachNoosaHeadsMain5"),
        },
        {
          name: "Noosa Heads",
          line: "Ten minutes north, with the bay, the park and the restaurants. The busy base.",
          href: "/stay?place=noosa-heads",
          photo: photo("townNoosaQuays"),
        },
      ],
    },
    {
      kind: "note",
      accent: "Walk it one way.",
      body: "The coastal walk from the Noosa Heads car park to Sunshine Beach is the best thing in the shire to do on foot. Do it in the morning, finish at the surf club for lunch, and take the bus back rather than walking the road.",
    },
    {
      kind: "close",
      kicker: "Getting here and around",
      title: "A surf beach with a walk at one end and a bus at the other",
      body: "The buses run along the coast road between Peregian, Sunshine Beach and Noosa Heads, and the council publishes the routes and the fares. Parking near the surf club is limited in summer.",
      action: { label: "Getting around", href: "/plan/getting-around" },
    },
  ],
  practical: [
    { label: "Beach safety", href: "/plan/safety" },
    { label: "Parking", href: "/plan/parking" },
    { label: "Dogs", href: "/plan/pets" },
    { label: "Getting around", href: "/plan/getting-around" },
  ],
  sources: [
    { label: "Visit Noosa — destinations", href: VISIT_NOOSA },
    { label: "Noosa Council — beaches and beach safety", href: COUNCIL_BEACHES },
    { label: "QPWS — the coastal walk", href: QPWS_COASTAL },
    { label: "Sunshine Beach Surf Life Saving Club", href: SUNSHINE_SLSC },
  ],
  checked: PLACES_CHECKED,
};

const peregianBeach: Place = {
  slug: "peregian-beach",
  name: "Peregian Beach",
  eyebrow: "South of the headland",
  standfirst:
    "A patrolled beach, a village square of shops and a market on the first and third Sunday of the month.",
  heroPhoto: photo("beachPeregianBeach"),
  photos: photos([
    "beachPeregianBeach",
    "beachShopsinPeregian",
    "beachPeregianBeach2",
    "peregianShops",
    "beachPeregianBeach3",
    "peregian",
    "beachSunsetoverNoosa",
    "beachSunsetoverNoosa2",
    "beachNoosaHeadsMain3",
    "beachCastawaystoLake",
    "beachNoosaHeadsMain4",
    "beachNoosaQueenslandSunshine",
    "beachSunsetoverNoosa3",
    "beachSunsetoverNoosa4",
    "beachIMG6616william",
    "beachStateLibQld2",
    "townOceanfronthotel",
    "townNoosaQuays",
  ]),
  sections: [
    {
      kind: "intro",
      paragraphs: [
        "Peregian Beach is the village south of Sunshine Beach. It has a patrolled beach, a square of shops and cafes behind it, and a market that runs on the first and third Sunday of the month. It is smaller than Noosa Heads and it feels like a neighbourhood rather than a resort.",
        "People come for the beach and the square, and for a week that is quieter than Hastings Street. The dunes behind the sand are low and the scrub is casuarina and pandanus.",
        "The honest part: the village is small, so a week here is a week of beach, walks and the square. Anything else is a drive.",
      ],
      figures: photos(["beachShopsinPeregian", "beachPeregianBeach2"]),
    },
    {
      kind: "lead",
      kicker: "The coast here",
      title: "Dunes, casuarinas and a beach that runs for kilometres",
      body: [
        "The sand at Peregian runs north towards Sunshine Beach and south towards Coolum, with dune scrub and casuarinas behind it. The patrolled section is marked; the rest is not.",
        "The village square sits a short walk from the beach, and the market sets up beside the surf club on the first and third Sunday of each month. The club's own page carries the trading hours.",
      ],
      photo: photo("beachPeregianBeach3"),
    },
    {
      kind: "three-up",
      kicker: "What it is like",
      title: "Three things to know about Peregian",
      items: [
        {
          heading: "The market is a fortnightly fixture",
          body: "The Peregian Beach Markets run on the first and third Sunday of the month, run by the surf club. It is the village's busiest morning and the easiest way to meet the place.",
        },
        {
          heading: "The square is the village",
          body: "A few streets of shops and cafes behind the beach, with tables outside. It is small enough to learn in a day and quiet enough to read in.",
        },
        {
          heading: "It is a drive from Noosa",
          body: "Peregian is about ten minutes south of Noosa Heads by car and a bus ride along the coast road. The council publishes the routes and the fares.",
        },
      ],
    },
    {
      kind: "band",
      kicker: "The market",
      title: "First and third Sunday, beside the surf club",
      body: "The Peregian Beach Markets are run by the Peregian Beach Surf Life Saving Club on the first and third Sunday of every month. The club's own page carries the trading hours and the stall details, and it is the authority if the two ever disagree.",
      photo: photo("peregian"),
      action: { label: "The club's market page", href: PEREGIAN_MARKETS },
    },
    {
      kind: "guides",
      kicker: "Read next",
      title: "Nine things worth reading before you arrive",
      items: [
        { href: "/see-do/beaches", label: "The beaches", line: "The patrolled sand, and the rest.", photo: photo("beachSunsetoverNoosa") },
        { href: "/see-do/surf", label: "Surf", line: "The beach break south of the point.", photo: photo("beachNoosaQueenslandSunshine") },
        { href: "/see-do/walks", label: "Walks", line: "The coast north and south.", photo: photo("beachCastawaystoLake") },
        { href: "/see-do/with-kids", label: "With kids", line: "The patrolled beach and the square.", photo: photo("beachIMG6616william") },
        { href: "/see-do/fishing", label: "Fishing", line: "The beach, and the rules.", photo: photo("beachSunsetoverNoosa3") },
        { href: "/eat-drink/coffee-and-breakfast", label: "Coffee and breakfast", line: "The square in the morning.", photo: photo("peregianShops") },
        { href: "/see-do/rainy-day", label: "When it rains", line: "What still works in a downpour.", photo: photo("beachSunsetoverNoosa4") },
        { href: "/guides/first-week", label: "A first week", line: "Seven days, and what to book early.", photo: photo("beachStateLibQld2") },
        { href: "/plan/getting-around", label: "Getting around", line: "The bus along the coast road.", photo: photo("beachSunsetoverNoosa2") },
      ],
    },
    {
      kind: "stay",
      kicker: "Where to stay",
      title: "Four bases near Peregian",
      items: [
        {
          name: "The village streets",
          line: "Houses and apartments within a walk of the beach and the square. Quiet, and a week is the usual booking.",
          href: "/stay?place=peregian-beach",
          photo: photo("beachNoosaHeadsMain3"),
        },
        {
          name: "The beachfront",
          line: "Apartments facing the sand, with the patrolled section a short walk along.",
          href: "/stay?place=peregian-beach",
          photo: photo("beachNoosaHeadsMain4"),
        },
        {
          name: "Sunshine Beach",
          line: "The next village north, with a surf beach and the coastal walk at the top of the street.",
          href: "/stay?place=sunshine-beach",
          photo: photo("townOceanfronthotel"),
        },
        {
          name: "Noosa Heads",
          line: "Ten minutes north, with the bay, the park and the restaurants. The busy base.",
          href: "/stay?place=noosa-heads",
          photo: photo("townNoosaQuays"),
        },
      ],
    },
    {
      kind: "note",
      accent: "Learn the square first.",
      body: "Peregian is small enough that the square is the whole village. Walk it once, find the coffee and the bakery, and the rest of the week arranges itself around the beach and the market.",
    },
    {
      kind: "close",
      kicker: "Getting here and around",
      title: "A village you can walk, on a coast road you can bus",
      body: "The buses run along the coast road between Coolum, Peregian, Sunshine Beach and Noosa Heads, and the council publishes the routes and the fares. The beach is patrolled in a marked section; the rest is not.",
      action: { label: "Getting around", href: "/plan/getting-around" },
    },
  ],
  practical: [
    { label: "Beach safety", href: "/plan/safety" },
    { label: "Parking", href: "/plan/parking" },
    { label: "Dogs", href: "/plan/pets" },
    { label: "Getting around", href: "/plan/getting-around" },
  ],
  sources: [
    { label: "Visit Noosa — destinations", href: VISIT_NOOSA },
    { label: "Peregian Beach Surf Life Saving Club — markets", href: PEREGIAN_MARKETS },
    { label: "Noosa Council — beaches and beach safety", href: COUNCIL_BEACHES },
  ],
  checked: PLACES_CHECKED,
};

const otherBeaches: Place = {
  slug: "other-beaches",
  name: "The park bays and the Spit",
  eyebrow: "The rest of the coast",
  standfirst:
    "Little Cove, Granite Bay, Hell's Gates and Alexandria Bay: the sand you can only reach on foot, and the Spit at the river mouth.",
  heroPhoto: photo("hellsGate"),
  photos: photos([
    "hellsGate",
    "beachLittleCoveNoosa3",
    "beachGraniteBayRocks",
    "alexandriaBay",
    "beachAlexandriaBay",
    "beachWindsweptheadlandat",
    "beachNoosaheadraffi",
    "coastCliffs",
    "wildCoast",
    "beachQueenslandStateArchives10",
    "beachPebbledbeachon",
    "beachLittleCoveNoosa6",
    "wildNoosaNationalPark2",
    "wildNoosacoast",
    "waterNoosaNationalPark",
    "beachGraniteBayat",
    "beachGraniteBayShore",
    "beachNoosaNationalPark",
    "beachCaterpillartrain",
    "beachWalkalongWallum",
    "beachQueenslandStateArchives7",
    "wildFlickrbrewbooksBanksia2",
    "wildFlickrbrewbooksBanksia3",
    "beachAlexandriaBayand",
    "beachLittleCoveNoosa5",
  ]),
  sections: [
    {
      kind: "intro",
      paragraphs: [
        "Past the end of Hastings Street the coast stops being a beach with a road behind it. Little Cove is the first of the small bays, then Granite Bay under the headland, then Hell's Gates, the Devil's Kitchen, Monumental Cove and Alexandria Bay, which is the biggest of them and the furthest on foot.",
        "None of them is patrolled. There is no lifesaving service at Little Cove and the sign on the beach says so. The water is clear and the sand is often empty, which is the whole reason to walk in.",
        "The Spit is the other end of the story: the sand at the river mouth, where the council runs a dog beach and where the sand moves with the tide and the dredging. The council's map is the authority on where dogs are allowed.",
      ],
      figures: photos(["beachLittleCoveNoosa3", "beachGraniteBayRocks"]),
    },
    {
      kind: "strip",
      label: "The park bays in pictures",
      photos: photos([
        "alexandriaBay",
        "beachAlexandriaBay",
        "beachWindsweptheadlandat",
        "beachNoosaheadraffi",
        "coastCliffs",
        "wildCoast",
        "beachQueenslandStateArchives10",
        "beachPebbledbeachon",
      ]),
    },
    {
      kind: "three-up",
      kicker: "What it is like",
      title: "Three things to know before you walk in",
      items: [
        {
          heading: "There is no lifesaving service",
          body: "Little Cove, Granite Bay and Alexandria Bay are not patrolled. The signs on the beaches say so. Take the water seriously, and swim at Main Beach if you want the flags.",
        },
        {
          heading: "The bays are the reward for the walk",
          body: "The coastal track passes each of them. The park's own journey page gives the distance of the walk and the current alerts, and it is the authority on closures.",
        },
        {
          heading: "The Spit is a different place",
          body: "At the river mouth the sand is managed, the dog beach is a council matter and the shoreline changes. Check the council's map rather than last year's advice.",
        },
      ],
    },
    {
      kind: "band",
      kicker: "Before you swim",
      title: "The bays are beautiful and unwatched",
      body: "There is no lifesaving service at Little Cove, Granite Bay or Alexandria Bay. The council publishes which beaches are patrolled and when, and the park publishes the track conditions. Both are dated, and both are the authority.",
      photo: photo("beachLittleCoveNoosa6"),
      action: { label: "Beach safety and patrol hours", href: COUNCIL_BEACHES },
    },
    {
      kind: "guides",
      kicker: "Read next",
      title: "Nine things worth reading before you arrive",
      items: [
        { href: "/see-do/national-park", label: "Noosa National Park", line: "The tracks, the alerts and the bays.", photo: photo("wildNoosaNationalPark2") },
        { href: "/guides/coastal-walk", label: "The coastal walk", line: "Every bay on the way.", photo: photo("wildNoosacoast") },
        { href: "/see-do/walks", label: "Walks", line: "How far each bay is on foot.", photo: photo("beachWalkalongWallum") },
        { href: "/see-do/beaches", label: "The beaches", line: "Which sand is patrolled.", photo: photo("beachLittleCoveNoosa5") },
        { href: "/see-do/surf", label: "Surf", line: "Where the swell wraps in.", photo: photo("beachGraniteBayat") },
        { href: "/see-do/fishing", label: "Fishing", line: "The rocks, and the rules.", photo: photo("beachGraniteBayShore") },
        { href: "/see-do/with-kids", label: "With kids", line: "Why the patrolled beach is the one.", photo: photo("beachNoosaNationalPark") },
        { href: "/plan/pets", label: "Travelling with a dog", line: "The Spit, and the council's map.", photo: photo("beachCaterpillartrain") },
        { href: "/see-do/rainy-day", label: "When it rains", line: "The track in a downpour.", photo: photo("waterNoosaNationalPark") },
      ],
    },
    {
      kind: "stay",
      kicker: "Where to stay",
      title: "There is nowhere to stay in the bays, so base yourself here",
      items: [
        {
          name: "Little Cove",
          line: "Houses and apartments around the small beach at the end of Hastings Street. No lifesaving service on the sand.",
          href: "/stay?place=noosa-heads",
          photo: photo("wildFlickrbrewbooksBanksia2"),
        },
        {
          name: "The park edge",
          line: "Resorts and villas near the park entrance, with the track at the end of the road.",
          href: "/stay?place=noosa-heads",
          photo: photo("wildFlickrbrewbooksBanksia3"),
        },
        {
          name: "Hastings Street",
          line: "The beachfront strip, five minutes from Little Cove on foot and the closest base to the walk.",
          href: "/stay?place=hastings-street",
          photo: photo("beachAlexandriaBayand"),
        },
        {
          name: "Sunshine Beach",
          line: "The far end of the coastal walk, with a surf beach and a village behind it.",
          href: "/stay?place=sunshine-beach",
          photo: photo("beachQueenslandStateArchives7"),
        },
      ],
    },
    {
      kind: "note",
      accent: "Carry water, and check the alerts.",
      body: "There is no kiosk in the bays and no tap on the track. Fill a bottle before you leave the car park, and read the park's alerts on the morning you go, because a closed track is closed for a reason.",
    },
    {
      kind: "close",
      kicker: "Getting here and around",
      title: "The bays are on foot, and that is the whole point",
      body: "The tracks start at the Noosa Heads car park and at the end of Hastings Street. The park publishes the distances and the alerts, the council publishes the dog areas and the beach safety rules, and both are dated.",
      action: { label: "The park's coastal walk page", href: QPWS_COASTAL },
    },
  ],
  practical: [
    { label: "Beach safety", href: "/plan/safety" },
    { label: "Dogs", href: "/plan/pets" },
    { label: "Access", href: "/plan/accessibility" },
    { label: "Parking", href: "/plan/parking" },
  ],
  sources: [
    { label: "QPWS — Noosa National Park", href: QPWS_NOOSA },
    { label: "QPWS — the coastal walk", href: QPWS_COASTAL },
    { label: "Noosa Council — beaches and beach safety", href: COUNCIL_BEACHES },
    { label: "Noosa Council — dog friendly areas", href: COUNCIL_DOGS },
  ],
  checked: PLACES_CHECKED,
};

const tewantin: Place = {
  slug: "tewantin",
  name: "Tewantin",
  eyebrow: "Up the river",
  standfirst:
    "The marina, the main street, the ferry to the North Shore, and the town the timber came through.",
  heroPhoto: photo("tewantinMain"),
  photos: photos([
    "tewantinMain",
    "townMainstreetTewantin",
    "waterTewantinNoosaHarbour",
    "waterNoosaNorthShore",
    "waterNoosaNorthShore2",
    "waterNoosaNorthShore4",
    "waterNoosaNorthShore5",
    "waterNoosaNorthShore6",
    "waterNoosaNorthShore7",
    "tewahant",
    "waterQueenslandStateArchives2",
    "waterNoosaNorthShore3",
    "townStateLibQld2",
    "townStateLibQld3",
    "townStateLibQld4",
    "townStateLibQld6",
    "townStateLibQld7",
    "waterStateLibQld",
    "waterStateLibQld2",
    "waterStateLibQld3",
    "townNoosaFerryon",
    "waterNoosariver",
    "riverBoats",
    "townPrawnsBig4Noosa",
    "townBoardwalkinNoosa",
  ]),
  sections: [
    {
      kind: "intro",
      paragraphs: [
        "Tewantin sits up the river from Noosaville, where the Noosa River meets Lake Doonella and the marina at Noosa Harbour. It is the older town: the main street is a working street, the ferry to the North Shore leaves from the end of Moorindil Street, and the timber history is still in the photographs.",
        "People come for the marina, the ferry and the North Shore, which is the road to Teewah, Double Island Point and the long beach north of the river. It is also the easiest place in the shire to park.",
        "The honest part: it is not a beach town. The sand is across the river or a drive away, and the town itself is a main street rather than a destination.",
      ],
      figures: photos(["townMainstreetTewantin", "waterTewantinNoosaHarbour"]),
    },
    {
      kind: "strip",
      label: "Tewantin in pictures",
      photos: photos([
        "waterNoosaNorthShore",
        "waterNoosaNorthShore2",
        "waterNoosaNorthShore4",
        "waterNoosaNorthShore5",
        "waterNoosaNorthShore6",
        "waterNoosaNorthShore7",
        "tewahant",
        "waterQueenslandStateArchives2",
      ]),
    },
    {
      kind: "three-up",
      kicker: "What it is like",
      title: "Three things to know about Tewantin",
      items: [
        {
          heading: "The ferry is the town's front door",
          body: "Two car ferries cross from the end of Moorindil Street to the North Shore. The operator's own page says they leave about every ten minutes and run every day of the year, and it carries the fares.",
        },
        {
          heading: "The marina is the working end",
          body: "Noosa Harbour has the marina, the fish market and the boats. It is a working harbour rather than a promenade, and the walk along it is short.",
        },
        {
          heading: "The timber is the history",
          body: "The river carried timber from the hills to the wharves here. The State Library photographs show logs stacked for rafting in 1889 and the ship Noosa at a wharf.",
        },
      ],
    },
    {
      kind: "band",
      kicker: "The crossing",
      title: "We do not print the fare, because the board does it better",
      body: "The ferry fare and the timetable are published by the operator and by the council, and both change. The board at the ramp shows the current fare, and the operator's page carries the timetable. We link both rather than repeat them.",
      photo: photo("waterNoosaNorthShore3"),
      action: { label: "The ferry operator's page", href: FERRY_OPERATOR },
    },
    {
      kind: "guides",
      kicker: "Read next",
      title: "Nine things worth reading before you arrive",
      items: [
        { href: "/guides/noosa-river", label: "The river", line: "From the bar to the lake.", photo: photo("waterNoosariver") },
        { href: "/see-do/water", label: "On the water", line: "The ferry, the marina and the hire.", photo: photo("townNoosaFerryon") },
        { href: "/see-do/fishing", label: "Fishing", line: "The river, the bar and the rules.", photo: photo("waterStateLibQld") },
        { href: "/plan/getting-around", label: "Getting around", line: "The crossing, and what it costs.", photo: photo("riverBoats") },
        { href: "/see-do/beaches", label: "The beaches", line: "The sand across the river.", photo: photo("townPrawnsBig4Noosa") },
        { href: "/guides/hinterland", label: "The hinterland", line: "The hills behind the town.", photo: photo("townStateLibQld3") },
        { href: "/see-do/rainy-day", label: "When it rains", line: "The river in a downpour.", photo: photo("waterStateLibQld2") },
        { href: "/see-do/with-kids", label: "With kids", line: "The ferry ride, and the marina.", photo: photo("townBoardwalkinNoosa") },
        { href: "/guides/first-week", label: "A first week", line: "Seven days, and what to book early.", photo: photo("townStateLibQld4") },
      ],
    },
    {
      kind: "stay",
      kicker: "Where to stay",
      title: "Four bases around Tewantin and the North Shore",
      items: [
        {
          name: "Tewantin town",
          line: "Motels and apartments around the main street. Easy parking, a short walk to the ferry, and a drive to the beach.",
          href: "/stay?place=tewantin",
          photo: photo("townStateLibQld2"),
        },
        {
          name: "Noosa Harbour",
          line: "The marina precinct, with the boats at the door and the fish market on the waterfront.",
          href: "/stay?place=tewantin",
          photo: photo("waterStateLibQld3"),
        },
        {
          name: "The North Shore",
          line: "Caravan and camping across the river, with the beach road north to Teewah and Double Island Point.",
          href: "/stay?place=tewantin",
          photo: photo("townStateLibQld6"),
        },
        {
          name: "Noosaville",
          line: "Ten minutes down the river, with the Terrace, the marina and most of the shire's apartments.",
          href: "/stay?place=noosaville",
          photo: photo("townStateLibQld7"),
        },
      ],
    },
    {
      kind: "note",
      accent: "The North Shore is a different shire.",
      body: "Cross the ferry and the road runs north through bush to Teewah and the long beach. Vehicle access on that sand needs a permit, and the park publishes the rules and the conditions. Do not take last year's advice out there.",
    },
    {
      kind: "close",
      kicker: "Getting here and around",
      title: "The ferry is the gate, and the gate is at the end of the street",
      body: "The Noosa North Shore ferry crosses from Moorindil Street, the operator publishes the timetable and the fares, and the council publishes the service. The North Shore road beyond it needs a permit for beach driving, and the park holds that rule.",
      action: { label: "The council's ferry page", href: COUNCIL_FERRY },
    },
  ],
  practical: [
    { label: "Getting around", href: "/plan/getting-around" },
    { label: "Parking", href: "/plan/parking" },
    { label: "Access", href: "/plan/accessibility" },
    { label: "Dogs", href: "/plan/pets" },
  ],
  sources: [
    { label: "Noosa Council — Noosa North Shore ferry", href: COUNCIL_FERRY },
    { label: "Noosa North Shore Ferries — the operator", href: FERRY_OPERATOR },
    { label: "Visit Noosa — destinations", href: VISIT_NOOSA },
    { label: "QPWS — Cooloola Recreation Area", href: COOLOOLA },
  ],
  checked: PLACES_CHECKED,
};

const noosaCountry: Place = {
  slug: "noosa-country",
  name: "Noosa Country",
  eyebrow: "The hinterland",
  standfirst:
    "Cooroy, Pomona and the hills behind the coast, with the lake and the Everglades at the far end of the river.",
  heroPhoto: photo("wildMountTinbeerwah"),
  photos: photos([
    "wildMountTinbeerwah",
    "wildCooroyClockRoundabout",
    "wildCooroyHotel",
    "tinbeerwah",
    "wildTewantinNationalPark",
    "cooroy",
    "cooroyTown",
    "wildCooroyESA",
    "wildCooroyPostOffice",
    "wildPomonaHotel",
    "wildQueenslandStateArchives6",
    "wildCooloolaRegionGreat4",
    "wildCooroyCWAHall",
    "wildCooroySchoolof",
    "wildCooroyMemorialHall",
    "wildCooroyWarMemorial",
    "wildCooroyPostOffice3",
    "wildMillStreetPomona",
    "wildQueenslandStateArchives",
    "wildCooloolaRegionGreat",
    "wildCooloolaRegionGreat2",
    "wildCooloolaRegionGreat3",
    "wildCooloolaRegionGreat5",
    "wildFreshwaterLakeCooloola",
    "wildRainforestinthe",
  ]),
  sections: [
    {
      kind: "intro",
      paragraphs: [
        "Noosa Country is the half of the shire most visitors never see. Cooroy is the town on the highway with the clock in the roundabout and the old bank building on the corner. Pomona is further north, with the hotel on the corner and Mount Tuchekoi behind it. Between them the hills start.",
        "The lake at the end of the river belongs here too. Lake Cootharaba is the big water beyond Tewantin, and the Noosa Everglades sit in the Cooloola Recreation Area at the far end of it.",
        "The honest part: this is a drive, not a walk. The towns are small, the distances between them are real, and the reward is quiet roads, old buildings and water that is not the ocean.",
      ],
      figures: photos(["wildCooroyClockRoundabout", "wildCooroyHotel"]),
    },
    {
      kind: "strip",
      label: "Noosa Country in pictures",
      photos: photos([
        "tinbeerwah",
        "wildTewantinNationalPark",
        "cooroy",
        "cooroyTown",
        "wildCooroyESA",
        "wildCooroyPostOffice",
        "wildPomonaHotel",
        "wildQueenslandStateArchives6",
      ]),
    },
    {
      kind: "three-up",
      kicker: "What it is like",
      title: "Three things to know about the country",
      items: [
        {
          heading: "The towns are small and real",
          body: "Cooroy and Pomona are working towns with a main street, a hotel and a post office. They are not resorts, and the shops close early.",
        },
        {
          heading: "The hills are the view",
          body: "Mount Tinbeerwah looks over the river mouth and the coast. The lookout is in Tewantin National Park, and the park publishes the track and the conditions.",
        },
        {
          heading: "The lake is the far water",
          body: "Lake Cootharaba and the Everglades are at the end of the river. Getting there is a boat trip or a long drive, and the park holds the rules for both.",
        },
      ],
    },
    {
      kind: "band",
      kicker: "The far water",
      title: "The Everglades are in the Cooloola Recreation Area, not in Noosa",
      body: "The Noosa Everglades sit inside the Cooloola Recreation Area of Great Sandy National Park. The park publishes the access rules, the camping and the conditions, and it is the authority on what is open. We do not repeat its rules here, because they change.",
      photo: photo("wildCooloolaRegionGreat4"),
      action: { label: "Cooloola Recreation Area", href: COOLOOLA },
    },
    {
      kind: "guides",
      kicker: "Read next",
      title: "Nine things worth reading before you arrive",
      items: [
        { href: "/guides/hinterland", label: "The hinterland", line: "The towns, the hills and the roads.", photo: photo("wildCooroyCWAHall") },
        { href: "/guides/noosa-river", label: "The river", line: "Upstream to the lake.", photo: photo("wildCooloolaRegionGreat") },
        { href: "/see-do/water", label: "On the water", line: "The lake and the Everglades.", photo: photo("wildCooloolaRegionGreat2") },
        { href: "/see-do/walks", label: "Walks", line: "The lookouts and the short tracks.", photo: photo("wildTewantinNationalPark") },
        { href: "/see-do/rainy-day", label: "When it rains", line: "The hills in a downpour.", photo: photo("wildMillStreetPomona") },
        { href: "/see-do/fishing", label: "Fishing", line: "The lake, and the rules.", photo: photo("wildCooloolaRegionGreat3") },
        { href: "/see-do/with-kids", label: "With kids", line: "Short walks and quiet towns.", photo: photo("wildCooroyWarMemorial") },
        { href: "/eat-drink/coffee-and-breakfast", label: "Coffee and breakfast", line: "The country towns in the morning.", photo: photo("wildCooroyPostOffice3") },
        { href: "/guides/first-week", label: "A first week", line: "Where the country fits in.", photo: photo("wildCooroyMemorialHall") },
      ],
    },
    {
      kind: "stay",
      kicker: "Where to stay",
      title: "Four bases in the country",
      items: [
        {
          name: "Cooroy",
          line: "The town on the highway, with a main street, a hotel and a short drive to the coast.",
          href: "/stay?place=noosa-country",
          photo: photo("wildCooroySchoolof"),
        },
        {
          name: "Pomona",
          line: "The town further north, with the hotel on the corner and the hills behind.",
          href: "/stay?place=noosa-country",
          photo: photo("wildQueenslandStateArchives"),
        },
        {
          name: "The lake and the Everglades",
          line: "Camping and cabins around Lake Cootharaba, with the park's rules and permits.",
          href: "/stay?place=noosa-country",
          photo: photo("wildCooloolaRegionGreat5"),
        },
        {
          name: "The coast instead",
          line: "Noosa Heads is half an hour away, with the bay, the park and the restaurants.",
          href: "/stay?place=noosa-heads",
          photo: photo("wildFreshwaterLakeCooloola"),
        },
      ],
    },
    {
      kind: "note",
      accent: "Fill the tank before you leave the highway.",
      body: "The country roads are quiet and the distances are longer than they look on a map. There is a main street in Cooroy and a hotel in Pomona, and not much in between.",
    },
    {
      kind: "close",
      kicker: "Getting here and around",
      title: "The country is a drive, and the drive is the point",
      body: "Cooroy and Pomona are on the highway north of the coast, and the lake is beyond Tewantin. The park publishes the access rules for the Cooloola Recreation Area and the conditions on the day.",
      action: { label: "Cooloola Recreation Area", href: COOLOOLA },
    },
  ],
  practical: [
    { label: "Getting here", href: "/plan/getting-here" },
    { label: "Getting around", href: "/plan/getting-around" },
    { label: "Parking", href: "/plan/parking" },
    { label: "Access", href: "/plan/accessibility" },
  ],
  sources: [
    { label: "QPWS — Cooloola Recreation Area", href: COOLOOLA },
    { label: "Visit Noosa — destinations", href: VISIT_NOOSA },
    { label: "Noosa Council — parking and transport", href: COUNCIL_PARKING },
  ],
  checked: PLACES_CHECKED,
};

const noosaSurrounds: Place = {
  slug: "noosa-surrounds",
  name: "Noosa Surrounds",
  eyebrow: "Beyond the shire",
  standfirst:
    "Teewah and Double Island Point, the Cooloola coast, K'Gari and the markets at Eumundi.",
  heroPhoto: photo("beachScolou"),
  photos: photos([
    "beachScolou",
    "beachCherryVenture",
    "wildCentralStationon",
    "wildBeachonFraser",
    "wildLakeonFraser",
    "wildDingoesofFraser",
    "beachCherryVentureTeewah",
    "beachQueenslandStateArchives4",
    "beachBlueBottleJellyfish",
    "beachTeewahBeachSunshine",
    "wildFreshwaterLakeCooloola",
    "beachJellyfishbiggerthan",
    "wildRainforestinthe",
    "wildCooloolaRegionGreat",
    "wildCooloolaRegionGreat2",
    "wildCooloolaRegionGreat3",
    "wildCooloolaRegionGreat5",
    "wildMountTinbeerwah",
    "tinbeerwah",
    "cooroyTown",
    "wildCooroyESA",
    "wildPomonaHotel",
    "wildQueenslandStateArchives6",
    "tewantinMain",
    "townMainstreetTewantin",
  ]),
  sections: [
    {
      kind: "intro",
      paragraphs: [
        "North of the river the coast changes character. Teewah Beach runs south from Double Island Point, the Coloured Sands are in the cliffs behind it, and the wreck of the Cherry Venture sits on the sand where it has been since 1973. Past Rainbow Beach the Cooloola coast continues to K'Gari.",
        "This is four-wheel-drive country. The beach is a road, the permits are real, and the park publishes both the rules and the conditions on the day.",
        "The honest part: none of this is a casual trip. It is a long drive on sand, and the wrong preparation turns a good day into a recovery.",
      ],
      figures: photos(["beachCherryVenture", "wildCentralStationon"]),
    },
    {
      kind: "strip",
      label: "The surrounds in pictures",
      photos: photos([
        "wildBeachonFraser",
        "wildLakeonFraser",
        "wildDingoesofFraser",
        "beachCherryVentureTeewah",
        "beachQueenslandStateArchives4",
        "beachBlueBottleJellyfish",
        "beachTeewahBeachSunshine",
        "wildFreshwaterLakeCooloola",
      ]),
    },
    {
      kind: "three-up",
      kicker: "What it is like",
      title: "Three things to know before you drive out",
      items: [
        {
          heading: "The beach needs a permit",
          body: "Vehicle access on Teewah and the Cooloola beaches requires a permit, and the park publishes the zones and the conditions. The driving summary on the park's own site is the authority.",
        },
        {
          heading: "The conditions change daily",
          body: "Sand, tides and creek crossings move. The park publishes a conditions report, and a road that was fine last week can be closed this week.",
        },
        {
          heading: "K'Gari is a day or a week, not an hour",
          body: "The island is a national park with its own rules, permits and campgrounds. Treat it as a trip in its own right and read the park's page before you plan it.",
        },
      ],
    },
    {
      kind: "band",
      kicker: "Before you go",
      title: "The stingers and the sand are both seasonal, and the park tells you which",
      body: "Bluebottles wash up on the northern beaches and the sand tracks close after rain. The park publishes the conditions report and the driving rules, and the council publishes beach safety. Read both on the morning you go.",
      photo: photo("beachJellyfishbiggerthan"),
      action: { label: "The park's driving summary", href: COOLOOLA_DRIVING },
    },
    {
      kind: "guides",
      kicker: "Read next",
      title: "Nine things worth reading before you arrive",
      items: [
        { href: "/guides/noosa-river", label: "The river", line: "Where the river meets the sea.", photo: photo("wildCooloolaRegionGreat") },
        { href: "/see-do/water", label: "On the water", line: "The lake, the Everglades and the bar.", photo: photo("wildCooloolaRegionGreat2") },
        { href: "/see-do/fishing", label: "Fishing", line: "The beach, the bar and the rules.", photo: photo("wildCooloolaRegionGreat3") },
        { href: "/see-do/beaches", label: "The beaches", line: "From Main Beach to the northern sand.", photo: photo("wildRainforestinthe") },
        { href: "/guides/hinterland", label: "The hinterland", line: "The towns behind the coast.", photo: photo("cooroyTown") },
        { href: "/plan/getting-here", label: "Getting here", line: "The road north, and the ferry.", photo: photo("wildCooroyESA") },
        { href: "/see-do/with-kids", label: "With kids", line: "Why this is not a short trip.", photo: photo("wildCooloolaRegionGreat5") },
        { href: "/see-do/rainy-day", label: "When it rains", line: "When the tracks close.", photo: photo("wildPomonaHotel") },
        { href: "/guides/first-week", label: "A first week", line: "Where the north fits in.", photo: photo("wildQueenslandStateArchives6") },
      ],
    },
    {
      kind: "stay",
      kicker: "Where to stay",
      title: "Four bases for the northern coast",
      items: [
        {
          name: "Teewah and the beach camping",
          line: "Camping zones along the beach, reached by four-wheel drive and managed by the park.",
          href: "/stay?place=noosa-surrounds",
          photo: photo("tinbeerwah"),
        },
        {
          name: "Rainbow Beach",
          line: "The town at the end of the beach road, with the Cooloola coast at the door.",
          href: "/stay?place=noosa-surrounds",
          photo: photo("wildMountTinbeerwah"),
        },
        {
          name: "K'Gari",
          line: "Campgrounds and resorts on the island, with the park's permits and rules.",
          href: "/stay?place=noosa-surrounds",
          photo: photo("tewantinMain"),
        },
        {
          name: "Tewantin, on the way",
          line: "The last easy base before the ferry and the North Shore road.",
          href: "/stay?place=tewantin",
          photo: photo("townMainstreetTewantin"),
        },
      ],
    },
    {
      kind: "note",
      accent: "Check the conditions report, not the blog.",
      body: "The Cooloola coast changes with the tide, the rain and the season. The park publishes a conditions report and a driving summary, and they are the only current sources. Anything else is out of date the moment it is written.",
    },
    {
      kind: "close",
      kicker: "Getting here and around",
      title: "The northern coast is a permit, a tide and a long drive",
      body: "The park publishes the driving rules, the permits and the conditions for Cooloola and K'Gari. The council publishes beach safety, and the ferry operator publishes the crossing. Each of those pages is dated.",
      action: { label: "Cooloola Recreation Area", href: COOLOOLA },
    },
  ],
  practical: [
    { label: "Getting here", href: "/plan/getting-here" },
    { label: "Beach safety", href: "/plan/safety" },
    { label: "Getting around", href: "/plan/getting-around" },
    { label: "Dogs", href: "/plan/pets" },
  ],
  sources: [
    { label: "QPWS — Cooloola Recreation Area", href: COOLOOLA },
    { label: "QPWS — Cooloola driving summary", href: COOLOOLA_DRIVING },
    { label: "QPWS — K'Gari", href: KGARI },
    { label: "Noosa Council — beaches and beach safety", href: COUNCIL_BEACHES },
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
