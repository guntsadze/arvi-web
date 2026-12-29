import { cn } from "@/lib/utils";
import { BOTTOM, columnX, NEUTRAL, TOP } from "./gearPlaces";

interface GearPatternProps {
  /** With an odd number the last one has nothing under it. */
  gears: number;
  /** The size, the colour and the width of the lines. */
  className: string;
}

/** The lines a lever moves along, as they are drawn on its knob. */
export function GearPattern({ gears, className }: GearPatternProps) {
  const columns = Math.ceil(gears / 2);
  const xs = Array.from({ length: columns }, (_, i) => columnX(i, columns));

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden
      className={cn("fill-none stroke-current", className)}
    >
      <path
        d={[
          ...xs.map(
            (x, i) => `M${x} ${TOP}V${i * 2 + 1 < gears ? BOTTOM : NEUTRAL.y}`,
          ),
          `M${xs[0]} ${NEUTRAL.y}H${xs[columns - 1]}`,
        ].join("")}
        vectorEffect="non-scaling-stroke"
        strokeLinecap="round"
      />
    </svg>
  );
}
