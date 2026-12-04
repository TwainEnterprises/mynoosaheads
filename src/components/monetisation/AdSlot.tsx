"use client";

/**
 * <AdSlot /> — one advertising position.
 *
 * Contract:
 *   <AdSlot slot="home-leaderboard" />
 *   props: { slot: AdSlotName; className?: string; label?: string;
 *            reserveWhenDisabled?: boolean }
 *
 * Behaviour
 *   - Live: NEXT_PUBLIC_ADSENSE_CLIENT_ID is valid AND this slot has an
 *     ad-unit id in NEXT_PUBLIC_ADSENSE_SLOTS. Renders a labelled container
 *     whose height is reserved from AD_SLOTS before any request is made (no
 *     CLS), plus the AdSense <ins>. The ad request is queued lazily, the
 *     first time the slot comes near the viewport.
 *   - Not configured: renders NOTHING. An empty box labelled "Advertisement"
 *     on a site that carries no advertising is a visible defect and reads as
 *     a broken page, so the slot collapses instead. Pass
 *     `reserveWhenDisabled` if a page genuinely needs the space held open
 *     before advertising is switched on; even then it is a line of text, not
 *     an empty frame.
 *
 * The label is always visible: an advertisement must never be mistaken for
 * something we wrote.
 *
 * Server-safe: nothing touches `window` during render; the ad queue is only
 * touched inside an effect.
 */

import { useEffect, useRef } from "react";

import { AD_SLOTS, ADSENSE_CLIENT_ID, type AdSlotName } from "@/data/monetisation";
import {
  getAdClientId,
  getAdSlotId,
  pushAdSlot,
  whenAdSlotNearViewport,
} from "../../lib/ads";

export interface AdSlotProps {
  slot: AdSlotName;
  className?: string;
  /** Overrides the slot's default visible label. Never hidden. */
  label?: string;
  /**
   * Keep the labelled, reserved space even when advertising is not
   * configured. Off by default.
   */
  reserveWhenDisabled?: boolean;
}

/** Height of the visible "Advertisement" label row, in px. */
const LABEL_HEIGHT = 28;

export function AdSlot({
  slot,
  className = "",
  label,
  reserveWhenDisabled = false,
}: AdSlotProps) {
  const cfg = AD_SLOTS[slot];
  const insRef = useRef<HTMLModElement | null>(null);
  const pushedRef = useRef(false);

  const clientId = getAdClientId();
  const slotId = getAdSlotId(slot);
  const live = Boolean(cfg) && clientId !== "" && slotId !== "";

  useEffect(() => {
    if (live) return;
    if (process.env.NODE_ENV !== "production" && clientId && !slotId) {
      // eslint-disable-next-line no-console
      console.warn(
        `[advertising] A publisher id is set but slot "${slot}" has no ad-unit id in NEXT_PUBLIC_ADSENSE_SLOTS — the slot renders nothing.`,
      );
    }
  }, [live, clientId, slotId, slot]);

  useEffect(() => {
    if (!live) return;
    const element = insRef.current;
    if (!element) return;

    return whenAdSlotNearViewport(element, () => {
      // React StrictMode runs effects twice; one <ins> gets one request.
      if (pushedRef.current) return;
      pushedRef.current = true;
      pushAdSlot();
    });
  }, [live, clientId, slotId]);

  if (!cfg) return null;
  if (!live && !reserveWhenDisabled) return null;

  const visibleLabel = label ?? cfg.label;
  const reservedHeight = Math.max(0, cfg.minHeight - LABEL_HEIGHT);

  return (
    <aside
      className={[
        "v3-ad flex flex-col justify-start",
        cfg.maxWidth ? "mx-auto w-full" : "w-full",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-label={visibleLabel}
      data-ad-slot={slot}
      data-ad-state={live ? "live" : "reserved"}
      style={{
        minHeight: cfg.minHeight,
        maxWidth: cfg.maxWidth ? `${cfg.maxWidth}px` : undefined,
      }}
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-500">
        {visibleLabel}
      </p>
      {live ? (
        <ins
          ref={insRef}
          className="adsbygoogle mt-2 block w-full"
          style={{ display: "block", minHeight: reservedHeight }}
          data-ad-client={clientId}
          data-ad-slot={slotId}
          data-ad-format={cfg.adsenseFormat ?? "auto"}
          data-full-width-responsive="true"
        />
      ) : (
        <p className="mt-2 text-caption text-ink-500">
          This space is held for an advertisement.
        </p>
      )}
    </aside>
  );
}

/**
 * Kept for contract compatibility with the original stub. Prefer
 * getAdClientId() from src/lib/ads.ts, which validates the format.
 */
export const adClientId = ADSENSE_CLIENT_ID;
