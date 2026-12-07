"use client";

/**
 * PhotoStrip — a horizontal run of photographs, user-controlled.
 *
 * Autoplay is off. The arrows and the dots move the track; the track is also
 * scrollable, so the strip works with a trackpad, a keyboard and no
 * JavaScript at all. Every slide carries its caption and its credit.
 */

import { useCallback, useEffect, useRef, useState } from "react";

import { Photo } from "./Photo";
import type { LibraryPhoto, PhotoRatio } from "./types";

export type PhotoStripProps = {
  photos: LibraryPhoto[];
  ratio?: PhotoRatio;
  /** The label above the run. */
  label?: string;
  className?: string;
};

export function PhotoStrip({
  photos,
  ratio = "photo",
  label,
  className,
}: PhotoStripProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.children[0] as HTMLElement | undefined;
    if (!slide) return;
    const step = slide.offsetWidth + 20;
    const current = Math.round(track.scrollLeft / step);
    setIndex(Math.min(Math.max(current, 0), photos.length - 1));
    setAtStart(track.scrollLeft <= 4);
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 4);
  }, [photos.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    sync();
    track.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      track.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [sync]);

  const goTo = useCallback(
    (next: number) => {
      const track = trackRef.current;
      if (!track) return;
      const slide = track.children[0] as HTMLElement | undefined;
      if (!slide) return;
      const target = Math.min(Math.max(next, 0), photos.length - 1);
      track.scrollTo({
        left: target * (slide.offsetWidth + 20),
        behavior: "smooth",
      });
      setIndex(target);
    },
    [photos.length],
  );

  return (
    <div className={className ? `strip ${className}` : "strip"}>
      <div className="strip__head">
        {label ? <p className="kicker type-l1">{label}</p> : <span />}
        <div className="strip__controls">
          <button
            type="button"
            className="strip__arrow"
            onClick={() => goTo(index - 1)}
            disabled={atStart}
            aria-label="Previous photograph"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path
                d="M14.5 5.5 8 12l6.5 6.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </button>
          <button
            type="button"
            className="strip__arrow"
            onClick={() => goTo(index + 1)}
            disabled={atEnd}
            aria-label="Next photograph"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path
                d="M9.5 5.5 16 12l-6.5 6.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </button>
        </div>
      </div>

      <div
        className="strip__track"
        ref={trackRef}
        tabIndex={0}
        role="group"
        aria-label={label ? `${label}: ${photos.length} photographs` : `${photos.length} photographs`}
      >
        {photos.map((photo, i) => (
          <div className="strip__slide" key={`${photo.commonsPage}-${i}`}>
            <Photo photo={photo} ratio={ratio} />
          </div>
        ))}
      </div>

      <div className="strip__dots">
        {photos.map((photo, i) => (
          <button
            type="button"
            key={`dot-${photo.commonsPage}-${i}`}
            className="strip__dot"
            aria-current={i === index ? "true" : "false"}
            aria-label={`Photograph ${i + 1} of ${photos.length}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </div>
  );
}
