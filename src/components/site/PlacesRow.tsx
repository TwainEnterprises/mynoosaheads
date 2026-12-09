import Image from "next/image";
import Link from "next/link";

import type { LibraryPhoto } from "@/data/photo-index";

export interface PlaceCard {
  slug: string;
  name: string;
  line: string;
  photo: LibraryPhoto;
}

/** A row of places: a picture, a name, and one line about it. */
export function PlacesRow({ places }: { places: PlaceCard[] }) {
  return (
    <div className="s-places">
      {places.map((place) => (
        <Link key={place.slug} href={`/destinations/${place.slug}`} className="s-place">
          <span className="s-photo" style={{ aspectRatio: "3 / 4", display: "block" }}>
            <Image
              src={place.photo.url}
              alt={place.photo.caption}
              fill
              sizes="(max-width: 900px) 33vw, 16vw"
              style={{ objectFit: "cover" }}
            />
          </span>
          <span className="s-place__name">{place.name}</span>
          <span className="s-place__line">{place.line}</span>
          <span className="s-place__credit">
            Photo: {place.photo.author} / Wikimedia Commons — {place.photo.licence}
          </span>
        </Link>
      ))}
    </div>
  );
}
