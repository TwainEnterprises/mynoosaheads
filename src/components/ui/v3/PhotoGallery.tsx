/**
 * A grid of photographs with short captions.
 *
 * The reference site (visitnoosa.com.au) is photo-led: 60-80 images per page
 * and under a thousand words. This is how a page carries content without
 * carrying paragraphs.
 */
import { PhotoImage } from "./PhotoImage";
import type { LibraryPhoto } from "@/data/photo-library";
import "./v3-gallery.css";

export interface PhotoGalleryProps {
  photos: LibraryPhoto[];
  /** 2, 3 or 4 across on a desktop screen. */
  columns?: 2 | 3 | 4;
  /** Shape of each frame. */
  ratio?: "square" | "photo" | "portrait";
  /** Show the photographer and licence under each image. */
  showCredit?: boolean;
  /** Prioritise the first image (for above-the-fold galleries). */
  priority?: boolean;
  className?: string;
}

export function PhotoGallery({
  photos,
  columns = 3,
  ratio = "photo",
  showCredit = false,
  priority = false,
  className = "",
}: PhotoGalleryProps) {
  if (!photos.length) return null;
  return (
    <div
      className={`v3-gallery v3-gallery--${columns} v3-gallery--${ratio} ${className}`}
    >
      {photos.map((photo, i) => (
        <figure key={photo.url} className="v3-gallery__item">
          <div className="v3-gallery__frame">
            <PhotoImage
              src={photo.url}
              alt={photo.caption}
              sizes="(max-width: 720px) 50vw, 33vw"
              priority={priority && i === 0}
              className="v3-gallery__img"
            />
          </div>
          <figcaption className="v3-gallery__caption">
            {photo.caption}
            {showCredit ? (
              <span className="v3-gallery__credit">
                {" "}Photo: {photo.author} / Wikimedia Commons — {photo.licence}
              </span>
            ) : null}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
