import Image from "next/image";
import type { LibraryPhoto } from "@/data/photo-index";

export type PhotoRatio = "wide" | "photo" | "square" | "portrait" | "tall";

const RATIOS: Record<PhotoRatio, string> = {
  wide: "16 / 9",
  photo: "4 / 3",
  square: "1 / 1",
  portrait: "3 / 4",
  tall: "2 / 3",
};

export interface PhotoProps {
  photo: LibraryPhoto;
  ratio?: PhotoRatio;
  sizes?: string;
  priority?: boolean;
  /** Show the caption and credit under the picture. */
  credit?: boolean;
  className?: string;
}

/**
 * A photograph with its caption and credit.
 *
 * The caption is the picture's voice, so it is always the one in the library.
 * Nothing is written here.
 */
export function Photo({
  photo,
  ratio = "photo",
  sizes = "(max-width: 900px) 100vw, 40vw",
  priority = false,
  credit = true,
  className = "",
}: PhotoProps) {
  return (
    <figure className={`s-shot ${className}`}>
      <div className="s-photo" style={{ aspectRatio: RATIOS[ratio] }}>
        <Image
          src={photo.url}
          alt={photo.caption}
          fill
          sizes={sizes}
          priority={priority}
          style={{ objectFit: "cover" }}
        />
      </div>
      {credit ? (
        <figcaption className="s-shot__cap">
          {photo.caption}{" "}
          <span className="s-shot__credit">
            Photo: {photo.author} / Wikimedia Commons — {photo.licence}
          </span>
        </figcaption>
      ) : null}
    </figure>
  );
}
