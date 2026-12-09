/**
 * A note in the margin, in the script face. Used two or three times a page,
 * never as a labelled component everywhere.
 */
export function LocalNote({
  children,
  by,
  plain = false,
}: {
  children: string;
  by?: string;
  /** A quieter version in the body face, for when the page already has a script accent. */
  plain?: boolean;
}) {
  return (
    <aside className={`s-note ${plain ? "s-note--plain" : ""}`}>
      <p className="s-note__text">{children}</p>
      {by ? <p className="s-note__by">{by}</p> : null}
    </aside>
  );
}
