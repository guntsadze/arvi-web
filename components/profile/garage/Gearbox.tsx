import { useRef, useState, type PointerEvent } from "react";
import { AnimatePresence } from "framer-motion";
import { useCloseOutside } from "@/hooks/useCloseOutside";
import { cn } from "@/lib/utils";
import { GearPanel } from "./GearPanel";
import { GearPattern } from "./GearPattern";

export interface Gear {
  label: string;
  onClick: () => void;
}

/** For a mouse that only slipped out of it. */
const LEAVE_MS = 250;

/**
 * What can be done with a car, as the gears of a manual gearbox. A mouse opens
 * it by coming near, a finger or a keyboard by pressing the button.
 */
export function Gearbox({ gears }: { gears: Gear[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const leaving = useRef<ReturnType<typeof setTimeout>>(undefined);
  useCloseOutside(box, isOpen, () => setIsOpen(false));

  // A finger also "enters" what it touches, right before the click.
  const openByMouse = (event: PointerEvent) => {
    clearTimeout(leaving.current);
    if (event.pointerType === "mouse") setIsOpen(true);
  };
  const closeByMouse = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    leaving.current = setTimeout(() => setIsOpen(false), LEAVE_MS);
  };

  return (
    // Dark in both themes, because it lies on a photo.
    <div
      ref={box}
      onPointerEnter={openByMouse}
      onPointerLeave={closeByMouse}
      className="dark relative text-text-primary"
    >
      <button
        type="button"
        aria-label="მოქმედებები"
        title="მოქმედებები"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-lg bg-background/90 transition-colors hover:text-primary",
          isOpen && "invisible",
        )}
      >
        <GearPattern gears={6} className="h-8 w-7 stroke-2" />
      </button>
      <AnimatePresence>
        {isOpen && (
          <GearPanel
            gears={gears}
            onChoose={(gear) => {
              setIsOpen(false);
              gear.onClick();
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
