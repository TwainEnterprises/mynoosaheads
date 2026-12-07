import Link from "next/link";

import { OperatorCard } from "@/components/site";
import {
  filterOperators,
  placeFacets,
  typeFacets,
  type OperatorRecord,
} from "@/data/operators";

/**
 * OperatorDirectory — a card directory with a working filter.
 *
 * The filter is a rail of links, not a script: the state lives in the query
 * string, so a filtered view has its own URL, works without JavaScript and
 * can be shared. The chips only ever offer a facet the directory actually
 * holds, so a chip never leads to an empty page by itself.
 *
 * The cards carry no photograph, because we hold none of these operators'
 * premises and a picture of a different property would be a lie about the one
 * it sits under. They carry no price and no rating for the same reason: we
 * cannot verify either, and the commercial rules forbid printing what we
 * cannot stand behind.
 */

export type OperatorDirectoryProps = {
  operators: OperatorRecord[];
  /** The page's own path, so the chips stay on the page they filter. */
  basePath: string;
  active: { place?: string; type?: string };
  /** What the page calls its operators, for the empty state. */
  noun?: string;
};

function hrefFor(
  basePath: string,
  active: { place?: string; type?: string },
  change: { place?: string | null; type?: string | null },
): string {
  const next = { ...active, ...change };
  const params = new URLSearchParams();
  if (next.place) params.set("place", next.place);
  if (next.type) params.set("type", next.type);
  const query = params.toString();
  return query ? `${basePath}?${query}` : basePath;
}

const ACTIVE: React.CSSProperties = {
  backgroundColor: "var(--v4-ink)",
  borderColor: "var(--v4-ink)",
  color: "var(--v4-surface)",
};

export function OperatorDirectory({
  operators,
  basePath,
  active,
  noun = "operators",
}: OperatorDirectoryProps) {
  const places = placeFacets(operators);
  const types = typeFacets(operators);
  const shown = filterOperators(operators, active);
  const filtered = Boolean(active.place || active.type);

  return (
    <div className="directory">
      <div className="directory__filters" role="group" aria-label="Filter by place">
        <Link
          className="filter-chip"
          href={hrefFor(basePath, active, { place: null })}
          aria-current={active.place ? undefined : "true"}
          style={active.place ? undefined : ACTIVE}
        >
          All places
        </Link>
        {places.map((facet) => (
          <Link
            key={facet.key}
            className="filter-chip"
            href={hrefFor(basePath, active, {
              place: active.place === facet.key ? null : facet.key,
            })}
            aria-current={active.place === facet.key ? "true" : undefined}
            style={active.place === facet.key ? ACTIVE : undefined}
          >
            {facet.label} <span className="num">{facet.count}</span>
          </Link>
        ))}
      </div>

      <div className="directory__filters" role="group" aria-label="Filter by type">
        <Link
          className="filter-chip"
          href={hrefFor(basePath, active, { type: null })}
          aria-current={active.type ? undefined : "true"}
          style={active.type ? undefined : ACTIVE}
        >
          All types
        </Link>
        {types.map((facet) => (
          <Link
            key={facet.key}
            className="filter-chip"
            href={hrefFor(basePath, active, {
              type: active.type === facet.key ? null : facet.key,
            })}
            aria-current={active.type === facet.key ? "true" : undefined}
            style={active.type === facet.key ? ACTIVE : undefined}
          >
            {facet.label} <span className="num">{facet.count}</span>
          </Link>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="directory__empty type-b3">
          No {noun} match both filters.{" "}
          <Link className="link" href={basePath}>
            Show every one
          </Link>
          .
        </p>
      ) : (
        <ul className="directory__grid">
          {shown.map((operator) => (
            <li key={operator.slug}>
              <OperatorCard
                operator={{ ...operator, place: `${operator.typeLabel} · ${operator.place}` }}
              >
                <a
                  className="link type-b3"
                  href={operator.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {operator.action}
                </a>
              </OperatorCard>
            </li>
          ))}
        </ul>
      )}

      {filtered ? (
        <p className="type-c2">
          Showing {shown.length} of {operators.length}. Every operator was checked against its
          own site on the date shown on this page.
        </p>
      ) : null}
    </div>
  );
}
