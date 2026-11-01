/**
 * V2Callout — the general editorial note panel.
 *
 * MSN-3101. The v1 pages used two callout variants (`callout` and
 * `callout-rainforest`) for editorial asides such as "Skip the brochure"
 * and the cultural / conservation notice. V2SafetyCallout is reserved for
 * genuine safety warnings, so this component carries the non-safety notes
 * in the v2 panel language: white card with a gold left rail on light
 * surfaces, glass panel with a gold rail on dark surfaces.
 *
 * The copy is carried verbatim from the page it replaces.
 */

import type { ReactNode } from "react";

export type V2CalloutProps = {
  title: string;
  body: ReactNode;
  /** Render on a dark band (glass treatment). */
  onDark?: boolean;
};

export function V2Callout({ title, body, onDark = false }: V2CalloutProps) {
  const cls = onDark ? "v2-callout v2-callout--dark" : "v2-callout";
  return (
    <aside className={cls} role="note" aria-label={title}>
      <h3 className="v2-callout__title">{title}</h3>
      <div className="v2-callout__body">{body}</div>
    </aside>
  );
}
