import { Photo, type PhotoRatio } from "./Photo";
import type { LibraryPhoto } from "@/data/photo-index";

export interface PhotoGridProps {
  photos: LibraryPhoto[];
  columns?: 2 | 3 | 4;
  ratio?: PhotoRatio;
  sizes?: string;
  credit?: boolean;
  className?: string;
}

/** A grid of photographs, each with its caption and credit. */
export function PhotoGrid({
  photos,
  columns = 3,
  ratio = "square",
  sizes = "(max-width: 900px) 33vw, 24vw",
  credit = true,
  className = "",
}: PhotoGridProps) {
  return (
    <div className={`s-grid s-grid--${columns} ${className}`}>
      {photos.map((photo) => (
        <Photo
          key={photo.url}
          photo={photo}
          ratio={ratio}
          sizes={sizes}
          credit={credit}
        />
      ))}
    </div>
  );
}
