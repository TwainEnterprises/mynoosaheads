export interface ListingItem {
  name: string;
  line: string;
  meta?: string;
  href?: string;
}

/** A ruled list of things: a name, a line, and a small note on the right. */
export function ListingRow({ items }: { items: ListingItem[] }) {
  return (
    <ul className="s-listings">
      {items.map((item) => (
        <li key={item.name} className="s-listing">
          <span className="s-listing__name">{item.name}</span>
          <span className="s-listing__line">{item.line}</span>
          <span className="s-listing__meta">{item.meta ?? ""}</span>
        </li>
      ))}
    </ul>
  );
}
