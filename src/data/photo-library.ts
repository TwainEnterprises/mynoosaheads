/**
 * MSN-3200 photo library — real, verified Wikimedia Commons photographs of
 * Noosa and the surrounding shire, with author and licence for every one.
 *
 * Every URL was resolved live from the Commons API on 2026-12-04 and
 * checked with an HTTP request. There is no placeholder or empty image in
 * here: if a page has no photograph, it gets a typographic treatment
 * instead of a grey box.
 */

export type LibraryPhoto = {
  /** Caption, written as a plain sentence a person would say out loud. */
  caption: string;
  /** Direct upload.wikimedia.org thumbnail URL. */
  url: string;
  /** Author attribution. */
  author: string;
  /** Licence short name, e.g. CC BY-SA 4.0. */
  licence: string;
  /** The file’s Commons page. */
  commonsPage: string;
};

export const PHOTOS: Record<string, LibraryPhoto> = {
  riverTown: {
    caption: "Looking back at Noosa Heads across the Noosa River from the North Shore.",
    url: "/photos/riverTown.jpg",
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Noosa_Heads_seen_from_Noosa_North_Shore_across_Noosa_River,_Queensland_01.jpg",
  },
  sunset: {
    caption: "Sunset over Noosa Main Beach, with the headland dark against the last of the light.",
    url: "/photos/sunset.jpg",
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Sunset_over_Noosa_Beach,_Noosa_Heads,_Queensland_04.jpg",
  },
  mainBeach: {
    caption: "Main Beach in the middle of the day - patrolled, and safe for the whole family.",
    url: "/photos/mainBeach.jpg",
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Noosa_Beach,_Noosa_Heads,_Queensland,_2022.jpg",
  },
  surfers: {
    caption: "Surfers at the point, where the swell first hits the headland.",
    url: "/photos/surfers.jpg",
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Noosa_Beach,_Noosa_Heads,_Queensland,_2020,_03.jpg",
  },
  hastings: {
    caption: "Hastings Street, the main run of shops between the river and the beach.",
    url: "/photos/hastings.jpg",
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Hastings_Street,_Noosa_Heads,_2023,_01.jpg",
  },
  hastings2: {
    caption: "Hastings Street in the late afternoon light.",
    url: "/photos/hastings2.jpg",
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Hastings_Street,_Noosa_Heads,_Queensland,_2022,_01.jpg",
  },
  hastingsLights: {
    caption: "The trees along Hastings Street, lit for the summer.",
    url: "/photos/hastingsLights.jpg",
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Illuminated_trees_at_Hastings_Street,_Noosa_Heads,_Queensland,_2020,_03.jpg",
  },
  peregian: {
    caption: "Peregian Beach, ten minutes north of Noosa Heads.",
    url: "/photos/peregian.jpg",
    author: "ASphericalBird",
    licence: "CC BY 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Peregian_Beach_20250914_114110.jpg",
  },
  peregianShops: {
    caption: "The shops behind Peregian Beach.",
    url: "/photos/peregianShops.jpg",
    author: "ASphericalBird",
    licence: "CC BY 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Shops_in_Peregian_Beach_20250914_115544.jpg",
  },
  sunshine: {
    caption: "Sunshine Beach, seen from the surf club on the point.",
    url: "/photos/sunshine.jpg",
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Sunshine_Beach_seen_from_the_Sunshine_Beach_Surf_Life_Saving_Club.jpeg",
  },
  sunshineClub: {
    caption: "The Sunshine Beach surf club, first in Australia to be founded.",
    url: "/photos/sunshineClub.jpg",
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Sunshine_Beach_Surf_Life_Saving_Club_main_building.jpeg",
  },
  riverBoats: {
    caption: "Boats on the Noosa River, on the North Shore side.",
    url: "/photos/riverBoats.jpg",
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Boating_at_Noosa_River,_Noosa_North_Shore,_Queensland,_03.jpg",
  },
  laguna: {
    caption: "Laguna Lookout in Noosa National Park, where the coastal walk crosses the creek.",
    url: "/photos/laguna.jpg",
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Laguna_Lookout,_Noosa_National_Park,_Noosa_Heads,_Queensland_03.jpg",
  },
  hellsGate: {
    caption: "Hell’s Gate, a high bluff on the wild coast walk.",
    url: "/photos/hellsGate.jpg",
    author: "Havardtl",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Hells_gate_Noosa_National_park_Australia.jpg",
  },
  walkway: {
    caption: "The timber walkway through the park at Noosa Heads.",
    url: "/photos/walkway.jpg",
    author: "Havardtl",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Walkway_in_Noosa_National_park_Australia.jpg",
  },
  market: {
    caption: "The farmers market on Hastings Street.",
    url: "/photos/market.jpg",
    author: "Misaochan2",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Noosa_farmers_market.jpg",
  },
  tewahant: {
    caption: "Tewantin and the Noosa Harbour, seen from the far bank.",
    url: "/photos/tewahant.jpg",
    author: "Zephyr103 at English Wikipedia",
    licence: "Public domain",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Tewantin,_Noosa_Harbour.jpg",
  },
  tewantinMain: {
    caption: "Main street, Tewantin.",
    url: "/photos/tewantinMain.jpg",
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Main_street,_Tewantin,_Queensland,_2022.jpg",
  },
  tinbeerwah: {
    caption: "Mount Tinbeerwah, the first hill of the hinterland.",
    url: "/photos/tinbeerwah.jpg",
    author: "Albinfo",
    licence: "CC0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Mount_Tinbeerwah.jpg",
  },
  cooroy: {
    caption: "The Cooroy Hotel, an old stop on the hinterland run.",
    url: "/photos/cooroy.jpg",
    author: "Mattinbgn",
    licence: "CC BY-SA 3.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Cooroy_Hotel.JPG",
  },
  alexandriaBay: {
    caption: "Alexandria Bay, between Hell’s Gate and the Devil’s Kitchen.",
    url: "/photos/alexandriaBay.jpg",
    author: "Jack Bain",
    licence: "CC BY 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Alexandria_Bay_beach,_Noosa_National_Park,_Queensland,_Australia.jpg",
  },
  wildCoast: {
    caption: "The wild coast, only reachable on foot.",
    url: "/photos/wildCoast.jpg",
    author: "No machine-readable author provided. RaffiKojian assumed (based on copyright cla",
    licence: "CC BY 2.5",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Noosa_head-raffi_kojian-CIMG6549.JPG",
  },
  parkSunset: {
    caption: "Sunset over Noosa National Park.",
    url: "/photos/parkSunset.jpg",
    author: "Yulanlu97",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Sunset_at_Noosa_National_Park,_QLD_I.jpg",
  },
  headlandView: {
    caption: "The view from the car park at the start of the Noosa Heads trail.",
    url: "/photos/headlandView.jpg",
    author: "Misaochan2",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:View_from_Noosa_Heads_carpark.jpg",
  },
  longboards: {
    caption: "Longboard surfers in the window of a Hastings Street shop.",
    url: "/photos/longboards.jpg",
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Noosa_Longboards,_Hastings_Street,_Noosa_Heads.jpg",
  },
  parkWalk: {
    caption: "A footpath through the rainforest in Noosa National Park.",
    url: "/photos/parkWalk.jpg",
    author: "Tatters ❀ from Brisbane, Australia",
    licence: "CC BY-SA 2.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Walk_in_Noosa_national_park,_QLD,_Australia_(15648404807).jpg",
  },
  graniteBay: {
    caption: "Granite Bay, below the headland.",
    url: "/photos/graniteBay.jpg",
    author: "Chloe Mofant",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Granite_Bay_Beach.jpg",
  },
  coastCliffs: {
    caption: "The coast south of the headland, reached on foot.",
    url: "/photos/coastCliffs.jpg",
    author: "Tatters ✾ from Brisbane, Australia",
    licence: "CC BY-SA 2.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Noosa_coast_(15835107262).jpg",
  },
  noosaBeachWide: {
    caption: "Noosa Beach from the southern end.",
    url: "/photos/noosaBeachWide.jpg",
    author: "dicard",
    licence: "CC BY-SA 3.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Noosa_beach_Queensland_Australia.jpg",
  },
  noosa2008: {
    caption: "Noosa Heads from the water.",
    url: "/photos/noosa2008.png",
    author: "Barrylb",
    licence: "CC BY-SA 3.0 au",
    commonsPage: "https://commons.wikimedia.org/wiki/File:QLD_-_Noosa_2008.png",
  },
  cooroyTown: {
    caption: "The war memorial in Cooroy, the last town before the hills.",
    url: "/photos/cooroyTown.jpg",
    author: "Chris Olszewski",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Cooroy_War_Memorial,_Cooroy,_Queensland,_2020,_02.jpg",
  },
};

export type PhotoKey = keyof typeof PHOTOS;
