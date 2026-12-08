import { Photo, type PhotoRatio } from "./Photo";
import type { LibraryPhoto } from "@/data/photo-index";

/** A run of photographs with no words under them. */
export function PhotoStrip({
  photos,
  columns = 6,
  ratio = "square",
  sizes = "(max-width: 900px) 33vw, 16vw",
}: {
  photos: LibraryPhoto[];
  columns?: 4 | 6 | 8;
  ratio?: PhotoRatio;
  sizes?: string;
}) {
  return (
    <div className={`s-strip s-strip--${columns}`}>
      {photos.map((photo) => (
        <Photo key={photo.url} photo={photo} ratio={ratio} sizes={sizes} credit={false} />
      ))}
    </div>
  );
}
