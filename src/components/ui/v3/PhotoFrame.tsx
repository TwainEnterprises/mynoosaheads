/**
 * <PhotoFrame /> — a photograph and its credit line.
 *
 * There is no placeholder state on purpose: where a section has no
 * photograph it gets type instead of an empty box.
 */
import Image from "next/image";
import type { LibraryPhoto } from "@/data/photo-library";

export interface PhotoFrameProps {
  photo: LibraryPhoto;
  /** Crop shape. */
  ratio?: "wide" | "photo" | "square" | "portrait";
  /** Show the caption and credit under the image. */
  showCredit?: boolean;
  priority?: boolean;
  className?: string;
  sizes?: string;
}

export function PhotoFrame({
  photo,
  ratio = "wide",
  showCredit = true,
  priority = false,
  className = "",
  sizes = "(max-width: 768px) 100vw, 1200px",
}: PhotoFrameProps) {
  return (
    <figure className={`v3-photo v3-photo--${ratio} ${className}`}>
      <div className="v3-photo__frame">
        <Image
          src={photo.url}
          alt={photo.caption}
          fill
          sizes={sizes}
          priority={priority}
          className="v3-photo__img"
        />
      </div>
      {showCredit ? (
        <figcaption className="v3-photo__credit">
          {photo.caption}{" "}
          <span className="v3-photo__credit-meta">
            Photo: {photo.author} / Wikimedia Commons — {photo.licence}
          </span>
        </figcaption>
      ) : null}
    </figure>
  );
}
