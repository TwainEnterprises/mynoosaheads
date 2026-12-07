/**
 * The disclosure primitives every commercial surface is built from.
 *
 * The label and the sentence are separate elements on purpose: the ACCC
 * test is the overall impression of the page, and a label that can be
 * scrolled away from the thing it labels is not a disclosure.
 */

import type { ReactNode } from "react";

import { POLICY, type CommercialLabel } from "@/data/commercial";

import { commercialStyles as s } from "./styles";

/**
 * CommercialLabel — the closed vocabulary, rendered inside the block's own
 * bounding box on the same baseline as the name it labels (Rule 1).
 */
export function CommercialLabel({ children }: { children: CommercialLabel | string }) {
  return <p style={s.label}>{children}</p>;
}

/**
 * Disclosure — one sentence, inside the block, within 24px of the link it
 * describes, never smaller than 13px, and never behind a click (L-1 to L-6).
 */
export function Disclosure({ children }: { children: ReactNode }) {
  return <p style={s.disclosure}>{children}</p>;
}

/**
 * PolicyLink — the trace from a block back to the policy that governs it.
 * A disclosure that cannot be traced to a policy fails the overall-impression
 * test (L-13).
 */
export function PolicyLink() {
  return (
    <p style={s.disclosure}>
      <a className="link" href={POLICY.advertising.href}>
        {POLICY.advertising.label}
      </a>
    </p>
  );
}
