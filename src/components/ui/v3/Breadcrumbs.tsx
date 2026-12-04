/**
 * <Breadcrumbs /> — the pale bar under a hero.
 */
import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className = "" }: BreadcrumbsProps) {
  return (
    <nav className={`v3-breadcrumbs ${className}`} aria-label="Breadcrumb">
      <ol className="v3-breadcrumbs__list">
        {items.map((item, i) => (
          <li key={`${item.label}-${i}`} className="v3-breadcrumbs__item">
            {item.href ? <Link href={item.href}>{item.label}</Link> : <span>{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
