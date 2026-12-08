export interface IndexItem {
  label: string;
  href: string;
  meta?: string;
}

/** A plain index of links, in columns. */
export function IndexList({ items, columns = 3 }: { items: IndexItem[]; columns?: 2 | 3 | 4 }) {
  return (
    <ul className={`s-index s-index--${columns}`}>
      {items.map((item) => (
        <li key={item.href}>
          <a href={item.href}>{item.label}</a>
          {item.meta ? <span className="s-index__meta"> — {item.meta}</span> : null}
        </li>
      ))}
    </ul>
  );
}
