import { GearPattern } from "./GearPattern";
import type { Place } from "./gearPlaces";

/** The knob of the lever, with the pattern of the gears on it. */
export const GearLever = ({ x, y }: Place) => (
  <span
    aria-hidden
    style={{ left: `${x}%`, top: `${y}%` }}
    className="pointer-events-none absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground transition-[left,top] duration-200 ease-out motion-reduce:transition-none"
  >
    <GearPattern gears={6} className="h-5 w-4 stroke-[1.5]" />
  </span>
);
