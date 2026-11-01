/**
 * True intrinsic dimensions for every photograph the v2 pages render.
 *
 * MSN-3100 rework (Victor QA round 1, F1): V2Figure previously hard-coded
 * a 1280x720 box for every photograph, but the four surf images have three
 * different ratios. The wrong reserved box meant the page shifted 102-419 px
 * when a lazy image arrived, and a full-page capture that never scrolled
 * showed a flat navy block instead of the photograph.
 *
 * Every value below was MEASURED, not estimated: each Wikimedia Commons
 * thumbnail was fetched over the network and its pixel dimensions read from
 * the image header with `sips`.
 *
 *   inline[0] Children learning to surf ...  1280 x  960   (4:3)
 *   inline[1] Early-morning paddle-out .....  1280 x  960   (4:3)
 *   inline[2] Stand-up paddleboarder .......  1280 x 1707   (3:4 portrait)
 *   inline[3] The boardwalk along Main Beach  1280 x  959   (4:3)
 *
 * MSN-3101 (site-wide v2 rebuild): the same measurement pass was run over
 * every remaining photograph in src/data/photos.ts so any route can use
 * V2Figure without reserving a wrong box. All 26 unique Commons files used
 * by the site are now mapped.
 *
 * The map is keyed by the Commons file name so a photo swap cannot
 * silently mis-associate a ratio: an unknown file throws rather than
 * falling back to a guess.
 */

/** Intrinsic pixel size of a photograph. */
export type PhotoDimensions = {
  width: number;
  height: number;
};

const DIMENSIONS_BY_FILE: Record<string, PhotoDimensions> = {
  /* ── Surf & weather ─────────────────────────────────────────────────── */
  "Children_learning_surfing_at_Noosa_Heads_beach,_Queensland.jpg": {
    width: 1280,
    height: 960,
  },
  "Noosa_Heads_beach_on_Christmas_Day_2015_04.jpeg": {
    width: 1280,
    height: 960,
  },
  "Man_with_stand_up_board_at_Noosa_Heads_beach,_Queensland.jpg": {
    width: 1280,
    height: 1707,
  },
  "Boardwalk_along_Noosa_Heads’_main_beach,_Queensland.jpg": {
    width: 1280,
    height: 959,
  },
  /* ── Category heroes ────────────────────────────────────────────────── */
  "Noosa_Heads_beach_on_Christmas_Day_2015_03.jpeg": {
    width: 1280,
    height: 960,
  },
  "Noosa_Heads_and_Weyba_Creek.JPG": {
    width: 1280,
    height: 960,
  },
  "Hastings_Street_Noosa_Heads,_Queensland.jpg": {
    width: 1280,
    height: 960,
  },
  "Noosa_Beach,_Noosa_Heads,_Queensland,_2022.jpg": {
    width: 1280,
    height: 960,
  },
  "Noosa_Heads_(23720155369).jpg": {
    width: 1280,
    height: 960,
  },
  "Noosa_Ferry_outside_Sofitel_Noosa_Pacific_Resort,_Noosa_Heads,_Queensland.jpg": {
    width: 1280,
    height: 960,
  },
  "Noosa_Heads_(134205593).jpeg": {
    width: 1280,
    height: 960,
  },
  /* ── Noosa National Park ─────────────────────────────────────────────── */
  "Noosa_head-raffi_kojian-CIMG6549.JPG": {
    width: 1280,
    height: 960,
  },
  "Noosa_Heads_beach_on_Christmas_Day_2015_01.jpeg": {
    width: 1280,
    height: 960,
  },
  "Dog_beach_at_Noosa_Botanic_Gardens.jpg": {
    width: 1280,
    height: 960,
  },
  /* ── Accommodation ──────────────────────────────────────────────────── */
  "French_Quarter_resort,_Noosa_Heads.jpg": {
    width: 1280,
    height: 1707,
  },
  "Maison_Noosa_Resort.jpg": {
    width: 1280,
    height: 1707,
  },
  "Holiday_resort_on_Noosa_Heads’_main_beach,_Queensland.jpg": {
    width: 1280,
    height: 912,
  },
  "Noosa_Harbour_Resort.jpg": {
    width: 1280,
    height: 960,
  },
  /* ── Things to do ───────────────────────────────────────────────────── */
  "Aromas_Latte_art,_Noosa_Heads,_Queensland.jpg": {
    width: 1280,
    height: 960,
  },
  "Noosa_farmers_market.jpg": {
    width: 1280,
    height: 960,
  },
  /* ── Fishing reports ────────────────────────────────────────────────── */
  "Noosa_Heads_beach_in_January_2015.JPG": {
    width: 1280,
    height: 960,
  },
  "Noosa_Heads_beach_on_Christmas_Day_2015_05.jpeg": {
    width: 1280,
    height: 960,
  },
  "Artis_building_a_sand_castle_at_Noosa_Heads_beach,_Queensland_in_November_2016.jpg": {
    width: 1280,
    height: 960,
  },
  "Newlyweds_at_Noosa_Heads_Main_Beach_02.2017,_01.jpg": {
    width: 1280,
    height: 960,
  },
  /* ── Travel & transport ─────────────────────────────────────────────── */
  "Mobile_coffee_van_in_Australia.jpg": {
    width: 1280,
    height: 960,
  },
  "Camper_Wohnmobil_Australien_(23979876582).jpg": {
    width: 1280,
    height: 960,
  },
};

/**
 * Resolve the measured intrinsic dimensions for a Wikimedia thumbnail URL.
 *
 * Throws if the file has not been measured, so a swapped photo fails the
 * build rather than silently reserving a wrong box.
 */
export function figureDimensions(url: string): PhotoDimensions {
  const last = decodeURIComponent(url.split("/").pop() ?? "");
  // Wikimedia thumbnail URLs end in "<width>px-<file name>".
  const file = last.replace(/^\d+px-/, "");
  const found = DIMENSIONS_BY_FILE[file];
  if (!found) {
    throw new Error(
      "No measured dimensions for \"" + file + "\". Measure the image and " +
        "add it to DIMENSIONS_BY_FILE in src/components/ui/v2/photoDimensions.ts.",
    );
  }
  return found;
}
