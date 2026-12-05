"use client";

/**
 * Photo — an image, its caption and its credit, and never an empty box.
 *
 * The chain is: optimised (next/image) → the direct file → a typographic
 * panel. A photograph that will not load becomes a caption on paper rather
 * than a grey rectangle, and a caption is always present because the library
 * record carries one.
 *
 * Captions and credits come from the library record, so when the library is
 * updated the pages update with it. Nothing here writes caption text.
 */

import Image from "next/image";
import { useState } from "react";

import type { LibraryPhoto, PhotoRatio } from "./types";

export type PhotoProps = {
  photo: LibraryPhoto;
  /** One ratio per grid. */
  ratio?: PhotoRatio;
  /** The hero image, and only the hero image. */
  priority?: boolean;
  /** The credit line. On by default, because a credit is never optional. */
  credit?: boolean;
  /** The caption line. Off only on a hero. */
  caption?: boolean;
  /** A rewritten caption. The library caption is used when this is absent. */
  captionText?: string;
  /** Crop by focal point, 0–1. */
  focalX?: number;
  focalY?: number;
  sizes?: string;
  /** The card hover zoom. Never on a hero. */
  zoom?: boolean;
  className?: string;
};

const DEFAULT_SIZES: Record<PhotoRatio, string> = {
  wide: "(max-width: 1023px) 100vw, 856px",
  photo: "(max-width: 1023px) 82vw, 810px",
  card: "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 416px",
  square: "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 416px",
  portrait: "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 416px",
};

type Stage = "optimised" | "direct" | "panel";

export function PhotoCredit({
  photo,
  className,
}: {
  photo: LibraryPhoto;
  className?: string;
}) {
  return (
    <p className={className ? `figure-credit ${className}` : "figure-credit"}>
      <span className="type-c2">
        Photograph:{" "}
        <a href={photo.commonsPage} target="_blank" rel="noopener noreferrer">
          {photo.author}
        </a>
        , {photo.licence}
      </span>
    </p>
  );
}

export function Photo({
  photo,
  ratio = "card",
  priority = false,
  credit = true,
  caption = true,
  captionText,
  focalX = 0.5,
  focalY = 0.5,
  sizes,
  zoom = false,
  className,
}: PhotoProps) {
  const [stage, setStage] = useState<Stage>("optimised");

  const alt = photo.caption;
  const text = captionText ?? photo.caption;
  const resolvedSizes = sizes ?? DEFAULT_SIZES[ratio];
  const objectPosition = `${Math.round(focalX * 100)}% ${Math.round(focalY * 100)}%`;

  return (
    <figure className={className ? `figure ${className}` : "figure"}>
      <div
        className={`figure-frame figure-frame--${ratio}${
          zoom ? " figure-frame--zoom" : ""
        }`}
      >
        {stage === "panel" ? (
          <p className="photo-panel type-c1">{text}</p>
        ) : stage === "direct" ? (
          <Image
            src={photo.url}
            alt={alt}
            fill
            sizes={resolvedSizes}
            unoptimized
            style={{ objectPosition }}
            onError={() => setStage("panel")}
          />
        ) : (
          <Image
            src={photo.url}
            alt={alt}
            fill
            sizes={resolvedSizes}
            priority={priority}
            style={{ objectPosition }}
            onError={() => setStage("direct")}
          />
        )}
      </div>
      {caption || credit ? (
        <figcaption>
          {caption ? <p className="figure-caption type-c1">{text}</p> : null}
          {credit ? <PhotoCredit photo={photo} /> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
