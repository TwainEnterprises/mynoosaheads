export interface DateItem {
  when: string;
  name: string;
  meta?: string;
  href?: string;
}

/** A dated list: when, what, where. */
export function DatesList({ items }: { items: DateItem[] }) {
  return (
    <ul className="s-dates">
      {items.map((item) => (
        <li key={`${item.when}-${item.name}`} className="s-dates__row">
          <span className="s-dates__when">{item.when}</span>
          <span className="s-dates__name">{item.name}</span>
          <span className="s-dates__meta">{item.meta ?? ""}</span>
        </li>
      ))}
    </ul>
  );
}
