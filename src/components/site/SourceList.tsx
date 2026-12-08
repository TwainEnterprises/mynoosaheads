export interface Source {
  label: string;
  href?: string;
}

/** Where the facts on this page came from. */
export function SourceList({ sources, heading = "Sources" }: { sources: Source[]; heading?: string }) {
  if (!sources.length) return null;
  return (
    <div className="s-sources">
      <p className="s-sources__heading">{heading}</p>
      <ul className="s-sources__list">
        {sources.map((source) => (
          <li key={source.label}>
            {source.href ? (
              <a href={source.href} rel="noreferrer noopener" target="_blank">
                {source.label}
              </a>
            ) : (
              source.label
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
