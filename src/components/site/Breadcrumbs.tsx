import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

/** The quiet bar under a hero that tells you where you are. */
export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav className="s-breadcrumbs" aria-label="Breadcrumb">
      <div className="s-shell s-breadcrumbs__inner">
        {items.map((item, i) => (
          <span key={`${item.label}-${i}`} className="s-breadcrumbs__item">
            {item.href ? <Link href={item.href}>{item.label}</Link> : <span>{item.label}</span>}
            {i < items.length - 1 ? <span className="s-breadcrumbs__sep">/</span> : null}
          </span>
        ))}
      </div>
    </nav>
  );
}
