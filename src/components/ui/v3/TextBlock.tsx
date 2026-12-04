/**
 * <TextBlock /> — body copy at a comfortable measure.
 */
import type { ReactNode } from "react";

export interface TextBlockProps {
  children: ReactNode;
  width?: "narrow" | "normal" | "wide";
  className?: string;
}

export function TextBlock({ children, width = "normal", className = "" }: TextBlockProps) {
  return <div className={`v3-text v3-text--${width} ${className}`}>{children}</div>;
}
