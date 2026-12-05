/**
 * The combined photograph library.
 *
 * PHOTOS is the hand-picked early set; PHOTOS_HARVEST is the researched
 * harvest. Together they are the site's picture library — every entry is a
 * real, credited Wikimedia Commons photograph of the Noosa Shire and its
 * surrounds.
 */
import { PHOTOS } from "@/data/photo-library";
import { PHOTOS_HARVEST } from "@/data/photo-library-harvest";
import type { LibraryPhoto } from "@/data/photo-library";

export type { LibraryPhoto };

export const ALL_PHOTOS: Record<string, LibraryPhoto> = {
  ...PHOTOS,
  ...PHOTOS_HARVEST,
};

export type PhotoKey = keyof typeof ALL_PHOTOS;
