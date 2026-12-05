/**
 * A horizontal run of photographs, scrolling on a phone. Used where a page
 * wants to show a place rather than describe it.
 */
import { PhotoImage } from "./PhotoImage";
import type { LibraryPhoto } from "@/data/photo-library";
import "./v3-gallery.css";

export interface PhotoStripProps {
  photos: LibraryPhoto[];
  /** Shown above the run of pictures. */
  heading?: string;
  className?: string;
}

export function PhotoStrip({ photos, heading, className = "" }: PhotoStripProps) {
  if (!photos.length) return null;
  return (
    <section className={`v3-strip ${className}`}>
      {heading ? <h2 className="v3-strip__heading">{heading}</h2> : null}
      <div className="v3-strip__track">
        {photos.map((photo) => (
          <figure key={photo.url} className="v3-strip__item">
            <PhotoImage
              src={photo.url}
              alt={photo.caption}
              sizes="(max-width: 720px) 70vw, 22rem"
              className="v3-strip__img"
            />
            <figcaption className="v3-strip__caption">{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
