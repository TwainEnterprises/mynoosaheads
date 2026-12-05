/**
 * The navigation model. SiteHeader.tsx and the section finder are the only
 * consumers.
 *
 * Five top-level groups — Destinations, Stay, See & Do, Plan, What's On —
 * each opening a panel of three columns of two or three links. Every link
 * points at a route that exists in src/app.
 *
 * MSN-3200 pass 3: the panel carries labels only. A description under a link
 * that already names its destination is the same sentence twice, so the
 * field is left empty across the menu. The group summary and the feature
 * body were the panel's standfirst and its pull quote — both restated the
 * feature title — so both are empty strings rather than a second telling.
 *
 * Australian English.
 */

export type NavLink = {
  label: string;
  href: string;
  /** Left empty across the menu: the label says it. */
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
  /** Empty: the title and the CTA carry the card. */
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
  /** Empty: the feature card says it. */
  summary: string;
  columns: NavColumn[];
  feature: NavFeature;
};

/* ---------------------------------------------------------------------- */
/* The menu                                                               */
/* -------------------------------------------------------------------- */

export const MEGA_MENU: NavGroup[] = [
  {
    id: "destinations",
    label: "Destinations",
    href: "/destinations",
    summary: "",
    columns: [
      {
        heading: "Coast",
        links: [
          { label: "Noosa National Park", href: "/noosa-national-park" },
          { label: "Webcams", href: "/webcams" },
          { label: "Surf & weather", href: "/surf-and-weather" },
        ],
      },
      {
        heading: "River",
        links: [
          { label: "Boats & watercraft", href: "/boats-and-watercraft" },
          { label: "Fishing reports", href: "/fishing-reports" },
          { label: "Travel & transport", href: "/travel-and-transport" },
        ],
      },
      {
        heading: "Shire",
        links: [
          { label: "All destinations", href: "/destinations" },
          { label: "Plan your trip", href: "/plan" },
          { label: "What's on", href: "/whats-on" },
        ],
      },
    ],
    feature: {
      eyebrow: "Destinations",
      title: "Ten places, one shire",
      body: "",
      href: "/destinations",
      cta: "Every destination",
    },
  },
  {
    id: "stay",
    label: "Stay",
    href: "/stay",
    summary: "",
    columns: [
      {
        heading: "Sleep",
        links: [
          { label: "Accommodation", href: "/accommodation" },
          { label: "The stay guide", href: "/stay" },
        ],
      },
      {
        heading: "Getting here",
        links: [
          { label: "Plan your trip", href: "/plan" },
          { label: "Travel & transport", href: "/travel-and-transport" },
        ],
      },
      {
        heading: "While here",
        links: [
          { label: "Things to do", href: "/things-to-do" },
          { label: "What's on", href: "/whats-on" },
        ],
      },
    ],
    feature: {
      eyebrow: "Stay",
      title: "Pick the base first",
      body: "",
      href: "/stay",
      cta: "The stay guide",
    },
  },
  {
    id: "see-do",
    label: "See & Do",
    href: "/see-do",
    summary: "",
    columns: [
      {
        heading: "Water",
        links: [
          { label: "Surf & weather", href: "/surf-and-weather" },
          { label: "Boats & watercraft", href: "/boats-and-watercraft" },
          { label: "Fishing reports", href: "/fishing-reports" },
        ],
      },
      {
        heading: "Land",
        links: [
          { label: "Noosa National Park", href: "/noosa-national-park" },
          { label: "Things to do", href: "/things-to-do" },
          { label: "Webcams", href: "/webcams" },
        ],
      },
      {
        heading: "When",
        links: [
          { label: "What's on", href: "/whats-on" },
          { label: "Destinations", href: "/destinations" },
        ],
      },
    ],
    feature: {
      eyebrow: "See & Do",
      title: "Between events",
      body: "",
      href: "/see-do",
      cta: "Open See & Do",
    },
  },
  {
    id: "plan",
    label: "Plan",
    href: "/plan",
    summary: "",
    columns: [
      {
        heading: "Getting here",
        links: [
          { label: "Travel & transport", href: "/travel-and-transport" },
          { label: "Surf & weather", href: "/surf-and-weather" },
        ],
      },
      {
        heading: "Getting around",
        links: [
          { label: "Boats & watercraft", href: "/boats-and-watercraft" },
          { label: "Webcams", href: "/webcams" },
        ],
      },
      {
        heading: "About",
        links: [
          { label: "About", href: "/about" },
          { label: "Contact", href: "/contact" },
          { label: "Hello, Noosa", href: "/hello-noosa" },
        ],
      },
    ],
    feature: {
      eyebrow: "Plan",
      title: "Getting here",
      body: "",
      href: "/plan",
      cta: "The plan guide",
    },
  },
  {
    id: "whats-on",
    label: "What's On",
    href: "/whats-on",
    summary: "",
    columns: [
      {
        heading: "Calendar",
        links: [
          { label: "What's on", href: "/whats-on" },
          { label: "Things to do", href: "/things-to-do" },
        ],
      },
      {
        heading: "Conditions",
        links: [
          { label: "Surf & weather", href: "/surf-and-weather" },
          { label: "Webcams", href: "/webcams" },
        ],
      },
      {
        heading: "Reading",
        links: [
          { label: "Hello, Noosa", href: "/hello-noosa" },
          { label: "About", href: "/about" },
        ],
      },
    ],
    feature: {
      eyebrow: "What's On",
      title: "The year’s pattern",
      body: "",
      href: "/whats-on",
      cta: "See what’s on",
    },
  },
];

/* ---------------------------------------------------------------------- */
/* Utility links (shown in the mobile drawer)                              */
/* -------------------------------------------------------------------- */

/**
 * Two links for the drawer, where there is room for them. There is no
 * phone number: this site publishes no telephone line.
 */
export const UTILITY_BAR = {
  links: [
    { label: "Surf & weather", href: "/surf-and-weather" },
    { label: "Webcams", href: "/webcams" },
  ] as NavLink[],
  cta: { label: "Plan your trip", href: "/plan" },
} as const;

/** The header's one button. */
export const HEADER_CTA = {
  label: "Where to stay",
  href: "/stay",
} as const;

/* ---------------------------------------------------------------------- */
/* Section finder                                                         */
/* -------------------------------------------------------------------- */

/**
 * The site has no search index, so the finder filters this list rather than
 * pretending to search page text. The dialog says so.
 */
const EXTRA_FIND_LINKS: NavLink[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export const QUICK_FIND: NavLink[] = (() => {
  const byHref = new Map<string, NavLink>();

  for (const group of MEGA_MENU) {
    if (!byHref.has(group.href)) {
      byHref.set(group.href, { label: group.label, href: group.href });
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
/* Footer "Explore" column                                                */
/* -------------------------------------------------------------------- */

export const FOOTER_EXPLORE: NavLink[] = [
  { label: "Destinations", href: "/destinations" },
  { label: "Stay", href: "/stay" },
  { label: "See & Do", href: "/see-do" },
  { label: "Plan", href: "/plan" },
  { label: "What's On", href: "/whats-on" },
];

/* ---------------------------------------------------------------------- */
/* Helpers                                                                */
/* -------------------------------------------------------------------- */

/**
 * Active-state test for a nav link. Exact match, or a child of the route.
 * "/" is only active on the homepage itself.
 */
export function isActivePath(pathname: string | null | undefined, href: string): boolean {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  if (pathname === href) return true;
  return pathname.startsWith(href + "/");
}

/** Every internal href this file ships. */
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
    ].filter(
      (href) =>
        !href.startsWith("http") && !href.startsWith("#") && !href.startsWith("mailto:"),
    ),
  ),
);
