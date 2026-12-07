/**
 * ImageGrid — a grid of photographs with captions.
 *
 * One aspect ratio for the whole grid, always: mixing ratios inside a grid is
 * the thing that makes a page look like a template.
 */

import { Photo } from "./Photo";
import type { LibraryPhoto, PhotoRatio } from "./types";

export type ImageGridProps = {
  photos: LibraryPhoto[];
  columns?: 2 | 3 | 4;
  ratio?: PhotoRatio;
  /** The card hover zoom. */
  zoom?: boolean;
  className?: string;
};

export function ImageGrid({
  photos,
  columns = 3,
  ratio = "card",
  zoom = false,
  className,
}: ImageGridProps) {
  return (
    <ul
      className={className ? `image-grid image-grid--${columns} ${className}` : `image-grid image-grid--${columns}`}
    >
      {photos.map((photo, index) => (
        <li key={`${photo.commonsPage}-${index}`}>
          <Photo photo={photo} ratio={ratio} zoom={zoom} />
        </li>
      ))}
    </ul>
  );
}
