export interface ConditionsCell {
  label: string;
  value: string;
  source?: string;
}

/** The live conditions, as four quiet figures across a rule. */
export function ConditionsStrip({ cells }: { cells: ConditionsCell[] }) {
  return (
    <div className="s-conditions">
      {cells.map((cell) => (
        <div key={cell.label} className="s-conditions__cell">
          <p className="s-conditions__label">{cell.label}</p>
          <p className="s-conditions__value">{cell.value}</p>
          {cell.source ? <p className="s-conditions__source">{cell.source}</p> : null}
        </div>
      ))}
    </div>
  );
}
