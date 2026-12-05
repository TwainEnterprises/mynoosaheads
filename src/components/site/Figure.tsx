/**
 * Figure — a photograph with a rewritten caption.
 *
 * The caption is the only thing that changes; the credit still comes from the
 * library record, because a rewritten caption never replaces an attribution.
 */

import { Photo, type PhotoProps } from "./Photo";

export type FigureProps = Omit<PhotoProps, "captionText"> & {
  caption?: string;
};

export function Figure({ caption, ...rest }: FigureProps) {
  return <Photo {...rest} captionText={caption} />;
}
