import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";

import {
  Byline,
  Figure,
  IndexList,
  LocalNote,
  PageShell,
  Photo,
  PhotoCredit,
  PhotoStrip,
  SectionTitle,
  SourceList,
} from "@/components/site";
import { NO_AGREEMENT_DISCLOSURE } from "@/data/commercial";
import { ALL_PHOTOS, type LibraryPhoto } from "@/data/photo-index";
import { SITE } from "@/data/site";

/**
 * /see-do/[slug] — one activity, on the place template's shape.
 *
 * The order is fixed and the same on every page: what it is like, the
 * photographs, the one thing to know, three things that decide the day, where
 * to eat, where to stay, and how to get there. Nine patterns, each used once.
 *
 * The slug set is the one the navigation, the front page and the ten place
 * pages already link to, so every one of those links resolves.
 */

/** The date a person last read these pages against their sources. */
const CHECKED = "7 December 2026";

type Link_ = { label: string; href: string };

type Activity = {
  slug: string;
  /** The label the navigation uses. */
  navLabel: string;
  eyebrow: string;
  /** The page's only h1. */
  title: string;
  standfirst: string;
  heroKey: string;
  heroFocal?: [number, number];
  /** What it is like, in paragraphs. */
  intro: string[];
  strip: { label: string; keys: string[] };
  lead: { kicker: string; title: string; body: string[]; key: string };
  know: { kicker: string; title: string; items: { heading: string; body: string }[] };
  eat: { kicker: string; title: string; links: Link_[] };
  /** Only where the section holds operators of this kind. */
  operators?: { heading: string; links: Link_[] };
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
    throw new Error(`see-do: ${key} is not in the photograph library`);
  }
  return record;
}

/* ────────────────────────────────────────────────────────────────
 * Sources, named once
 * ──────────────────────────────────────────────────────────────── */

const VISIT_NOOSA = "https://www.visitnoosa.com.au/destinations";
const COUNCIL_BEACHES =
  "https://www.noosa.qld.gov.au/Community/About-Noosa/Noosa-Beaches-Beach-Safety";
const COUNCIL_PARKING =
  "https://www.noosa.qld.gov.au/Services-and-Facilities/Parking-and-Transport";
const COUNCIL_DOGS =
  "https://www.noosa.qld.gov.au/Community/About-Noosa/Animals-and-Pets/Dog-Friendly-Areas";
const COUNCIL_FERRY =
  "https://www.noosa.qld.gov.au/Community/About-Noosa/Noosa-North-Shore-Ferry";
const QPWS_NOOSA = "https://parks.qld.gov.au/parks/noosa";
const QPWS_COASTAL = "https://parks.qld.gov.au/parks/noosa/journeys/coastal-walk";
const QPWS_ALERTS = "https://parks.qld.gov.au/park-alerts";
const QPWS_COOLOOLA = "https://parks.qld.gov.au/parks/cooloola";
const QPWS_MARINE = "https://parks.qld.gov.au/parks/great-sandy-marine-park";
const NOOSA_SLSC = "https://www.noosasurfclub.au/";
const SUNSHINE_SLSC = "https://surfclub.sunshinebeachslsc.com.au/";
const FERRY_OPERATOR = "https://noosa-northshoreferries.com.au/";
const BOM_COASTAL = "https://www.bom.gov.au/qld/forecasts/coastal.shtml";
const MSQ_BAR = "https://www.msq.qld.gov.au/Safety/Bar-crossings";
const DAF_RECREATIONAL =
  "https://www.daf.qld.gov.au/business-priorities/fisheries/recreational-fishing";
const GALLERY = "https://www.noosaregionalgallery.com.au/";

const EAT_HUB = { label: "Every place to eat we cover", href: "/eat-drink" };
const EAT_HASTINGS = { label: "Eating on Hastings Street", href: "/eat-drink/hastings-street" };
const EAT_JUNCTION = { label: "Eating in Noosa Junction", href: "/eat-drink/noosa-junction" };
const EAT_NOOSAVILLE = { label: "Eating in Noosaville", href: "/eat-drink/noosaville" };
const EAT_COFFEE = { label: "Coffee and breakfast", href: "/eat-drink/coffee-and-breakfast" };

const PRACTICAL_PARKING = { label: "Parking", href: "/plan/parking" };
const PRACTICAL_SAFETY = { label: "Beach safety", href: "/plan/safety" };
const PRACTICAL_DOGS = { label: "Dogs", href: "/plan/pets" };
const PRACTICAL_ACCESS = { label: "Access", href: "/plan/accessibility" };
const PRACTICAL_AROUND = { label: "Getting around", href: "/plan/getting-around" };
const PRACTICAL_SEASONS = { label: "When to come", href: "/plan/seasons" };

/* ────────────────────────────────────────────────────────────────
 * The eight activities
 * ──────────────────────────────────────────────────────────────── */

const beaches: Activity = {
  slug: "beaches",
  navLabel: "The beaches",
  eyebrow: "The sand",
  title: "The beaches of the shire, bay by bay",
  standfirst:
    "Main Beach has the flags, Little Cove has the pandanus, and the bays past the point have nobody at all.",
  heroKey: "beachNoosaMainBeach",
  intro: [
    "The shire's beaches are two coastlines. Inside the headland, Main Beach runs north along the bay, sheltered from the open ocean and watched by the surf club. Outside it the coast turns south, and the swell arrives straight from the Pacific, which is why Sunshine Beach and Peregian are surf beaches and Main Beach is a swimming beach.",
    "Between the two, the national park holds a chain of bays you can only reach on foot. Little Cove is the first, a few minutes from the end of Hastings Street. Granite Bay sits under the headland. Past Hell's Gates the track reaches the Devil's Kitchen, Monumental Cove and Alexandria Bay, the biggest of them and the furthest from a road.",
    "The honest part: only Main Beach, Sunshine Beach and Peregian have a lifesaving service, and only inside the flags. Everything else is unwatched, and the sign at Little Cove says so.",
    "The shire's beaches change with the season as much as with the tide. In summer the sand is crowded from the Hastings Street end of Main Beach to the surf club, and the bays fill with walkers. The patrolled sections are the busiest water in the shire. In the cooler months the same beaches are quiet, the water is clear and a bay can be yours for an hour.",
  ],
  strip: {
    label: "The sand, from the bay to the wild coast",
    keys: [
      "beachNoosaHeadsMain",
      "beachLittleCoveNoosa4",
      "beachNoosaHeadsMain4",
      "beachGraniteBayBeach",
      "beachNoosaHeadsbeach6",
      "beachAlexandriaBay",
      "beachNoosaHeadsbeach3",
      "beachPeregianBeach2",
      "beachSunsetinNoosa",
      "beachCherryVenture",
    ],
  },
  lead: {
    kicker: "Before you swim",
    title: "The sign at the top of the sand is the authority",
    body: [
      "The flags mark the patrolled section, and the sign beside them lists the warnings for the day: the current, the stingers, the closed water. If the flags are not up, nobody is watching. Main Beach has the surf club behind it, Sunshine Beach has its own club on the rise, and Peregian is patrolled in a marked section.",
      "Little Cove, Granite Bay and the bays past Hell's Gates have no lifesaving service at all. The water is clear and the sand is often empty, which is exactly why people swim there. The council publishes which beaches are patrolled and when.",
      "The council publishes the patrol hours, the closed-water rules and the dog areas, and each of those pages is dated. If the sign at the top of the beach and this page ever disagree, the sign is right.",
    ],
    key: "beachNoosaHeadsSLSC2",
  },
  know: {
    kicker: "What changes the day",
    title: "Three things that decide which beach you get",
    items: [
      {
        heading: "The tide",
        body: "The sand at the river end of Main Beach comes and goes with the tide and the dredging, and the Spit changes shape. A beach that was wide last summer can be narrow this one. The tide table is on the conditions page.",
      },
      {
        heading: "The wind",
        body: "A northerly blows the bay flat and a southerly puts a chop on it, and the surf beaches take the wind straight on. The bureau's coastal forecast and the conditions page carry the current wind.",
      },
      {
        heading: "The crowd",
        body: "Main Beach fills from the Hastings Street end on a summer morning. Walk past the surf club and the sand thins out. The bays past the point are empty because they take an hour on foot.",
      },
    ],
  },
  eat: {
    kicker: "Where to eat",
    title: "The eating that is within a walk of the sand",
    links: [EAT_HASTINGS, EAT_COFFEE, EAT_JUNCTION, EAT_HUB],
  },
  stay: {
    kicker: "Where to stay",
    title: "Four bases, and the beach each one puts you on",
    items: [
      {
        name: "The beachfront",
        line: "Hotels and apartments on the sand side of Hastings Street, with Main Beach across the road.",
        href: "/stay?place=hastings-street",
        key: "townBeachfronthotelHastings2",
      },
      {
        name: "Little Cove",
        line: "Houses and apartments around the first bay inside the park, a few minutes from the end of the street.",
        href: "/stay?place=noosa-heads",
        key: "beachLittleCoveNoosa3",
      },
      {
        name: "Sunshine Beach",
        line: "A residential village behind an exposed surf beach, with the coastal walk at one end.",
        href: "/stay?place=sunshine-beach",
        key: "beachNoosaQueenslandSunshine",
      },
      {
        name: "Peregian Beach",
        line: "A village square, a patrolled beach and a market twice a month, ten minutes south.",
        href: "/stay?place=peregian-beach",
        key: "beachPeregianBeach3",
      },
    ],
  },
  note: {
    accent: "Swim where the flags are.",
    body: "The bays are the reward for the walk and the risk of it. If you want the flags, Main Beach is a two-minute walk from the end of Hastings Street and the surf club is behind you.",
  },
  close: {
    kicker: "Getting there",
    title: "The patrolled sand is on the bus route, and the bays are on foot",
    body: "Main Beach is a walk from Hastings Street and a bus ride from the Junction. The bays past the point start at the car park at the top of the hill. The council publishes parking, beach safety, dogs and access, and each of those pages is dated.",
    action: { label: "Beach safety and patrol hours", href: COUNCIL_BEACHES },
  },
  practical: [PRACTICAL_PARKING, PRACTICAL_SAFETY, PRACTICAL_DOGS, PRACTICAL_ACCESS],
  sources: [
    { label: "Visit Noosa — destinations", href: VISIT_NOOSA },
    { label: "Noosa Council — beaches and beach safety", href: COUNCIL_BEACHES },
    { label: "QPWS — Noosa National Park", href: QPWS_NOOSA },
    { label: "Noosa Heads Surf Life Saving Club", href: NOOSA_SLSC },
    { label: "Sunshine Beach Surf Life Saving Club", href: SUNSHINE_SLSC },
  ],
};

const nationalPark: Activity = {
  slug: "national-park",
  navLabel: "Noosa National Park",
  eyebrow: "The park",
  title: "Noosa National Park and the coast it protects",
  standfirst:
    "A park you walk into from the end of a shopping street, with a chain of small bays below it and tracks that close without warning.",
  heroKey: "wildNoosacoast",
  intro: [
    "The park starts where Hastings Street ends. There is no gate and no ticket. The first track leaves the car park at the top of the hill, and within a few minutes the shops are behind you and the bush is on both sides.",
    "It is not a large park, at about four thousand hectares. It holds two coastlines, a chain of bays, a rainforest gully behind the headland and the open heath of the wild coast. Queensland Parks and Wildlife Service manages it, publishes the track distances and posts the alerts.",
    "The honest part: the tracks are not lit, there is no water on the coastal walk, and a closure can follow heavy rain or a rock fall. The park's alerts page is the first thing to read on the morning you go.",
    "The park is also the quietest place in the shire at the right hour. The first tracks fill with walkers by nine in summer, and by the middle of the morning the headland is busy. Go at seven, or go late in the afternoon, and you can walk to Hell's Gates without passing anyone. The other quiet is the weather: the park is the first place in the shire to close and the last to dry out.",
  ],
  strip: {
    label: "The park, from the headland to the wild coast",
    keys: [
      "beachNoosaHeadlandbeach",
      "parkWalk",
      "wildFlickrbrewbooksBanksia3",
      "beachWalkinNoosa",
      "wildFlickrbrewbooksBanksia4",
      "hellsGate",
      "beachPebbledbeachon",
      "beachAlexandriaBayand",
      "wildFlickrbrewbooksBanksia",
      "beachQueenslandStateArchives7",
    ],
  },
  lead: {
    kicker: "What to carry",
    title: "There is no tap on the coastal walk and no kiosk in the bays",
    body: [
      "The park is free to enter and there is nothing to buy once you are on the track. Fill a bottle at the car park, take a hat, and take something for the wind, because the headland is exposed and the weather turns quickly.",
      "The alerts page is the other thing to carry. A closed track is closed for a reason, and the closure is posted on the park's own page rather than on a sign you will not see until you are halfway in.",
      "The park publishes the grade of each track, and the grades are not all the same. The coastal walk is not a flat path, the inland tracks are not all easy, and the lookouts involve a climb. Read the grade before you choose, and match it to the legs you have. A track that is easy in July is the same track in January, and the heat is the difference.",
    ],
    key: "parkSunset",
  },
  know: {
    kicker: "What it is like",
    title: "Three things to know before you walk in",
    items: [
      {
        heading: "It is free, and it is not a theme park",
        body: "There is no entry fee, no kiosk and no tour desk. The park is a set of tracks and bays, and what you get depends on how far you walk.",
      },
      {
        heading: "The coast is the hard part",
        body: "The coastal walk is exposed, with steps, rocks and a climb out of each bay. The inland tracks are shaded and easier. The park publishes the grade of each one.",
      },
      {
        heading: "The alerts are real",
        body: "A closure after rain or a rock fall is posted on the park's alerts page. Check it on the morning you go, not the week before.",
      },
    ],
  },
  eat: {
    kicker: "Where to eat",
    title: "The eating that is a walk from the park gate",
    links: [EAT_HASTINGS, EAT_COFFEE, EAT_JUNCTION, EAT_HUB],
  },
  stay: {
    kicker: "Where to stay",
    title: "Four bases, and how far each one is from the first track",
    items: [
      {
        name: "Noosa Hill and the park edge",
        line: "Resorts and villas above the strip, with the first track at the end of the road.",
        href: "/stay?place=noosa-heads",
        key: "townHotelHastingsStreet",
      },
      {
        name: "The streets behind the strip",
        line: "Holiday houses and apartments a few minutes up the hill, a walk from the park gate.",
        href: "/stay?place=noosa-heads",
        key: "townHolidayresorton",
      },
      {
        name: "Little Cove",
        line: "Houses and apartments around the first bay inside the park, with no lifesaving service.",
        href: "/stay?place=noosa-heads",
        key: "beachLittleCoveNoosa5",
      },
      {
        name: "Sunshine Beach",
        line: "The far end of the coastal walk, with the surf club on the rise above the sand.",
        href: "/stay?place=sunshine-beach",
        key: "sunshineClub",
      },
    ],
  },
  note: {
    accent: "Read the alerts on the morning you go.",
    body: "A closure is posted on the park's own page, not on a sign you will not see until you are halfway in. It takes thirty seconds and it is the difference between a walk and a wasted drive.",
  },
  close: {
    kicker: "Getting there",
    title: "The park starts at the end of the street, and the car park is the constraint",
    body: "The tracks leave the car park at the top of the hill, a short walk from Hastings Street, and the bus stops at the Junction. The park publishes the distances and the alerts, and the council publishes the parking. The car park fills early in summer, and the walk back up from the beach is longer than it looks, so leave the car where you can leave it.",
    action: { label: "The park's alerts", href: QPWS_ALERTS },
  },
  practical: [PRACTICAL_PARKING, PRACTICAL_AROUND, PRACTICAL_SAFETY, PRACTICAL_ACCESS],
  sources: [
    { label: "QPWS — Noosa National Park", href: QPWS_NOOSA },
    { label: "QPWS — park alerts", href: QPWS_ALERTS },
    { label: "QPWS — the coastal walk", href: QPWS_COASTAL },
    { label: "Noosa Council — parking and transport", href: COUNCIL_PARKING },
  ],
};

const walks: Activity = {
  slug: "walks",
  navLabel: "Walks",
  eyebrow: "On foot",
  title: "The walks of the shire, and how far each one goes",
  standfirst:
    "Four walks cover most of what there is to see on foot, and the park publishes the distance of each.",
  heroKey: "laguna",
  intro: [
    "Almost everything worth seeing here is reachable on foot, and the distances are short. The boardwalk behind Main Beach is flat and shaded. The headland tracks climb through rainforest to the lookouts. The coastal walk leaves the car park at the top of the hill and reaches the bays one at a time.",
    "The park publishes the distance and the grade of each track, and the numbers change with the condition of the path, so we do not repeat them here. What we can say is which walk suits which day, and what each one asks of you.",
    "The honest part: there is no tap on the coastal walk, the last stretch into Sunshine Beach is the hardest, and a track can close after rain. Read the alerts, carry water, and turn back if the light is going.",
    "The walks here are short, but they are not all easy. The boardwalk is flat and shaded and can be done in sandals. The headland tracks climb through rainforest, and the coastal walk drops into every bay. The lookouts above the headland are a short steep climb, and the track up Mount Tinbeerwah is steeper than it looks from the road. Choose by the legs you have, not by the distance on the map.",
  ],
  strip: {
    label: "The tracks, the boardwalk and the lookouts",
    keys: [
      "walkway",
      "wildCoast",
      "parkWalk",
      "coastCliffs",
      "beachWalkinNoosa",
      "beachNoosaheadraffi",
      "beachCaterpillartrain",
      "beachQueenslandStateArchives10",
      "wildRainforestinthe",
      "wildTewantinNationalPark",
    ],
  },
  lead: {
    kicker: "The one everybody does",
    title: "The coastal walk ends at Sunshine Beach, not at a lookout",
    body: [
      "The track leaves the car park at the top of the hill and follows the coast south, dropping to each bay and climbing back out. The park publishes the distance and the time it takes, and the figure is worth reading before you set out, because the walk is longer than the bays make it look.",
      "The last stretch into Sunshine Beach is the one that catches people. Do the walk in the morning, finish at the surf club, and take the bus back along the coast road rather than walking it.",
      "The other thing worth knowing is the tide. A bay that is a wide beach at low water is a strip of sand at high water, and the climb out of it is the same either way. The tide table is on the conditions page, and it is worth a look before you set out.",
    ],
    key: "beachWindsweptheadlandat",
  },
  know: {
    kicker: "What it is like",
    title: "Three things that decide how far you get",
    items: [
      {
        heading: "There is no water on the track",
        body: "No tap, no kiosk and no shop between the car park and Sunshine Beach. Fill a bottle before you leave, and take more than you think you need.",
      },
      {
        heading: "The bays are the reward",
        body: "Each bay is a reason to stop. Little Cove, Granite Bay, Hell's Gates, the Devil's Kitchen and Alexandria Bay all sit below the track, and each one costs a climb back out.",
      },
      {
        heading: "The bus is the way back",
        body: "The coastal walk ends at Sunshine Beach, and the buses run along the coast road back to Noosa Heads. The council publishes the routes and the timetable.",
      },
    ],
  },
  eat: {
    kicker: "Where to eat",
    title: "The eating at each end of the walks",
    links: [EAT_HASTINGS, EAT_COFFEE, EAT_JUNCTION, EAT_NOOSAVILLE],
  },
  stay: {
    kicker: "Where to stay",
    title: "Four bases, and the track each one puts you on",
    items: [
      {
        name: "The headland",
        line: "The car park at the top of the hill is where the coastal walk starts, and it is a short walk from here.",
        href: "/stay?place=noosa-heads",
        key: "headlandView",
      },
      {
        name: "Hastings Street",
        line: "The boardwalk starts opposite the surf club, and the whole beach walk is on the doorstep.",
        href: "/stay?place=hastings-street",
        key: "townNoosaHeadsMain2",
      },
      {
        name: "Sunshine Beach",
        line: "The end of the coastal walk, and the bus back to Noosa Heads.",
        href: "/stay?place=sunshine-beach",
        key: "sunshine",
      },
      {
        name: "Noosaville",
        line: "The flat walk along the Terrace and the river, with the ferry a short drive away.",
        href: "/stay?place=noosaville",
        key: "townGympieTerraceNoosaville",
      },
    ],
  },
  note: {
    accent: "Turn back if the light is going.",
    body: "The coastal walk is longer than the bays make it look, and the last kilometre is the hardest. Start early, carry water, and do not let the empty sand at Alexandria Bay talk you into the far end at four in the afternoon.",
  },
  close: {
    kicker: "Getting there",
    title: "Every walk here starts from a car park or a bus stop",
    body: "The coastal walk leaves the Noosa Heads car park and ends at Sunshine Beach, where the bus runs back along the coast road. The council publishes the routes, the fares and the parking, and the park publishes the track conditions. The lookouts above the headland are a short climb from the same car park, and they are the easiest walk in the park to do with children.",
    action: { label: "The park's coastal walk page", href: QPWS_COASTAL },
  },
  practical: [PRACTICAL_AROUND, PRACTICAL_PARKING, PRACTICAL_ACCESS, PRACTICAL_SEASONS],
  sources: [
    { label: "QPWS — the coastal walk", href: QPWS_COASTAL },
    { label: "QPWS — Noosa National Park", href: QPWS_NOOSA },
    { label: "QPWS — park alerts", href: QPWS_ALERTS },
    { label: "Noosa Council — parking and transport", href: COUNCIL_PARKING },
  ],
};

const water: Activity = {
  slug: "water",
  navLabel: "On the water",
  eyebrow: "The river and the bay",
  title: "Getting on the water, with or without a boat",
  standfirst:
    "The river is the half of the shire nobody plans for, and it is the half that is easiest to get wrong.",
  heroKey: "waterNoosariver",
  intro: [
    "The Noosa River runs from the bar at the river mouth past Noosaville and Tewantin to Lake Cootharaba, and it is the quiet half of the shire. You can paddle it, hire a boat on it, cross it on the ferry or sit on the bank at Gympie Terrace and watch the light go.",
    "The foreshore at Noosaville is where the hire operators are and where the kayaks go out. The ferry crosses from Tewantin to the North Shore and takes cars as well as feet. Further up, the lake and the Everglades are a boat trip or a long drive, and the park holds the rules for both.",
    "The honest part: the bar at the river mouth is the one place on this page that can hurt you. It is a working bar with a tide, a swell and a current, and Maritime Safety Queensland publishes the guidance for crossing it.",
    "The river is also the shire's working water. The marina at Tewantin is a working harbour, the fish market sits at its entrance, and the boats that go out through the bar are the ones the bar is dredged for. The calm water in front of the Terrace is the same river, ten minutes downstream from a channel that can be dangerous. That contrast is the whole character of the place.",
  ],
  strip: {
    label: "The river, the ferry and the far water",
    keys: [
      "waterNoosawaters",
      "waterSunsetsoverNoosa",
      "waterManwithstand",
      "townNoosaBoathouseNoosaville2",
      "riverBoats",
      "waterNoosaNorthShore4",
      "waterNoosavillefromNoosa",
      "wildCooloolaRegionGreat",
      "waterQueenslandStateArchives3",
      "wildCooloolaRegionGreat4",
    ],
  },
  lead: {
    kicker: "The crossing",
    title: "The ferry is the cheapest ride in the shire, and it takes cars",
    body: [
      "Two ferries cross from the end of Moorindil Street in Tewantin to the North Shore. They take cars as well as foot passengers, and they run every day. The operator's own page carries the timetable and the fare, and we print neither, because the board at the ramp is the current version.",
      "The crossing is the reason to go. The North Shore road runs north through the bush to Teewah and the long beach, and the sand beyond it needs a permit for a vehicle. The park publishes that rule.",
      "The hire operators publish their own prices, hours and terms, and the ferry operator publishes the timetable and the fare. Neither is printed here, because both change and the board at the ramp is the current version. If you are hiring a boat, ask what the operator will not let you do on the day, and take the answer seriously.",
    ],
    key: "waterNoosaNorthShore2",
  },
  know: {
    kicker: "What it is like",
    title: "Three things to know before you get wet",
    items: [
      {
        heading: "The bar is the rule that matters",
        body: "The river mouth is a working bar with a tide, a swell and a current. Maritime Safety Queensland publishes the guidance for crossing it, and a small boat is the one that gets caught.",
      },
      {
        heading: "The foreshore is the launch point",
        body: "The hire operators and the jetties are on Gympie Terrace, and the calm water in front of it is where the kayaks and the paddle boards go out.",
      },
      {
        heading: "The far water is a different day",
        body: "Lake Cootharaba and the Everglades sit inside the Cooloola Recreation Area. Getting there is a boat trip or a long drive, and the park publishes the access rules.",
      },
    ],
  },
  eat: {
    kicker: "Where to eat",
    title: "The eating on the river",
    links: [EAT_NOOSAVILLE, EAT_HASTINGS, EAT_COFFEE, EAT_HUB],
  },
  operators: {
    heading: "Operators we hold",
    links: [
      { label: "Noosa Watersports — hire", href: "https://www.noosawatersports.com/" },
      { label: "Noosa North Shore Ferries", href: FERRY_OPERATOR },
      { label: "Noosa Bluewater Charters", href: "https://noosabluefishing.com.au/" },
    ],
  },
  stay: {
    kicker: "Where to stay",
    title: "Four bases, and the water you wake up on",
    items: [
      {
        name: "Noosaville",
        line: "The hire operators and the jetties are on the Terrace, and the river is the street.",
        href: "/stay?place=noosaville",
        key: "townNoosaBoathouseNoosaville",
      },
      {
        name: "Tewantin",
        line: "The ferry leaves from the end of the street, and the marina is the working end of town.",
        href: "/stay?place=tewantin",
        key: "waterTewantinNoosaHarbour",
      },
      {
        name: "Hastings Street",
        line: "The river mouth at one end of the beach, and the hire operators a short drive away.",
        href: "/stay?place=hastings-street",
        key: "townHastingsStreetNoosa3",
      },
      {
        name: "Noosa Heads",
        line: "The headland above the bar, with the beach and the river mouth both in reach.",
        href: "/stay?place=noosa-heads",
        key: "waterNoosaHeadsseen",
      },
    ],
  },
  note: {
    accent: "Ask the operator what they will not let you do.",
    body: "The hire operator knows the bar, the tide and the wind better than a page does. If they say the mouth is not on today, it is not on today.",
  },
  close: {
    kicker: "Getting there",
    title: "The river is a bus ride from the beach and a ferry ride from the North Shore",
    body: "The hire operators and the jetties are on Gympie Terrace at Noosaville, and the ferry crosses from Moorindil Street in Tewantin. The operator publishes the timetable and the fare, and the council publishes the service. The foreshore at Noosaville is a short drive or a bus ride from the beach, and the walk along the Terrace is flat and shaded.",
    action: { label: "The ferry operator's page", href: FERRY_OPERATOR },
  },
  practical: [PRACTICAL_AROUND, PRACTICAL_PARKING, PRACTICAL_SAFETY, PRACTICAL_ACCESS],
  sources: [
    { label: "Noosa North Shore Ferries", href: FERRY_OPERATOR },
    { label: "Noosa Council — the North Shore ferry", href: COUNCIL_FERRY },
    { label: "Maritime Safety Queensland — bar crossings", href: MSQ_BAR },
    { label: "QPWS — Cooloola Recreation Area", href: QPWS_COOLOOLA },
  ],
};

const surf: Activity = {
  slug: "surf",
  navLabel: "Surf",
  eyebrow: "The point and the beach break",
  title: "The surf, and the three places to paddle out",
  standfirst:
    "The point is a longboard wave, the beaches take the swell straight on, and the wind decides which one works.",
  heroKey: "surfers",
  intro: [
    "Noosa is a longboard coast. The point breaks on the inside of the headland, over sand, and the wave is long and slow enough to stand up on. Further round, the beach breaks at Sunshine Beach and Peregian take the swell straight on and are a different proposition entirely.",
    "The wind decides the day. The conditions page carries the current swell, wind and tide, and the surf schools on the beaches will tell you what is working and where. A lesson is the cheapest way to find out, and the operators we hold are listed below.",
    "The honest part: the point is crowded on a good day, the beach breaks are heavier than they look, and the river mouth is not a surf spot at all. Surf inside the flags, and read the sign at the top of the beach.",
    "The surf here is also a matter of season. The swell that reaches the point is the swell that wraps around the headland, and the beach breaks take whatever arrives. In the cooler months the water is cold enough to want a suit and the crowds are smaller. In summer the water is warm, the boards are everywhere and the point is the busiest water in the shire. The conditions page is the current version of all of it.",
  ],
  strip: {
    label: "The point, the beach breaks and the club",
    keys: [
      "longboards",
      "beachNoosaHeadlandbeach",
      "beachStateLibQld2",
      "beachGraniteBayat",
      "beachNoosaFestivalof",
      "beachNoosaHeadsbeach",
      "beachNoosaHeadsSurf",
      "beachNoosabeachraffi",
      "beachQueenslandStateArchives9",
      "beachNoosaHeadsSLSC4",
    ],
  },
  lead: {
    kicker: "The long view",
    title: "The beach has been a surf beach for nearly a century",
    body: [
      "The photograph is from the 1930s and the sand is the same sand. What changes is the dredging at the river mouth, the sand on the point and the crowd on the beach. A wave that was empty then is not empty now, and the conditions page is the current version of what the water is doing.",
      "A lesson is the shortest route from watching to standing, and the surf schools publish their own prices and times. The operator we hold is listed below.",
      "The surf schools work the Noosa beaches and publish their own prices, times and meeting points. A lesson is the cheapest way to learn what the day is doing. The other thing a lesson buys is local knowledge: where the sand is, which end of the beach is working, and what the wind is about to do.",
    ],
    key: "beachQueenslandStateArchives8",
  },
  know: {
    kicker: "What it is like",
    title: "Three things to know before you paddle out",
    items: [
      {
        heading: "The point is a longboard wave",
        body: "It breaks over sand on the inside of the headland, and the wave is long and slow. It is also the busiest water in the shire on a good day.",
      },
      {
        heading: "The beach breaks are heavier",
        body: "Sunshine Beach and Peregian take the swell straight on, with a rip and a sand bank that moves. They are not the place for a first session.",
      },
      {
        heading: "The river mouth is not a surf spot",
        body: "The bar at the end of Main Beach is a tidal channel with a current. Paddle it, do not surf it.",
      },
    ],
  },
  eat: {
    kicker: "Where to eat",
    title: "The eating after a session",
    links: [EAT_HASTINGS, EAT_COFFEE, EAT_JUNCTION, EAT_HUB],
  },
  operators: {
    heading: "Operators we hold",
    links: [
      { label: "Noosa Surfing Academy — lessons", href: "https://www.noosasurfingacademy.com/" },
    ],
  },
  stay: {
    kicker: "Where to stay",
    title: "Four bases, and the wave each one puts you near",
    items: [
      {
        name: "Hastings Street",
        line: "The point is at the end of the street, and the boardwalk runs behind the sand.",
        href: "/stay?place=hastings-street",
        key: "townHastingsStreetNoosa6",
      },
      {
        name: "Sunshine Beach",
        line: "The beach break at the end of the coastal walk, with the surf club above it.",
        href: "/stay?place=sunshine-beach",
        key: "beachNoosaQueenslandSunshine",
      },
      {
        name: "Peregian Beach",
        line: "A quieter village and a beach break that is usually less crowded.",
        href: "/stay?place=peregian-beach",
        key: "beachShopsinPeregian",
      },
      {
        name: "Noosa Junction",
        line: "Ten minutes up the hill, with the bus to the beach and a lower price.",
        href: "/stay?place=noosa-junction",
        key: "townNoosaBusStation",
      },
    ],
  },
  note: {
    accent: "The conditions page is the current version.",
    body: "Swell, wind and tide update through the day, and the flags and the sign at the top of the beach are the authority on the sand. Read both before you paddle out.",
  },
  close: {
    kicker: "Getting there",
    title: "The point is at the end of the street, and the beach breaks are a bus ride south",
    body: "Hastings Street ends at the national park and the point, and the buses run along the coast road to Sunshine Beach and Peregian. The conditions page carries the swell and the wind, and the flags are the authority on the sand. The point is a few minutes from the end of the street, and the beach breaks are a bus ride south. The surf club at Sunshine Beach is the place to watch the flags from, and its own page says what is on.",
    action: { label: "Surf and weather", href: "/surf-and-weather" },
  },
  practical: [PRACTICAL_SAFETY, PRACTICAL_AROUND, PRACTICAL_PARKING, PRACTICAL_SEASONS],
  sources: [
    { label: "Bureau of Meteorology — coastal waters", href: BOM_COASTAL },
    { label: "Noosa Council — beaches and beach safety", href: COUNCIL_BEACHES },
    { label: "Noosa Heads Surf Life Saving Club", href: NOOSA_SLSC },
  ],
};

const fishing: Activity = {
  slug: "fishing",
  navLabel: "Fishing",
  eyebrow: "The river, the rocks and the sand",
  title: "Fishing in the shire, and the rules that come with it",
  standfirst:
    "Three kinds of water, three sets of rules, and one authority that publishes all of them.",
  heroKey: "waterBeachinNoosa",
  intro: [
    "Three kinds of water, and each has its own rules. The river is the easiest: jetties, the foreshore at Noosaville, the marina wall at Tewantin and the quiet water up toward the lake. The rocks below the headland are the hardest, and the beach on the North Shore is the one that needs a vehicle and a permit.",
    "Queensland publishes the recreational fishing rules, including the size and bag limits and the seasonal closures, and they change. We do not repeat them here, because a number that is out of date is worse than no number. The department's own page is the authority, and the live fishing report on this site is the local view.",
    "The honest part: the bar is not a place to fish from a small boat, and the rocks are slippery. The beach on the North Shore is a drive on sand that needs a permit. Check the tide, the rules and the conditions before you go.",
    "The fishing here is also a matter of season and tide. The river fishes best on a moving tide, the beach fishes best when the swell is small, and the rocks are a different proposition again. None of that is published as a rule, and the local report on this site is the closest thing to it. The tide table and the conditions page are the two things to read before you go.",
  ],
  strip: {
    label: "The river, the rocks and the North Shore",
    keys: [
      "waterBeachfishingat2",
      "waterStateLibQld",
      "waterBoatfishingat",
      "waterNoosaNorthShore5",
      "waterStateLibQld2",
      "beachNoosaheadraffi",
      "waterStateLibQld3",
      "beachGraniteBayRocks",
      "waterNoosaNorthShore7",
      "wildCooloolaRegionGreat3",
    ],
  },
  lead: {
    kicker: "The rules",
    title: "Queensland publishes the limits, and they change",
    body: [
      "Size limits, bag limits and seasonal closures are set by the state, not by the shire, and they are revised. The department's recreational fishing page is the authority, and the local fishing report on this site is the local view of what is being caught.",
      "The marine park zoning matters too. Parts of the river and the bay sit inside the Great Sandy Marine Park, and the zoning map is published by the park service. Read both before you keep anything.",
      "The department publishes the rules and the marine park publishes the zoning. They are two different documents and they apply to the same water. A fish that is legal to keep in one part of the river may sit inside a zone where it is not, and the map is the authority rather than a memory.",
    ],
    key: "waterBeachfishingat",
  },
  know: {
    kicker: "What it is like",
    title: "Three things to know before you cast",
    items: [
      {
        heading: "The river is the easy water",
        body: "Jetties, the foreshore at Noosaville and the marina wall at Tewantin are all fishable without a boat. The tide is the thing that matters, and the tide table is on the conditions page.",
      },
      {
        heading: "The North Shore needs a permit",
        body: "The beach north of the river is reached on sand, and a vehicle on that sand needs a permit from the park. The park's page carries the current rules.",
      },
      {
        heading: "The rules are the state's",
        body: "Size limits, bag limits and closures are set by Queensland and they change. The department publishes them, and the marine park zoning is a separate map.",
      },
    ],
  },
  eat: {
    kicker: "Where to eat",
    title: "The eating near the water you fish",
    links: [EAT_NOOSAVILLE, EAT_JUNCTION, EAT_HASTINGS, EAT_HUB],
  },
  operators: {
    heading: "Operators we hold",
    links: [
      { label: "Noosa Bluewater Charters", href: "https://noosabluefishing.com.au/" },
      { label: "Noosa Harbour Fish Market", href: "https://noosamarina.com.au/store/noosa-harbour-fish-market/" },
    ],
  },
  stay: {
    kicker: "Where to stay",
    title: "Four bases, and the water you fish from",
    items: [
      {
        name: "Tewantin",
        line: "The marina wall, the fish market and the river, with the easiest parking in the shire.",
        href: "/stay?place=tewantin",
        key: "townMainstreetTewantin",
      },
      {
        name: "Noosaville",
        line: "The foreshore jetties and the calm water, a short walk from the Terrace.",
        href: "/stay?place=noosaville",
        key: "waterNoosavillefromNoosa",
      },
      {
        name: "Noosa North Shore",
        line: "Across the ferry, with the beach and the lake within a drive.",
        href: "/stay?place=tewantin",
        key: "waterNoosaNorthShore6",
      },
      {
        name: "Noosa Heads",
        line: "The rocks below the headland and the river mouth, both a walk from the strip.",
        href: "/stay?place=noosa-heads",
        key: "beachGraniteBayShore",
      },
    ],
  },
  note: {
    accent: "Check the rules, not the rumour.",
    body: "The limits are published by the state and they change. A rule you heard at a jetty is not a rule, and the department's page is one click away.",
  },
  close: {
    kicker: "Getting there",
    title: "The river is the easy water, and the rules are one click away",
    body: "The jetties at Noosaville and the marina wall at Tewantin are a bus ride or a drive from the beach. Queensland publishes the fishing rules, the park publishes the permit for the North Shore sand, and the live report is on this site. The jetties at Noosaville and the marina wall at Tewantin are the two places to start, and both are a short walk from a car park.",
    action: { label: "Queensland recreational fishing rules", href: DAF_RECREATIONAL },
  },
  practical: [PRACTICAL_AROUND, PRACTICAL_SAFETY, PRACTICAL_PARKING, PRACTICAL_SEASONS],
  sources: [
    { label: "Queensland — recreational fishing", href: DAF_RECREATIONAL },
    { label: "QPWS — Cooloola Recreation Area", href: QPWS_COOLOOLA },
    { label: "QPWS — Great Sandy Marine Park", href: QPWS_MARINE },
    { label: "Maritime Safety Queensland — bar crossings", href: MSQ_BAR },
  ],
};

const withKids: Activity = {
  slug: "with-kids",
  navLabel: "With kids",
  eyebrow: "With children",
  title: "With kids, and where the water is calm",
  standfirst:
    "The shire is easy with children if you pick the calm water and the short walks, and hard if you pick the point.",
  heroKey: "beachIMG6616william",
  intro: [
    "The shire is easy with children if you pick the right water. Main Beach is patrolled, the boardwalk behind it is flat, and the river at Noosaville is calm enough to paddle in. The ferry from Tewantin is a ride that costs nothing in effort and buys an hour.",
    "The short walks are the other half. Little Cove sits around the corner from the end of the street, and the boardwalk runs the length of Main Beach. The lookouts above the headland are a short climb, and the park's own page says which tracks suit a family.",
    "The honest part: the bays past the point are not patrolled, and the sign says so. The surf beaches are not the place for a first swim, and the shops on Hastings Street are not cheap. Plan the day around the water you know is calm.",
    "The shire is also easy with children because the distances are short. Nothing here is more than a bus ride or a short drive from the water, and the ferry is a ride in itself. The hard part is the heat and the timing. The middle of the day is when the sand is hottest and the queues are longest, and the early morning and the late afternoon are the hours that work.",
  ],
  strip: {
    label: "The calm water, the short walks and the ferry",
    keys: [
      "beachNoosaHeadsbeach4",
      "townNoosaFerryon",
      "beachSandcastleat",
      "beachPeregianBeach",
      "beachNoosaHeadsSLSC5",
      "townNoosafarmersmarket2",
      "beachNoosaHeadsbeach5",
      "beachSunsetoverNoosa4",
      "beachNoosaHeadsSLSC",
      "beachSunsetoverNoosa",
    ],
  },
  lead: {
    kicker: "Where the water is calm",
    title: "Two calm waters, and only one of them has a flag",
    body: [
      "Little Cove sits around the corner from the end of Hastings Street, and the water there is sheltered by the headland. It is also unpatrolled, and the sign on the beach says so. The river foreshore at Noosaville is the other calm water, with no swell at all.",
      "Main Beach is the one with the flags. The patrolled section sits in front of the surf club, and the sign at the top of the beach lists the warnings for the day. The council publishes the patrol hours.",
      "The other thing to plan is the food. Hastings Street is not cheap, and the queues in the school-holiday weeks are long. The river foreshore at Noosaville has cafes a short walk from the water, and the Junction is ten minutes up the hill with the prices the locals pay. A picnic on the boardwalk is the cheapest option of all.",
    ],
    key: "beachLittleCoveNoosa6",
  },
  know: {
    kicker: "What it is like",
    title: "Three things that make the day work",
    items: [
      {
        heading: "Pick the calm water first",
        body: "The river foreshore at Noosaville and Main Beach inside the flags are the two easy options. Everything else needs a decision.",
      },
      {
        heading: "Keep the walks short",
        body: "Little Cove, the boardwalk and the lookouts above the headland are all short enough for small legs. The coastal walk is not.",
      },
      {
        heading: "The ferry is the treat",
        body: "It crosses from Tewantin, takes a few minutes and costs a fare the operator publishes. For a child it is the best part of the day, and it is not far from the marina.",
      },
    ],
  },
  eat: {
    kicker: "Where to eat",
    title: "The eating that suits a table of four",
    links: [EAT_COFFEE, EAT_NOOSAVILLE, EAT_HASTINGS, EAT_HUB],
  },
  stay: {
    kicker: "Where to stay",
    title: "Four bases, and the calm water near each one",
    items: [
      {
        name: "Noosaville",
        line: "The calm water, the jetties and the flat walk along the Terrace.",
        href: "/stay?place=noosaville",
        key: "townNoosaFerryon2",
      },
      {
        name: "Hastings Street",
        line: "Main Beach and the boardwalk on the doorstep, and the patrolled section in front of the surf club.",
        href: "/stay?place=hastings-street",
        key: "townBeachfronthotelHastings3",
      },
      {
        name: "Little Cove",
        line: "A small beach a few minutes from the end of the street, with no lifesaving service.",
        href: "/stay?place=noosa-heads",
        key: "beachLittleCoveNoosa",
      },
      {
        name: "Peregian Beach",
        line: "A village square, a patrolled beach and a market on the first and third Sunday.",
        href: "/stay?place=peregian-beach",
        key: "peregianShops",
      },
    ],
  },
  note: {
    accent: "Pack the day around one calm water.",
    body: "The river at Noosaville or Main Beach inside the flags will carry a whole day. Everything else is a bonus, and the bonus is easier to enjoy when nobody is tired and hungry.",
  },
  close: {
    kicker: "Getting there",
    title: "The calm water is a bus ride from the sand",
    body: "The foreshore at Noosaville is a short drive or a bus ride from Hastings Street, and the ferry crosses from Tewantin. The council publishes beach safety, access and dogs, and the park publishes the short tracks. The ferry crossing from Tewantin takes a few minutes and costs a fare the operator publishes. For a child it is the cheapest hour of the day, and the marina beside it is a short walk.",
    action: { label: "Beach safety and patrol hours", href: COUNCIL_BEACHES },
  },
  practical: [PRACTICAL_SAFETY, PRACTICAL_ACCESS, PRACTICAL_AROUND, PRACTICAL_PARKING],
  sources: [
    { label: "Noosa Council — beaches and beach safety", href: COUNCIL_BEACHES },
    { label: "Noosa Council — dog friendly areas", href: COUNCIL_DOGS },
    { label: "QPWS — Noosa National Park", href: QPWS_NOOSA },
    { label: "Noosa Council — the North Shore ferry", href: COUNCIL_FERRY },
  ],
};

const rainyDay: Activity = {
  slug: "rainy-day",
  navLabel: "When it rains",
  eyebrow: "Wet weather",
  title: "When it rains, and what still works",
  standfirst:
    "A rainy day here is a short list, and most of it is a drive.",
  heroKey: "beachNoosaNo",
  intro: [
    "Rain here is heavy and usually short. A morning of it will close a track, flood a road and empty the beach, and by the afternoon the light can be back. The forecast is the authority on what kind of day it is, and the park's alerts are the authority on what is open.",
    "What still works: the drive. Cooroy, Pomona and the hills behind the coast are on sealed roads and quiet in the wet. The surf clubs have windows on the beach and the shire's gallery is in Tewantin. The river keeps running, and the ferry keeps crossing, which is the cheapest wet-weather view in the shire.",
    "The honest part: there is no large indoor attraction here, and anyone who tells you otherwise has not been in a January downpour. Bring a raincoat, plan a drive, and have a table booked for when it stops.",
    "A wet day is also the day the shire shows its working side. The roads flood, the tracks close, the markets still run and the surf clubs still open. The council posts road information, the park posts alerts and the bureau posts the forecast, and all three are dated. The difference between a good wet day and a bad one is usually which of those three pages you read before you left.",
  ],
  strip: {
    label: "The wet weather, and the towns behind the coast",
    keys: [
      "wildMillStreetPomona",
      "beachSunsetatNoosa",
      "beachNoosaRUCField",
      "wildCooroyESA",
      "beachSunsetatNoosa2",
      "wildCooroyClockRoundabout",
      "beachSunsetoverNoosa5",
      "wildCooroyWarMemorial",
      "waterQueenslandStateArchives2",
      "townMobilecoffeevan",
    ],
  },
  lead: {
    kicker: "The drive",
    title: "The hinterland is the wet-weather plan, and it is a sealed road",
    body: [
      "Cooroy and Pomona are on the highway behind the coast, and the road through them is sealed all the way. The towns are small and the shops close early, and the reward is a quiet main street, an old bank building and a hotel lunch.",
      "Further up, the lake at Cootharaba is the far water, and the road to it is a drive rather than a walk. The park publishes the access rules for the Cooloola Recreation Area, and in heavy rain the local roads can flood, so the council's road information is worth checking.",
      "The gallery in Tewantin is the one indoor room in the shire worth naming, and its own page carries the exhibitions and the hours. The surf clubs are the other: a window on the beach, a table, and the rain doing what it does. Neither is a full day, which is why the drive is the plan and the table is the reward.",
    ],
    key: "wildCooroyCWAHall",
  },
  know: {
    kicker: "What it is like",
    title: "Three things to know about a wet day",
    items: [
      {
        heading: "The rain is short and heavy",
        body: "A downpour can empty the beach in five minutes and be gone by lunch. The bureau's forecast is the authority on what kind of day it is.",
      },
      {
        heading: "The tracks close",
        body: "Heavy rain closes park tracks and floods local roads. The park posts alerts and the council posts road information, and both are dated.",
      },
      {
        heading: "There is no big indoor attraction",
        body: "Noosa is a coast, not a city. The wet-weather list is a drive, a gallery, a surf club window and a table, and that is the honest version.",
      },
    ],
  },
  eat: {
    kicker: "Where to eat",
    title: "The eating that does not need a beach",
    links: [EAT_COFFEE, EAT_JUNCTION, EAT_HASTINGS, EAT_HUB],
  },
  stay: {
    kicker: "Where to stay",
    title: "Four bases for a wet week",
    items: [
      {
        name: "Noosa Junction",
        line: "The shire's everyday centre, with the shops and the bus under cover.",
        href: "/stay?place=noosa-junction",
        key: "townTransLinkbusNo",
      },
      {
        name: "Tewantin",
        line: "The gallery, the marina and the main street, all a short walk apart.",
        href: "/stay?place=tewantin",
        key: "tewantinMain",
      },
      {
        name: "Cooroy and Pomona",
        line: "The country towns, with a hotel on the corner and quiet roads between them.",
        href: "/stay?place=noosa-country",
        key: "wildCooroyHotel",
      },
      {
        name: "Hastings Street",
        line: "The arcades and the surf club window, and the beach when it clears.",
        href: "/stay?place=hastings-street",
        key: "townBoardwalkBistroon2",
      },
    ],
  },
  note: {
    accent: "Book a table for when it stops.",
    body: "The rain is usually short. Have a table booked for the hour it clears, a raincoat in the car, and a drive planned for the worst of it.",
  },
  close: {
    kicker: "Getting there",
    title: "A wet day is a drive, and the drive is sealed",
    body: "Cooroy and Pomona are on the highway behind the coast, and the road to the lake is a drive rather than a walk. The bureau publishes the forecast, the park publishes the alerts and the council publishes the road information. The country towns are a different feel from the coast and a short drive in reality, and the roads between them are quiet even in the wet.",
    action: { label: "The bureau's coastal forecast", href: BOM_COASTAL },
  },
  practical: [PRACTICAL_SEASONS, PRACTICAL_AROUND, PRACTICAL_PARKING, PRACTICAL_ACCESS],
  sources: [
    { label: "Bureau of Meteorology — coastal waters", href: BOM_COASTAL },
    { label: "QPWS — park alerts", href: QPWS_ALERTS },
    { label: "Noosa Regional Gallery", href: GALLERY },
    { label: "QPWS — Cooloola Recreation Area", href: QPWS_COOLOOLA },
  ],
};

const ACTIVITIES: Activity[] = [
  beaches,
  nationalPark,
  walks,
  water,
  surf,
  fishing,
  withKids,
  rainyDay,
];

const ACTIVITY_SLUGS = ACTIVITIES.map((activity) => activity.slug);

function getActivity(slug: string): Activity | undefined {
  return ACTIVITIES.find((activity) => activity.slug === slug);
}

/**
 * The old boats page redirects here (next.config.mjs sends
 * /boats-and-watercraft to /see-do/boating), and the water page is the one
 * that answer it. One hop, permanent, no duplicate page.
 */
const ALIASES: Record<string, string> = { boating: "water" };

export function generateStaticParams() {
  return ACTIVITY_SLUGS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const activity = getActivity(params.slug);
  if (!activity) return { title: "See & Do" };
  return {
    title: activity.title,
    description: activity.standfirst,
    alternates: { canonical: `/see-do/${activity.slug}` },
    openGraph: {
      title: `${activity.title} · ${SITE.brand}`,
      description: activity.standfirst,
      url: `/see-do/${activity.slug}`,
      type: "article",
    },
  };
}

export default function ActivityPage({ params }: { params: { slug: string } }) {
  const alias = ALIASES[params.slug];
  if (alias) permanentRedirect(`/see-do/${alias}`);

  const activity = getActivity(params.slug);
  if (!activity) notFound();

  const [focalX = 0.5, focalY = 0.5] = activity.heroFocal ?? [];

  return (
    <PageShell
      pattern="P01"
      kicker={activity.eyebrow}
      title={activity.title}
      standfirst={activity.standfirst}
      hero={
        <Photo
          photo={photo(activity.heroKey)}
          ratio="wide"
          priority
          caption={false}
          credit={false}
          sizes="100vw"
          focalX={focalX}
          focalY={focalY}
        />
      }
      heroCredit={<PhotoCredit photo={photo(activity.heroKey)} />}
      breadcrumbs={[{ label: "See & Do", href: "/see-do" }, { label: activity.navLabel }]}
    >
      <section className="pat-intro">
        <div className="page">
          <div className="pat-intro__body copy stack-24">
            {activity.intro.map((paragraph) => (
              <p className="type-b2" key={paragraph.slice(0, 32)}>
                {paragraph}
              </p>
            ))}
            <Byline author={SITE.editor.name} role={SITE.editor.role} checked={CHECKED} />
            <SourceList sources={activity.sources} retrieved={CHECKED} />
          </div>
        </div>
      </section>

      <section className="pat-strip">
        <div className="page">
          <PhotoStrip
            label={activity.strip.label}
            photos={activity.strip.keys.map(photo)}
            ratio="photo"
          />
        </div>
      </section>

      <section className="pat-lead">
        <div className="page pat-lead__grid">
          <div>
            <Figure
              photo={photo(activity.lead.key)}
              ratio="wide"
              sizes="(max-width: 1023px) 100vw, 856px"
            />
          </div>
          <div className="pat-lead__text">
            <p className="kicker type-l1">{activity.lead.kicker}</p>
            <h2 className="type-d3">{activity.lead.title}</h2>
            {activity.lead.body.map((paragraph) => (
              <p className="type-b2" key={paragraph.slice(0, 32)}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="pat-pair">
        <div className="page">
          <SectionTitle
            kicker={activity.know.kicker}
            title={activity.know.title}
            intro={<p>None of these is a rule. All of them change the day.</p>}
          />
          <div className="pat-pair__grid">
            {activity.know.items.map((item) => (
              <div key={item.heading} className="stack-12">
                <h3 className="type-h2">{item.heading}</h3>
                <p className="type-b3">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pat-index">
        <div className="page">
          <SectionTitle kicker={activity.eat.kicker} title={activity.eat.title} tight />
          <IndexList
            groups={[
              { heading: "Eating", links: activity.eat.links },
              ...(activity.operators ? [activity.operators] : []),
            ]}
          />
          {activity.operators ? (
            <p className="type-c2" style={{ marginTop: "24px", maxWidth: "var(--v4-text)" }}>
              {NO_AGREEMENT_DISCLOSURE}
            </p>
          ) : null}
        </div>
      </section>

      <section className="pat-grid">
        <div className="page">
          <SectionTitle kicker={activity.stay.kicker} title={activity.stay.title} />
          <ul className="image-grid image-grid--4">
            {activity.stay.items.map((item) => (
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
          <LocalNote accent={activity.note.accent}>
            <p>{activity.note.body}</p>
          </LocalNote>
        </div>
      </section>

      <section className="pat-cta">
        <div className="page">
          <div className="stack-24" style={{ maxWidth: "var(--v4-wide)" }}>
            <p className="kicker type-l1">{activity.close.kicker}</p>
            <h2 className="type-d2">{activity.close.title}</h2>
            <p className="type-b2">{activity.close.body}</p>
            <div>
              <a
                className="button button--primary"
                href={activity.close.action.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {activity.close.action.label}
              </a>
            </div>
            <nav aria-label="Practical information" className="stack-12">
              <p className="kicker type-l1">Before you go</p>
              <ul
                className="index-list__items"
                style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}
              >
                {activity.practical.map((item) => (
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
