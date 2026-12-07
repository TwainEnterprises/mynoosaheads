/**
 * Byline — who wrote it, and when a person last checked it.
 *
 * "Checked" means a human read the page against its sources on the date
 * shown. It is never used for anything else.
 */

export type BylineProps = {
  author: string;
  role?: string;
  /** The date a person last checked the facts. */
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
      {checked ? <span className="type-l2">Checked {checked}</span> : null}
      {next ? <span className="type-l2">Next check due {next}</span> : null}
    </p>
  );
}
