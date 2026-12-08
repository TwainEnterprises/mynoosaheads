/** A pull quote. The only serif on the site. */
export function Quote({ children, by }: { children: string; by?: string }) {
  return (
    <figure className="s-quote">
      <blockquote className="s-quote__text">{children}</blockquote>
      {by ? <figcaption className="s-quote__by">{by}</figcaption> : null}
    </figure>
  );
}
