import type { Tick } from "./mapLayout";

interface MapGridProps {
  xTicks: Tick[];
  yTicks: Tick[];
}

/** Thin lines with one axis written below and the other on the left. */
export const MapGrid = ({ xTicks, yTicks }: MapGridProps) => (
  <div aria-hidden className="text-xs whitespace-nowrap text-text-secondary">
    {xTicks.map(({ at, label }) => (
      <div
        key={label}
        style={{ left: at }}
        className="absolute top-0 bottom-7 w-px bg-surface-2"
      >
        <span className="absolute top-full left-0 -translate-x-1/2 pt-1">
          {label}
        </span>
      </div>
    ))}
    {yTicks.map(({ at, label }) => (
      <div
        key={label}
        style={{ top: at }}
        className="absolute inset-x-0 h-px bg-surface-2"
      >
        <span className="absolute bottom-1 left-0 max-w-20 truncate">
          {label}
        </span>
      </div>
    ))}
  </div>
);
