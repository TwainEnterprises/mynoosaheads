/**
 * LocalNote — a quiet aside, and the one hand-written accent on a page.
 *
 * The accent is Caveat at A1. It appears once per page and never twice in a
 * section; the rest of the note is set in Fraunces like everything else.
 */

import type { ReactNode } from "react";

export type LocalNoteProps = {
  /** The hand-written line. One per page. */
  accent?: string;
  children: ReactNode;
  className?: string;
};

export function LocalNote({ accent, children, className }: LocalNoteProps) {
  return (
    <div className={className ? `local-note ${className}` : "local-note"}>
      {accent ? <p className="local-note__accent type-a1">{accent}</p> : <span />}
      <div className="local-note__body type-b2">{children}</div>
    </div>
  );
}
