/**
 * Quote — a pull quote, ruled above and below.
 */

import type { ReactNode } from "react";

export type QuoteProps = {
  children: ReactNode;
  attribution?: string;
  className?: string;
};

export function Quote({ children, attribution, className }: QuoteProps) {
  return (
    <figure className={className ? `quote ${className}` : "quote"}>
      <blockquote className="type-d3">{children}</blockquote>
      {attribution ? (
        <figcaption className="quote__attribution type-l2">
          {attribution}
        </figcaption>
      ) : null}
    </figure>
  );
}
