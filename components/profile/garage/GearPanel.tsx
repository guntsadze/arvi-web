import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Gear } from "./Gearbox";
import { GearLever } from "./GearLever";
import { GearPattern } from "./GearPattern";
import { NEUTRAL, placeOf } from "./gearPlaces";

const COLUMN_REM = 6.5;
const HEIGHT_REM = 9.5;
/** The button that the panel grows out of. */
const BUTTON_REM = 2.5;
/** So that the lever is seen in the gear before something opens. */
const SHIFT_MS = 200;

interface GearPanelProps {
  gears: Gear[];
  onChoose: (gear: Gear) => void;
}

/** The opened gearbox. The lever goes to the gear under the mouse. */
export function GearPanel({ gears, onChoose }: GearPanelProps) {
  const [chosen, setChosen] = useState<number | null>(null);
  // It opens under the mouse, where a click was still meant for the button.
  const [isReady, setIsReady] = useState(false);
  const hasLessMotion = useReducedMotion();
  const panel = useRef<HTMLDivElement>(null);
  const columns = Math.ceil(gears.length / 2);
  const width = columns * COLUMN_REM;

  // For a keyboard to go on from here. No gear is chosen by that.
  useEffect(() => panel.current?.focus({ preventScroll: true }), []);

  const shiftTo = (index: number) => {
    if (!isReady) return;
    setChosen(index);
    setTimeout(() => onChoose(gears[index]), SHIFT_MS);
  };

  // Cut down to the button in the corner, so nothing in it gets stretched.
  const cut = (rem: number, size: number) => `${100 - (rem / size) * 100}%`;
  const folded = `inset(${cut(BUTTON_REM, HEIGHT_REM)} 0% 0% ${cut(BUTTON_REM, width)} round 8px)`;

  return (
    <motion.div
      ref={panel}
      tabIndex={-1}
      role="group"
      aria-label="მოქმედებები"
      initial={{ clipPath: folded }}
      animate={{ clipPath: "inset(0% 0% 0% 0% round 8px)" }}
      exit={{ clipPath: folded, opacity: 0 }}
      transition={{
        duration: hasLessMotion ? 0 : 0.28,
        ease: [0.22, 1, 0.36, 1],
      }}
      onAnimationComplete={() => setIsReady(true)}
      onMouseLeave={() => setChosen(null)}
      style={{ width: `${width}rem`, height: `${HEIGHT_REM}rem` }}
      className="absolute right-0 bottom-0 grid max-w-[78vw] auto-cols-fr grid-flow-col grid-rows-2 bg-background/90 outline-none"
    >
      <GearPattern
        gears={gears.length}
        className="pointer-events-none absolute inset-0 h-full w-full stroke-[7] text-text-muted/55"
      />
      {/* Down each column, as the gears are numbered in a car. */}
      {gears.map(({ label }, index) => (
        <button
          key={label}
          type="button"
          onMouseEnter={() => setChosen(index)}
          onFocus={(event) =>
            event.target.matches(":focus-visible") && setChosen(index)
          }
          onClick={() => shiftTo(index)}
          className={cn(
            "flex justify-center py-2.5 text-xs whitespace-nowrap transition-colors outline-none",
            index === chosen ? "text-primary" : "text-text-secondary",
            index % 2 && "items-end",
          )}
        >
          {label}
        </button>
      ))}
      <GearLever {...(chosen === null ? NEUTRAL : placeOf(chosen, columns))} />
    </motion.div>
  );
}
