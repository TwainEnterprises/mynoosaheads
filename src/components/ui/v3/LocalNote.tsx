/**
 * <LocalNote /> — a note in the margin, set in the handwriting face.
 */
import type { ReactNode } from "react";

export interface LocalNoteProps {
  children: ReactNode;
  /** Short signature, e.g. "From the editors". */
  by?: string;
  className?: string;
}

export function LocalNote({ children, by, className = "" }: LocalNoteProps) {
  return (
    <aside className={`v3-local-note ${className}`}>
      <p className="v3-local-note__text">{children}</p>
      {by ? <p className="v3-local-note__by">{by}</p> : null}
    </aside>
  );
}
