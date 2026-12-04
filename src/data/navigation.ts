/**
 * MSN-3200 v3 — mega-menu navigation model.
 *
 * OWNER: albert (design-system + chrome lane). SiteHeader.tsx and the
 * quick-find dialog are the only consumers.
 *
 * SHAPE
 * -----
 * Five top-level groups, mirroring the Visit Noosa information
 * architecture (Destinations / Stay / See & Do / Plan / What's On), each
 * opening a panel of grouped columns plus one feature card. Every column
 * link points at a route that exists in src/app — the eight functional
 * areas, the editorial/legal pages, and the five v3 hubs
 * (/stay, /see-do, /destinations, /whats-on, /plan) that the content lane
 * is adding in this same branch.
 *
 * No link in this file points at a page that does not exist. If you add
 * one, run the route check in the lane report before shipping.
 *
 * AU English. Descriptions are plain sentences, not marketing copy.
 */

export type NavLink = {
  label: string;
  href: string;
  /** One short line under the label in the mega panel. */
  description?: string;
  /** Outbound link — rendered with target/rel and an "opens in a new tab" name. */
  external?: boolean;
};

export type NavColumn = {
  heading: string;
  links: NavLink[];
};

export type NavFeature = {
  eyebrow: string;
  title: string;
  body: string;
  /** Always the group's own hub route. */
  href: string;
  cta: string;
};

export type NavGroup = {
  id: string;
  /** Top-level trigger label. */
  label: string;
  /** The hub the group is about — also the panel's "see everything" link. */
  href: string;
  summary: string;
  columns: NavColumn[];
  feature: NavFeature;
};

/* ---------------------------------------------------------------------- */
/* Mega menu                                                              */
/* -------------------------------------------------------------------- */

export const MEGA_MENU: NavGroup[] = [
  {
    id: "destinations",
    label: "Destinations",
    href: "/destinations",
    summary: "The headland, the river towns and the hinterland — where each place is and what it suits.",
    columns: [
      {
        heading: "On the coast",
        links: [
          {
            label: "All ten destinations",
            href: "/destinations",
            description: "Coast, river and country, grouped the way the geography works.",
          },
          {
            label: "Noosa National Park",
            href: "/noosa-national-park",
            description: "Tracks, wildlife and QPWS alerts before you walk.",
          },
          {
            label: "Webcams",
            href: "/webcams",
            description: "Council and surf-life-saving cameras around the shire.",
          },
        ],
      },
      {
        heading: "On the river",
        links: [
          {
            label: "Boats & watercraft",
            href: "/boats-and-watercraft",
            description: "Hire, ramps and the bar-crossing bulletin.",
          },
          {
            label: "Fishing reports",
            href: "/fishing-reports",
            description: "Tides, solunar times and the current Queensland rules.",
          },
          {
            label: "Travel & transport",
            href: "/travel-and-transport",
            description: "Bruce Highway, Sunshine Coast Airport and the ferry.",
          },
        ],
      },
      {
        heading: "Conditions",
        links: [
          {
            label: "Surf & weather",
            href: "/surf-and-weather",
            description: "Live swell, wind, tide and UV for the headland.",
          },
          {
            label: "Plan your trip",
            href: "/plan",
            description: "Getting here, getting around and the practical questions.",
          },
        ],
      },
    ],
    feature: {
      eyebrow: "Destinations",
      title: "Ten places, one shire",
      body: "Noosa is a string of villages rather than a town. Start with the one that suits the trip you are planning.",
      href: "/destinations",
      cta: "See every destination",
    },
  },
  {
    id: "stay",
    label: "Stay",
    href: "/stay",
    summary: "Where to sleep, what to ask before you book, and what each base costs you in travel.",
    columns: [
      {
        heading: "Where to sleep",
        links: [
          {
            label: "Accommodation",
            href: "/accommodation",
            description: "Hotels, apartments and holiday houses across the shire.",
          },
          {
            label: "The stay guide",
            href: "/stay",
            description: "Eight ways to sleep here, and the questions worth asking.",
          },
        ],
      },
      {
        heading: "Before you book",
        links: [
          {
            label: "Plan your trip",
            href: "/plan",
            description: "Getting here, getting around and the practical FAQs.",
          },
          {
            label: "Travel & transport",
            href: "/travel-and-transport",
            description: "Road conditions, the airport and the river ferry.",
          },
        ],
      },
      {
        heading: "While you are here",
        links: [
          {
            label: "Things to do",
            href: "/things-to-do",
            description: "Day-by-day ideas across coast, river and hinterland.",
          },
          {
            label: "What's on",
            href: "/whats-on",
            description: "Events, markets and school-holiday weeks.",
          },
        ],
      },
    ],
    feature: {
      eyebrow: "Stay",
      title: "Pick the base, then the bed",
      body: "A resort on Hastings Street and a farm stay in the hills are both Noosa — and a different trip. Choose the village first.",
      href: "/stay",
      cta: "Read the stay guide",
    },
  },
  {
    id: "see-do",
    label: "See & Do",
    href: "/see-do",
    summary: "What to do on the water, on the land, and in the weeks between events.",
    columns: [
      {
        heading: "On the water",
        links: [
          {
            label: "Surf & weather",
            href: "/surf-and-weather",
            description: "Today's swell, wind, tide and UV.",
          },
          {
            label: "Boats & watercraft",
            href: "/boats-and-watercraft",
            description: "Hire options, public ramps and bar crossings.",
          },
          {
            label: "Fishing reports",
            href: "/fishing-reports",
            description: "Where the fish are and what the rules say.",
          },
        ],
      },
      {
        heading: "On land",
        links: [
          {
            label: "Noosa National Park",
            href: "/noosa-national-park",
            description: "The coastal walk, Tanglewood and park alerts.",
          },
          {
            label: "Things to do",
            href: "/things-to-do",
            description: "The shire, organised around what people actually do.",
          },
          {
            label: "Webcams",
            href: "/webcams",
            description: "Check the beach before you drive to it.",
          },
        ],
      },
      {
        heading: "When to come",
        links: [
          {
            label: "What's on",
            href: "/whats-on",
            description: "The pattern of the year, and who to ask.",
          },
          {
            label: "Destinations",
            href: "/destinations",
            description: "Ten places, and what each one suits.",
          },
        ],
      },
    ],
    feature: {
      eyebrow: "See & Do",
      title: "What to do between events",
      body: "The beach, the headland, the river and the hills — in the order that suits the weather you have been given.",
      href: "/see-do",
      cta: "Open See & Do",
    },
  },
  {
    id: "plan",
    label: "Plan",
    href: "/plan",
    summary: "Getting here, getting around, and the questions everyone asks before they book.",
    columns: [
      {
        heading: "Getting here",
        links: [
          {
            label: "Travel & transport",
            href: "/travel-and-transport",
            description: "Bruce Highway conditions, the airport and the ferry.",
          },
          {
            label: "Surf & weather",
            href: "/surf-and-weather",
            description: "The conditions you are travelling into.",
          },
        ],
      },
      {
        heading: "Getting around",
        links: [
          {
            label: "Boats & watercraft",
            href: "/boats-and-watercraft",
            description: "River ramps, hire and the bar.",
          },
          {
            label: "Webcams",
            href: "/webcams",
            description: "Live views of the places you are choosing between.",
          },
        ],
      },
      {
        heading: "About this guide",
        links: [
          {
            label: "About",
            href: "/about",
            description: "Who writes this, and what we will not do.",
          },
          {
            label: "Contact",
            href: "/contact",
            description: "Report an error or a broken link.",
          },
          {
            label: "Hello, Noosa",
            href: "/hello-noosa",
            description: "The short introduction to the shire.",
          },
        ],
      },
    ],
    feature: {
      eyebrow: "Plan",
      title: "Getting here, getting around",
      body: "The practical half of the trip: the drive, the airport, the ferry, and the questions that decide where you stay.",
      href: "/plan",
      cta: "Open the plan guide",
    },
  },
  {
    id: "whats-on",
    label: "What's On",
    href: "/whats-on",
    summary: "Events, markets and school holidays — the pattern of the year, and the link that has the real dates.",
    columns: [
      {
        heading: "The calendar",
        links: [
          {
            label: "What's on",
            href: "/whats-on",
            description: "Events, markets and school-holiday weeks.",
          },
          {
            label: "Things to do",
            href: "/things-to-do",
            description: "What to do on the days between events.",
          },
        ],
      },
      {
        heading: "Conditions",
        links: [
          {
            label: "Surf & weather",
            href: "/surf-and-weather",
            description: "Live swell, wind, tide and UV.",
          },
          {
            label: "Webcams",
            href: "/webcams",
            description: "The beach as it is right now.",
          },
        ],
      },
      {
        heading: "Editorial",
        links: [
          {
            label: "Hello, Noosa",
            href: "/hello-noosa",
            description: "The short introduction to the shire.",
          },
          {
            label: "About",
            href: "/about",
            description: "How this guide is made and paid for.",
          },
        ],
      },
    ],
    feature: {
      eyebrow: "What's On",
      title: "Events, markets and school holidays",
      body: "Noosa's calendar has a rhythm rather than a schedule. Here is the pattern, and the organiser to ask.",
      href: "/whats-on",
      cta: "See what's on",
    },
  },
];

/* ---------------------------------------------------------------------- */
/* Utility bar (the strip above the wordmark row)                          */
/* -------------------------------------------------------------------- */

/**
 * The utility strip is deliberately short: two live-conditions links, one
 * alerts link, and the plan CTA. There is no phone number — this site
 * publishes no telephone line, and inventing one would be a fabricated
 * fact. The contact address is the real one from src/data/site.ts.
 */
export const UTILITY_BAR = {
  links: [
    { label: "Surf & weather", href: "/surf-and-weather" },
    { label: "Webcams", href: "/webcams" },
    { label: "Park alerts", href: "/noosa-national-park" },
  ] as NavLink[],
  cta: { label: "Plan your trip", href: "/plan" },
} as const;

/** The header's primary call to action. Points at a route that exists today. */
export const HEADER_CTA = {
  label: "Book a stay",
  href: "/accommodation",
} as const;

/* ---------------------------------------------------------------------- */
/* Quick find — a real, honest search over the site's own navigation       */
/* -------------------------------------------------------------------- */

/**
 * The site has no search index, so the search button opens a filter over
 * this list rather than pretending to search page content. It is labelled
 * as a section finder in the dialog, never as full-text search.
 */
const EXTRA_FIND_LINKS: NavLink[] = [
  { label: "Privacy", href: "/privacy", description: "What we collect, and what we do not." },
  { label: "Terms", href: "/terms", description: "Advertising, affiliate links and use of this site." },
];

export const QUICK_FIND: NavLink[] = (() => {
  const byHref = new Map<string, NavLink>();

  for (const group of MEGA_MENU) {
    if (!byHref.has(group.href)) {
      byHref.set(group.href, {
        label: group.label,
        href: group.href,
        description: group.summary,
      });
    }
    for (const column of group.columns) {
      for (const link of column.links) {
        if (!byHref.has(link.href)) byHref.set(link.href, link);
      }
    }
  }

  for (const link of EXTRA_FIND_LINKS) {
    if (!byHref.has(link.href)) byHref.set(link.href, link);
  }

  return Array.from(byHref.values());
})();

/* ---------------------------------------------------------------------- */
/* Footer "Explore" column (the five hubs, kept next to the sitemap)       */
/* -------------------------------------------------------------------- */

export const FOOTER_EXPLORE: NavLink[] = [
  { label: "Destinations", href: "/destinations" },
  { label: "Stay", href: "/stay" },
  { label: "See & Do", href: "/see-do" },
  { label: "Plan", href: "/plan" },
  { label: "What's On", href: "/whats-on" },
];

/* ---------------------------------------------------------------------- */
/* Helpers                                                                 */
/* -------------------------------------------------------------------- */

/**
 * Active-state test for a nav link. Exact match, or a child of the route.
 * `/` is only active on the homepage itself.
 */
export function isActivePath(pathname: string | null | undefined, href: string): boolean {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  if (pathname === href) return true;
  return pathname.startsWith(`${href}/`);
}

/** Every internal href this file ships — used by the lane's route check. */
export const NAV_INTERNAL_HREFS: string[] = Array.from(
  new Set(
    [
      ...MEGA_MENU.flatMap((group) => [
        group.href,
        group.feature.href,
        ...group.columns.flatMap((column) => column.links.map((link) => link.href)),
      ]),
      ...UTILITY_BAR.links.map((link) => link.href),
      UTILITY_BAR.cta.href,
      HEADER_CTA.href,
      ...EXTRA_FIND_LINKS.map((link) => link.href),
      ...FOOTER_EXPLORE.map((link) => link.href),
    ].filter((href) => !href.startsWith("http") && !href.startsWith("#") && !href.startsWith("mailto:")),
  ),
);

