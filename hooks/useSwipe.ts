import { useEffect, useEffectEvent, useRef, useState } from "react";
import type { MouseEvent, PointerEvent } from "react";

/** Less than this is a click with an unsteady hand. */
const DRAG_PX = 6;
const STEP_PX = 40;
/** A trackpad keeps sending events for a while after the fingers have left. */
const WHEEL_QUIET_MS = 120;

/**
 * Moving left and right by finger, by mouse and by trackpad. `offset` is how
 * far the content is being held away from its place, null when it is not held.
 */
export function useSwipe<T extends HTMLElement>(
  onStep: (step: 1 | -1) => void,
) {
  const [offset, setOffset] = useState<number | null>(null);
  const startX = useRef<number | null>(null);
  const hasDragged = useRef(false);
  const area = useRef<T>(null);

  const stepByWheel = useEffectEvent((deltaX: number) =>
    onStep(deltaX > 0 ? 1 : -1),
  );
  // Not through onWheel: React's listener cannot stop the browser from going
  // a page back.
  useEffect(() => {
    const element = area.current;
    let travelled = 0;
    let hasStepped = false;
    let quiet: ReturnType<typeof setTimeout>;

    const handleWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      clearTimeout(quiet);
      quiet = setTimeout(() => {
        travelled = 0;
        hasStepped = false;
      }, WHEEL_QUIET_MS);

      travelled += event.deltaX;
      if (hasStepped || Math.abs(travelled) < STEP_PX) return;
      hasStepped = true;
      stepByWheel(travelled);
    };

    element?.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      clearTimeout(quiet);
      element?.removeEventListener("wheel", handleWheel);
    };
  }, []);

  const release = () => {
    startX.current = null;
    setOffset(null);
  };

  const handlers = {
    onPointerDown: (event: PointerEvent) => {
      // React also reports what happens in a panel opened from inside.
      if (!event.currentTarget.contains(event.target as Node)) return;
      hasDragged.current = false;
      if (event.button === 0) startX.current = event.clientX;
    },
    onPointerMove: (event: PointerEvent) => {
      if (startX.current === null) return;
      const moved = event.clientX - startX.current;
      if (!hasDragged.current && Math.abs(moved) < DRAG_PX) return;
      hasDragged.current = true;
      // Keeps the drag going when the pointer leaves the area.
      event.currentTarget.setPointerCapture(event.pointerId);
      setOffset(moved);
    },
    onPointerUp: () => {
      if (offset !== null && Math.abs(offset) > STEP_PX) {
        onStep(offset < 0 ? 1 : -1);
      }
      release();
    },
    onPointerCancel: release,
    // The click that ends a drag must not open anything.
    onClickCapture: (event: MouseEvent) => {
      if (!hasDragged.current) return;
      event.preventDefault();
      event.stopPropagation();
    },
    // Otherwise the browser drags the link or the photo itself.
    onDragStart: (event: { preventDefault: () => void }) =>
      event.preventDefault(),
  };

  return { area, offset, handlers };
}
