/**
 * <ConditionsStrip /> — today's conditions as a plain table.
 *
 * It renders the bundle that lib/live-data.ts already returns: no new call,
 * no mock, no hardcoded number. When an upstream is unreachable the row says
 * so instead of guessing.
 */

import Link from "next/link";

import type { LiveBundle, LiveDataState, LiveTile } from "@/lib/live-data";

const STATE_TEXT: Record<LiveDataState, string> = {
  fresh: "Live",
  stale: "Stale",
  unavailable: "Unavailable",
};

function formatStamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-AU", {
    timeZone: "Australia/Brisbane",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export type ConditionsStripProps = {
  bundle: LiveBundle;
  label?: string;
  /** Adds the sun and moon row. */
  includeSunMoon?: boolean;
};

export function ConditionsStrip({
  bundle,
  label,
  includeSunMoon = false,
}: ConditionsStripProps) {
  const rows: { label: string; tile: LiveTile }[] = [
    { label: "Swell", tile: bundle.surf },
    { label: "Wind", tile: bundle.wind },
    { label: "Tide", tile: bundle.tide },
    { label: "UV", tile: bundle.uv },
    ...(includeSunMoon ? [{ label: "Sun & moon", tile: bundle.sunMoon }] : []),
  ];

  return (
    <div>
      <table className="v3-conditions">
        <caption>
          {label ?? "Conditions at Noosa Heads, updated"} {formatStamp(bundle.asOf)} AEST
        </caption>
        <thead>
          <tr>
            <th scope="col">Condition</th>
            <th scope="col">Now</th>
            <th scope="col">Source</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              <td>
                <span className="v3-conditions__value">{row.tile.value}</span>
                {row.tile.secondary ? (
                  <span className="v3-conditions__note">{row.tile.secondary}</span>
                ) : null}
              </td>
              <td>
                <span className="v3-conditions__note">{row.tile.source}</span>
                <span
                  className={
                    "v3-conditions__state v3-conditions__state--" + row.tile.state
                  }
                >
                  {STATE_TEXT[row.tile.state]}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="v3-sources">
        {bundle.sourceNote}{" "}
        <Link href="/surf-and-weather" className="v3-link">
          The full surf and weather report
        </Link>
        .
      </p>
    </div>
  );
}
