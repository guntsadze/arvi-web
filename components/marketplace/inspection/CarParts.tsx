import { useId } from "react";
import { carShape } from "@/components/cars/carForm/carShapes";
import { cn } from "@/lib/utils";
import type { CarPart } from "./inspectionSections";

/** Where the lights end and the bonnet begins. */
const LIGHTS_END = 63;
/** Half of the gap between two parts. */
const GAP = 1.5;

interface CarPartsProps {
  bodyType: string;
  chosen: CarPart;
  onChoose: (part: CarPart) => void;
}

/**
 * The car from the side, cut into parts to click; the chosen one is lit. Hidden
 * from screen readers: the names of the parts are buttons of their own.
 */
export function CarParts({ bodyType, chosen, onChoose }: CarPartsProps) {
  const clipId = useId();
  const { body, wheels, belt, bonnetEnd } = carShape(bodyType);

  const part = (name: CarPart) => ({
    onClick: () => onChoose(name),
    className: cn(
      "cursor-pointer transition-colors duration-300",
      name === chosen
        ? "fill-primary"
        : "fill-surface-2 hover:fill-text-muted/50",
    ),
  });
  /** Everything under the windows between two points of the length. */
  const underWindows = (from: number, to: number) => ({
    x: from + GAP,
    width: to - from - 2 * GAP,
    y: belt + GAP,
    height: 200,
  });

  return (
    <svg
      viewBox="20 25 400 165"
      aria-hidden
      className="w-full overflow-visible"
    >
      <clipPath id={clipId}>
        <path d={body} />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <rect {...part("cabin")} width={440} height={belt - GAP} />
        <rect {...part("lights")} {...underWindows(0, LIGHTS_END)} />
        <rect {...part("engine")} {...underWindows(LIGHTS_END, bonnetEnd)} />
        <rect {...part("body")} {...underWindows(bonnetEnd, 440)} />
      </g>
      <path
        d={body}
        strokeLinejoin="round"
        className="pointer-events-none fill-none stroke-text-muted stroke-2"
      />
      <g {...part("chassis")}>
        {[wheels.front, wheels.rear].map((x) => (
          <g key={x} className="stroke-text-muted stroke-2">
            <circle cx={x} cy={wheels.y} r={wheels.radius} />
            <circle
              cx={x}
              cy={wheels.y}
              r={wheels.radius * 0.4}
              className="fill-background"
            />
          </g>
        ))}
      </g>
    </svg>
  );
}
