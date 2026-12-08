/**
 * A note in the margin, in the script face. Used two or three times a page,
 * never as a labelled component everywhere.
 */
export function LocalNote({ children, by }: { children: string; by?: string }) {
  return (
    <aside className="s-note">
      <p className="s-note__text">{children}</p>
      {by ? <p className="s-note__by">{by}</p> : null}
    </aside>
  );
}
