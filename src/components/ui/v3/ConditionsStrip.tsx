/**
 * MSN-3200 v3 — <ConditionsStrip />.
 *
 * The homepage's live-conditions band. It renders the EXISTING server
 * bundle from lib/live-data.ts — no new API call, no mock, no hardcoded
 * number. When an upstream is unreachable the tile arrives with
 * state "unavailable" and we render exactly that rather than guessing.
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
};

export function ConditionsStrip({ bundle, label }: ConditionsStripProps) {
  const tiles: { label: string; tile: LiveTile }[] = [
    { label: "Surf — Noosa Heads", tile: bundle.surf },
    { label: "Wind — coast", tile: bundle.wind },
    { label: "Tide — Tewantin", tile: bundle.tide },
    { label: "UV index", tile: bundle.uv },
  ];

  return (
    <div>
      <ul
        className="v3-conditions"
        aria-label={label ?? "Live conditions for Noosa Heads"}
      >
        {tiles.map((entry) => (
          <li key={entry.label} className="v3-tile">
            <p className="v3-tile__label">{entry.label}</p>
            <p className="v3-tile__value">{entry.tile.value}</p>
            <p className="v3-tile__secondary">{entry.tile.secondary}</p>
            <p className="v3-tile__foot">
              <span className={"v3-tile__state v3-tile__state--" + entry.tile.state}>
                {STATE_TEXT[entry.tile.state]}
              </span>
              <span className="v3-tile__source">{entry.tile.source}</span>
            </p>
          </li>
        ))}
      </ul>

      <p className="v3-sources">
        Last refresh: <time dateTime={bundle.asOf}>{formatStamp(bundle.asOf)}</time> AEST ·{" "}
        {bundle.sourceNote}{" "}
        <Link href="/surf-and-weather" className="v3-link">
          Open the full surf &amp; weather report
        </Link>
        .
      </p>
    </div>
  );
}

