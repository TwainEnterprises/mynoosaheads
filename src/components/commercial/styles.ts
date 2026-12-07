/**
 * The commercial layer's own styles.
 *
 * The site's stylesheet carries the editorial system; a commercial block
 * needs three things that system does not provide: a label that sits inside
 * the block's own bounding box, a disclosure that passes contrast, and a
 * reserved height for a display unit.
 *
 * Every colour here is a site token. The disclosure and the label use
 * `--v4-ink-soft` rather than `--v4-ink-faint`: on the paper ground
 * `#7A8583` measures about 3.4:1 and fails WCAG AA for body text, while
 * `#4A5553` measures about 6.9:1 and passes. Time Out's ad label at
 * #7D7D7D is 4.1:1 and is the specific thing not to copy.
 */

import type { CSSProperties } from "react";

export const commercialStyles = {
  /** The block's bounding box. A hairline, no shadow, square corners. */
  block: {
    borderTop: "1px solid var(--v4-rule)",
    borderBottom: "1px solid var(--v4-rule)",
    paddingBlock: "24px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  } satisfies CSSProperties,

  /** Rule 1: the label is part of the block, on the block's own baseline. */
  label: {
    fontFamily: "var(--font-body), ui-sans-serif, system-ui, sans-serif",
    fontSize: "var(--text-L2)",
    fontWeight: 500,
    lineHeight: 1,
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    color: "var(--v4-ink-soft)",
    margin: 0,
  } satisfies CSSProperties,

  /** L-1 to L-6: inside the block, within 24px of the link, never smaller than 13px. */
  disclosure: {
    fontSize: "var(--text-C1)",
    lineHeight: 1.43,
    color: "var(--v4-ink-soft)",
    margin: 0,
    maxWidth: "var(--v4-text)",
  } satisfies CSSProperties,

  /** The one action a block carries. */
  action: {
    display: "inline-flex",
    alignItems: "center",
    height: "40px",
    paddingInline: "20px",
    backgroundColor: "var(--v4-accent-deep)",
    border: "1px solid var(--v4-accent-deep)",
    color: "var(--v4-surface)",
    fontFamily: "var(--font-body), ui-sans-serif, system-ui, sans-serif",
    fontSize: "var(--text-L1)",
    fontWeight: 500,
    lineHeight: 1,
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    textDecoration: "none",
    alignSelf: "flex-start",
  } satisfies CSSProperties,

  /** The larger second call, lower on an operator page. */
  band: {
    backgroundColor: "var(--v4-wash)",
    borderTop: "1px solid var(--v4-rule)",
    borderBottom: "1px solid var(--v4-rule)",
    paddingBlock: "48px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  } satisfies CSSProperties,

  /** A rail is labelled as a rail and given its own section (Rule 2). */
  rail: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  } satisfies CSSProperties,

  railList: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "24px",
    listStyle: "none",
    margin: 0,
    padding: 0,
  } satisfies CSSProperties,

  /** A reserved display unit. The height is reserved before the request (C-13). */
  adWrapper: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    alignItems: "flex-start",
    marginBlock: "24px",
  } satisfies CSSProperties,

  adUnit: {
    width: "100%",
    backgroundColor: "var(--v4-wash)",
    border: "1px solid var(--v4-rule)",
  } satisfies CSSProperties,

  /** The contact details beside a direct booking action. */
  contact: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    fontSize: "var(--text-B3)",
    lineHeight: 1.5,
    color: "var(--v4-ink-soft)",
    margin: 0,
  } satisfies CSSProperties,
} as const;
