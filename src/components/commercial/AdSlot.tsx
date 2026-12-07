"use client";

/**
 * AdSlot — a reserved display unit that renders nothing when advertising is
 * off.
 *
 * Advertising stays off until NEXT_PUBLIC_ADSENSE_CLIENT_ID is set, so on a
 * default build this component returns null: no container, no label, no
 * empty box, and the privacy page stays true. The slot only appears when a
 * publisher id and a slot id are both configured.
 *
 * When it is live it reserves the height of the largest size it can serve
 * before the request goes out, so a slot that never fills leaves the same
 * space as a slot that does (C-13). The label is one of the two words
 * AdSense permits and nothing else (L-9), it sits under no editorial
 * heading (L-10), and nothing points at it (L-12).
 */

import { useEffect, useRef } from "react";

import {
  AD_SLOTS,
  getAdClientId,
  getAdSlotId,
  isAdSlotLive,
  pushAdSlot,
  whenAdSlotNearViewport,
  type AdSlotName,
} from "@/data/commercial";

import { CommercialLabel } from "./Disclosure";
import { commercialStyles as s } from "./styles";

export type AdSlotProps = {
  slot: AdSlotName;
  className?: string;
};

export function AdSlot({ slot, className }: AdSlotProps) {
  const spec = AD_SLOTS[slot];
  const live = isAdSlotLive(slot);
  const unitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!live) return;
    const element = unitRef.current;
    if (!element) return;
    return whenAdSlotNearViewport(element, () => pushAdSlot());
  }, [live]);

  if (!live) return null;

  const clientId = getAdClientId();
  const slotId = getAdSlotId(slot);

  return (
    <aside
      className={className}
      aria-label={spec.label}
      style={s.adWrapper}
      data-ad-slot-name={slot}
    >
      <CommercialLabel>{spec.label}</CommercialLabel>
      <div
        ref={unitRef}
        style={{
          ...s.adUnit,
          maxWidth: `${spec.desktop.width}px`,
          minHeight: `${spec.desktop.height}px`,
        }}
      >
        <ins
          className="adsbygoogle"
          style={{ display: "block", width: "100%", minHeight: `${spec.desktop.height}px` }}
          data-ad-client={clientId}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
}
