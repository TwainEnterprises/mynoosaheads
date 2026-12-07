/**
 * ConditionsTable — the live data, with its sources.
 *
 * Every row names the source it came from, and a row whose source is not
 * answering says so in words. Nothing is rounded, smoothed or invented.
 */

import type { LiveBundle, LiveTile } from "@/lib/live-data";

export type ConditionsTableProps = {
  data: LiveBundle;
  /** A short line above the table. */
  caption?: string;
  className?: string;
};

const ROWS: { label: string; key: "surf" | "wind" | "tide" | "uv" }[] = [
  { label: "Swell", key: "surf" },
  { label: "Wind", key: "wind" },
  { label: "Tide", key: "tide" },
  { label: "UV", key: "uv" },
];

function formatAsOf(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("en-AU", {
    timeZone: "Australia/Brisbane",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function stateLabel(tile: LiveTile): string | null {
  if (tile.state === "fresh") return null;
  return tile.state === "stale" ? "Stale" : "Unavailable";
}

export function ConditionsTable({
  data,
  caption,
  className,
}: ConditionsTableProps) {
  return (
    <table className={className ? `conditions-table ${className}` : "conditions-table"}>
      <caption className="type-l2">
        {caption ?? `At Noosa Heads, ${formatAsOf(data.asOf)} (Brisbane time)`}
      </caption>
      <thead>
        <tr>
          <th scope="col" className="type-l2">
            What
          </th>
          <th scope="col" className="type-l2">
            Now
          </th>
          <th scope="col" className="type-l2">
            Detail
          </th>
          <th scope="col" className="type-l2">
            Source
          </th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map(({ label, key }) => {
          const tile = data[key];
          const state = stateLabel(tile);
          return (
            <tr key={key}>
              <th scope="row" className="type-l1">
                {label}
              </th>
              <td data-label="Now" className="type-b2 conditions-table__value num">
                {tile.value}
                {state ? <span className="type-l2"> · {state}</span> : null}
              </td>
              <td data-label="Detail" className="type-b3 conditions-table__state">
                {tile.secondary}
              </td>
              <td data-label="Source" className="type-c2 conditions-table__state">
                {tile.source}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
