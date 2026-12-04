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
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Noosa_Heads_seen_from_Noosa_North_Shore_across_Noosa_River%2C_Queensland_01.jpg/1280px-Noosa_Heads_seen_from_Noosa_North_Shore_across_Noosa_River%2C_Queensland_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Noosa_Heads_seen_from_Noosa_North_Shore_across_Noosa_River,_Queensland_01.jpg",
  },
  sunset: {
    caption: "Sunset over Noosa Main Beach, with the headland dark against the last of the light.",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Sunset_over_Noosa_Beach%2C_Noosa_Heads%2C_Queensland_04.jpg/1280px-Sunset_over_Noosa_Beach%2C_Noosa_Heads%2C_Queensland_04.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Sunset_over_Noosa_Beach,_Noosa_Heads,_Queensland_04.jpg",
  },
  mainBeach: {
    caption: "Main Beach in the middle of the day - patrolled, and safe for the whole family.",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Noosa_Beach%2C_Noosa_Heads%2C_Queensland%2C_2022.jpg/1280px-Noosa_Beach%2C_Noosa_Heads%2C_Queensland%2C_2022.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Noosa_Beach,_Noosa_Heads,_Queensland,_2022.jpg",
  },
  surfers: {
    caption: "Surfers at the point, where the swell first hits the headland.",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Noosa_Beach%2C_Noosa_Heads%2C_Queensland%2C_2020%2C_03.jpg/1280px-Noosa_Beach%2C_Noosa_Heads%2C_Queensland%2C_2020%2C_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Noosa_Beach,_Noosa_Heads,_Queensland,_2020,_03.jpg",
  },
  hastings: {
    caption: "Hastings Street, the main run of shops between the river and the beach.",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Hastings_Street%2C_Noosa_Heads%2C_2023%2C_01.jpg/1280px-Hastings_Street%2C_Noosa_Heads%2C_2023%2C_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Hastings_Street,_Noosa_Heads,_2023,_01.jpg",
  },
  hastings2: {
    caption: "Hastings Street in the late afternoon light.",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Hastings_Street%2C_Noosa_Heads%2C_Queensland%2C_2022%2C_01.jpg/1280px-Hastings_Street%2C_Noosa_Heads%2C_Queensland%2C_2022%2C_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Hastings_Street,_Noosa_Heads,_Queensland,_2022,_01.jpg",
  },
  hastingsLights: {
    caption: "The trees along Hastings Street, lit for the summer.",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Illuminated_trees_at_Hastings_Street%2C_Noosa_Heads%2C_Queensland%2C_2020%2C_03.jpg/1280px-Illuminated_trees_at_Hastings_Street%2C_Noosa_Heads%2C_Queensland%2C_2020%2C_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Illuminated_trees_at_Hastings_Street,_Noosa_Heads,_Queensland,_2020,_03.jpg",
  },
  peregian: {
    caption: "Peregian Beach, ten minutes north of Noosa Heads.",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Peregian_Beach_20250914_114110.jpg/1280px-Peregian_Beach_20250914_114110.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    author: "ASphericalBird",
    licence: "CC BY 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Peregian_Beach_20250914_114110.jpg",
  },
  peregianShops: {
    caption: "The shops behind Peregian Beach.",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Shops_in_Peregian_Beach_20250914_115544.jpg/1280px-Shops_in_Peregian_Beach_20250914_115544.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    author: "ASphericalBird",
    licence: "CC BY 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Shops_in_Peregian_Beach_20250914_115544.jpg",
  },
  sunshine: {
    caption: "Sunshine Beach, seen from the surf club on the point.",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Sunshine_Beach_seen_from_the_Sunshine_Beach_Surf_Life_Saving_Club.jpeg/1280px-Sunshine_Beach_seen_from_the_Sunshine_Beach_Surf_Life_Saving_Club.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Sunshine_Beach_seen_from_the_Sunshine_Beach_Surf_Life_Saving_Club.jpeg",
  },
  sunshineClub: {
    caption: "The Sunshine Beach surf club, first in Australia to be founded.",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Sunshine_Beach_Surf_Life_Saving_Club_main_building.jpeg/1280px-Sunshine_Beach_Surf_Life_Saving_Club_main_building.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Sunshine_Beach_Surf_Life_Saving_Club_main_building.jpeg",
  },
  riverBoats: {
    caption: "Boats on the Noosa River, on the North Shore side.",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Boating_at_Noosa_River%2C_Noosa_North_Shore%2C_Queensland%2C_03.jpg/1280px-Boating_at_Noosa_River%2C_Noosa_North_Shore%2C_Queensland%2C_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Boating_at_Noosa_River,_Noosa_North_Shore,_Queensland,_03.jpg",
  },
  laguna: {
    caption: "Laguna Lookout in Noosa National Park, where the coastal walk crosses the creek.",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Laguna_Lookout%2C_Noosa_National_Park%2C_Noosa_Heads%2C_Queensland_03.jpg/1280px-Laguna_Lookout%2C_Noosa_National_Park%2C_Noosa_Heads%2C_Queensland_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Laguna_Lookout,_Noosa_National_Park,_Noosa_Heads,_Queensland_03.jpg",
  },
  hellsGate: {
    caption: "Hell’s Gate, a high bluff on the wild coast walk.",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Hells_gate_Noosa_National_park_Australia.jpg/1280px-Hells_gate_Noosa_National_park_Australia.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    author: "Havardtl",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Hells_gate_Noosa_National_park_Australia.jpg",
  },
  walkway: {
    caption: "The timber walkway through the park at Noosa Heads.",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Walkway_in_Noosa_National_park_Australia.jpg/1280px-Walkway_in_Noosa_National_park_Australia.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    author: "Havardtl",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Walkway_in_Noosa_National_park_Australia.jpg",
  },
  market: {
    caption: "The farmers market on Hastings Street.",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Noosa_farmers_market.jpg/1280px-Noosa_farmers_market.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    author: "Misaochan2",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Noosa_farmers_market.jpg",
  },
  tewahant: {
    caption: "Tewantin and the Noosa Harbour, seen from the far bank.",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Tewantin%2C_Noosa_Harbour.jpg/1280px-Tewantin%2C_Noosa_Harbour.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    author: "Zephyr103 at English Wikipedia",
    licence: "Public domain",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Tewantin,_Noosa_Harbour.jpg",
  },
  tewantinMain: {
    caption: "Main street, Tewantin.",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Main_street%2C_Tewantin%2C_Queensland%2C_2022.jpg/1280px-Main_street%2C_Tewantin%2C_Queensland%2C_2022.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    author: "Kgbo",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Main_street,_Tewantin,_Queensland,_2022.jpg",
  },
  tinbeerwah: {
    caption: "Mount Tinbeerwah, the first hill of the hinterland.",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Mount_Tinbeerwah.jpg/1280px-Mount_Tinbeerwah.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    author: "Albinfo",
    licence: "CC0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Mount_Tinbeerwah.jpg",
  },
  cooroy: {
    caption: "The Cooroy Hotel, an old stop on the hinterland run.",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Cooroy_Hotel.JPG/1280px-Cooroy_Hotel.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    author: "Mattinbgn",
    licence: "CC BY-SA 3.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Cooroy_Hotel.JPG",
  },
  alexandriaBay: {
    caption: "Alexandria Bay, between Hell’s Gate and the Devil’s Kitchen.",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Alexandria_Bay_beach%2C_Noosa_National_Park%2C_Queensland%2C_Australia.jpg/1280px-Alexandria_Bay_beach%2C_Noosa_National_Park%2C_Queensland%2C_Australia.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    author: "Jack Bain",
    licence: "CC BY 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Alexandria_Bay_beach,_Noosa_National_Park,_Queensland,_Australia.jpg",
  },
  wildCoast: {
    caption: "The wild coast, only reachable on foot.",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Noosa_head-raffi_kojian-CIMG6549.JPG/1280px-Noosa_head-raffi_kojian-CIMG6549.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    author: "No machine-readable author provided. RaffiKojian assumed (based on copyright cla",
    licence: "CC BY 2.5",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Noosa_head-raffi_kojian-CIMG6549.JPG",
  },
  parkSunset: {
    caption: "Sunset over Noosa National Park.",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Sunset_at_Noosa_National_Park%2C_QLD_I.jpg/1280px-Sunset_at_Noosa_National_Park%2C_QLD_I.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    author: "Yulanlu97",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:Sunset_at_Noosa_National_Park,_QLD_I.jpg",
  },
  headlandView: {
    caption: "The view from the car park at the start of the Noosa Heads trail.",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/View_from_Noosa_Heads_carpark.jpg/1280px-View_from_Noosa_Heads_carpark.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    author: "Misaochan2",
    licence: "CC BY-SA 4.0",
    commonsPage: "https://commons.wikimedia.org/wiki/File:View_from_Noosa_Heads_carpark.jpg",
  },
};

export type PhotoKey = keyof typeof PHOTOS;
