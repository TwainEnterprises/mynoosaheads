"use client";

/**
 * DirectoryGrid — a card directory with a working filter.
 *
 * The filter is a rail of chips over the categories and places the operators
 * actually hold, so a chip never offers a result that does not exist.
 */

import { useMemo, useState } from "react";

import { OperatorCard } from "./OperatorCard";
import type { Operator } from "./types";

export type DirectoryFilter = {
  key: string;
  label: string;
};

export type DirectoryGridProps = {
  operators: Operator[];
  /** Overrides the derived filter rail. */
  filters?: DirectoryFilter[];
  emptyLabel?: string;
  className?: string;
};

function deriveFilters(operators: Operator[]): DirectoryFilter[] {
  const seen = new Map<string, string>();
  for (const operator of operators) {
    if (!seen.has(operator.category)) {
      const label =
        operator.category === "stay"
          ? "Stay"
          : operator.category === "eat"
            ? "Eat"
            : "Do";
      seen.set(operator.category, label);
    }
  }
  for (const operator of operators) {
    if (operator.place && !seen.has(operator.place)) {
      seen.set(operator.place, operator.place);
    }
  }
  return [...seen.entries()].map(([key, label]) => ({ key, label }));
}

export function DirectoryGrid({
  operators,
  filters,
  emptyLabel = "Nothing in this part of the guide yet.",
  className,
}: DirectoryGridProps) {
  const [active, setActive] = useState("all");

  const rail = useMemo(
    () => filters ?? deriveFilters(operators),
    [filters, operators],
  );

  const shown = useMemo(() => {
    if (active === "all") return operators;
    return operators.filter(
      (operator) => operator.category === active || operator.place === active,
    );
  }, [active, operators]);

  return (
    <div className={className ? `directory ${className}` : "directory"}>
      <div className="directory__filters" role="group" aria-label="Filter the directory">
        <button
          type="button"
          className="filter-chip"
          aria-pressed={active === "all"}
          onClick={() => setActive("all")}
        >
          All
        </button>
        {rail.map((filter) => (
          <button
            type="button"
            key={filter.key}
            className="filter-chip"
            aria-pressed={active === filter.key}
            onClick={() => setActive(filter.key)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="directory__empty type-b3">{emptyLabel}</p>
      ) : (
        <ul className="directory__grid">
          {shown.map((operator) => (
            <li key={operator.slug}>
              <OperatorCard operator={operator} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
