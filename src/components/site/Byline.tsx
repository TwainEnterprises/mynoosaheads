/**
 * Byline — who wrote it, and when.
 *
 * "Written" is the date the page was put together. It says nothing about a
 * human review. Where a page has been checked against its sources by a
 * person, the stamp reads "Checked" instead, and the About page explains the
 * difference. Never use "Checked" for a page nobody has read.
 */

export type BylineProps = {
  author: string;
  role?: string;
  /** The date the page was written, or the date a person checked it. */
  checked?: string;
  /** Only on pages with a check schedule. */
  next?: string;
  className?: string;
};

export function Byline({ author, role, checked, next, className }: BylineProps) {
  return (
    <p className={className ? `byline ${className}` : "byline"}>
      <span className="type-l2">{author}</span>
      {role ? <span className="type-l2">{role}</span> : null}
      {checked ? <span className="type-l2">Written {checked}</span> : null}
      {next ? <span className="type-l2">Next check due {next}</span> : null}
    </p>
  );
}
