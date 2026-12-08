import type { ReactNode } from "react";

export interface PageShellProps {
  children: ReactNode;
  /** Set on the one page that owns the h1 when the page has no hero. */
  head?: ReactNode;
  className?: string;
}

/**
 * The page wrapper: white ground, the shell width, and the main landmark.
 * Pages put their own hero above this.
 */
export function PageShell({ children, head, className = "" }: PageShellProps) {
  return (
    <div className={`s-page ${className}`}>
      {head}
      <main id="main" tabIndex={-1} className="s-shell">
        {children}
      </main>
    </div>
  );
}
