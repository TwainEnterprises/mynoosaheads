export interface BylineProps {
  author: string;
  role?: string;
  /** The date the page was written, or the date a person checked it. */
  written?: string;
  /** Only on pages with a check schedule. */
  next?: string;
  className?: string;
}

/**
 * Who wrote it, and when.
 *
 * "Written" says nothing about a human review. Where a person has checked the
 * page against its sources, the About page explains that "Checked" is the word
 * for it, and only then is it used.
 */
export function Byline({ author, role, written, next, className = "" }: BylineProps) {
  return (
    <p className={`s-byline ${className}`}>
      <span className="s-byline__author">{author}</span>
      {role ? <span className="s-byline__role">{role}</span> : null}
      {written ? <span className="s-byline__date">Written {written}</span> : null}
      {next ? <span className="s-byline__date">Next check due {next}</span> : null}
    </p>
  );
}
