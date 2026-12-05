/**
 * Shared shapes for the v4 component library.
 *
 * The data shapes are the ones the build contract names (§6): an Operator, an
 * Event, a Place. Components take the record and render it; nothing here
 * fetches, and nothing here invents a fact.
 */

import type { LibraryPhoto } from "@/data/photo-index";

export type { LibraryPhoto };

/** One of the six named aspect ratios. One ratio per grid. */
export type PhotoRatio = "wide" | "photo" | "card" | "square" | "portrait";

export type OperatorCategory = "stay" | "eat" | "do";

export type Operator = {
  slug: string;
  name: string;
  category: OperatorCategory;
  place: string;
  /** Absent when the operator has not supplied a photograph. */
  photo?: LibraryPhoto;
  oneLine: string;
  href: string;
  /** Where the booking happens. Compensated when `partner` is set. */
  bookingHref?: string;
  /** Set only when a signed agreement exists. */
  partner?: string;
  /** The per-block sentence. Never the global footer string. */
  disclosure?: string;
};

export type Event = {
  slug: string;
  name: string;
  /** ISO date with a year. */
  date: string;
  organiser: string;
  place: string;
  photo: LibraryPhoto;
  oneLine: string;
  href: string;
  /** The date a person last checked the details. */
  checked: string;
};

export type Source = {
  label: string;
  href: string;
};

export type IndexGroup = {
  heading: string;
  links: Source[];
};

export type NavChild = {
  label: string;
  href: string;
};

export type NavItem = {
  label: string;
  href: string;
  children: NavChild[];
};
