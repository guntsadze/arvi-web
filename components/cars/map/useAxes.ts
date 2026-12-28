import { useState } from "react";
import type { AxisKey } from "./axes";
import { isFiltered, wholeAxis, type AxisFilter } from "./axisScale";

type Side = "x" | "y";
type Axes = Record<Side, AxisFilter>;

/** What the two axes show and what is picked on them. */
export function useAxes(first: Record<Side, AxisKey>) {
  const [axes, setAxes] = useState<Axes>({
    x: wholeAxis(first.x),
    y: wholeAxis(first.y),
  });

  /** The other axis's subject trades places: twice the same would be a line. */
  const pick = (side: Side, key: AxisKey) =>
    setAxes((current) => {
      const other = side === "x" ? "y" : "x";
      const next = { ...current, [side]: wholeAxis(key) };
      return current[other].key === key
        ? { ...next, [side]: current[other], [other]: current[side] }
        : next;
    });

  return {
    ...axes,
    setAxes,
    pick,
    change: (side: Side, filter: AxisFilter) =>
      setAxes((current) => ({ ...current, [side]: filter })),
    clear: () =>
      setAxes(({ x, y }) => ({ x: wholeAxis(x.key), y: wholeAxis(y.key) })),
    isFiltered: isFiltered(axes.x) || isFiltered(axes.y),
  };
}
