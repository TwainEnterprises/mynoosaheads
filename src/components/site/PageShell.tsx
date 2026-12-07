/**
 * PageShell — the wrapper every page uses.
 *
 * It owns the page's single <h1>. Give it a title and it renders the kicker,
 * the h1 and the standfirst; give it a hero and the same block is laid over
 * the photograph instead of on paper. A page whose opening pattern carries
 * its own h1 omits the title and renders one itself — but never both.
 */

import type { ReactNode } from "react";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export type PageShellProps = {
  /** The page's opening pattern, e.g. "P01" or "P03". */
  pattern?: string;
  /** The page title, and the page's only h1. */
  title?: string;
  kicker?: string;
  standfirst?: ReactNode;
  /** The photograph (or photographs) the head sits over. */
  hero?: ReactNode;
  /** The hero's credit line. A credit is never omitted, even on a hero. */
  heroCredit?: ReactNode;
  /** Rendered under the hero, above the content. */
  breadcrumbs?: BreadcrumbItem[];
  children?: ReactNode;
  className?: string;
};

export function PageShell({
  pattern,
  title,
  kicker,
  standfirst,
  hero,
  heroCredit,
  breadcrumbs,
  children,
  className,
}: PageShellProps) {
  const head = title ? (
    <header className={hero ? "pat-hero__head stack-16" : "page-head stack-16"}>
      {kicker ? <p className="kicker type-l1">{kicker}</p> : null}
      <h1 className="type-d1">{title}</h1>
      {standfirst ? <p className="type-b1">{standfirst}</p> : null}
    </header>
  ) : null;

  return (
    <div
      className={className ? `page-shell ${className}` : "page-shell"}
      data-pattern={pattern}
    >
      {hero ? (
        <section className="pat-hero">
          <div className="pat-hero__media">{hero}</div>
          <div className="pat-hero__inner">
            <div className="page">{head}</div>
          </div>
          {heroCredit ? <div className="pat-hero__credit">{heroCredit}</div> : null}
        </section>
      ) : head ? (
        <div className="page">{head}</div>
      ) : null}

      {breadcrumbs && breadcrumbs.length > 0 ? (
        <nav className="breadcrumb-strip" aria-label="Breadcrumb">
          <div className="page">
            <ol className="breadcrumb-strip__list">
              {breadcrumbs.map((crumb, index) => (
                <li key={crumb.label}>
                  {crumb.href ? (
                    <a className="type-l2" href={crumb.href}>
                      {crumb.label}
                    </a>
                  ) : (
                    <span className="type-l2" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                  {index < breadcrumbs.length - 1 ? (
                    <span className="breadcrumb-strip__sep" aria-hidden="true">
                      /
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </nav>
      ) : null}

      {children}
    </div>
  );
}
