"use client";

/**
 * <PhotoImage /> — a photograph that cannot render as an empty box.
 *
 * MSN-3200 rework, D1 (Victor, round 1): when the upstream Wikimedia host
 * answered 429 to the image optimiser's cold-cache burst, next/image had no
 * fallback and the visitor was shown a grey rectangle with a broken-image
 * icon and the alt text spilling out of the frame.
 *
 * So this component degrades in three steps instead of failing:
 *   1. the optimised image, with the responsive srcset it always had;
 *   2. on error, the same photograph served straight from the upstream host,
 *      unoptimised — a different request path and a different client, so a
 *      rate-limited optimiser response does not lose the picture;
 *   3. on a second error, a typographic panel carrying the caption.
 *
 * It never renders an empty grey box, and never a broken-image icon.
 */

import Image from "next/image";
import { useState } from "react";

export interface PhotoImageProps {
  /** The photograph URL — a Wikimedia Commons thumbnail. */
  src: string;
  /** Alt text. Also the typographic fallback when the picture cannot load. */
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Serve straight from the source, bypassing the optimiser entirely. */
  unoptimized?: boolean;
  /** Text shown in the typographic fallback. Defaults to the alt text. */
  fallbackLabel?: string;
}

type Stage = "optimised" | "direct" | "typographic";

export function PhotoImage({
  src,
  alt,
  sizes,
  priority = false,
  className,
  unoptimized = false,
  fallbackLabel,
}: PhotoImageProps) {
  const [stage, setStage] = useState<Stage>(
    unoptimized ? "direct" : "optimised",
  );

  if (stage === "typographic") {
    return (
      <div className="v3-photo__fallback" role="img" aria-label={alt}>
        <span className="v3-photo__fallback-text">{fallbackLabel ?? alt}</span>
      </div>
    );
  }

  const direct = stage === "direct";

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
      unoptimized={direct || unoptimized}
      onError={() => setStage(direct ? "typographic" : "direct")}
    />
  );
}
