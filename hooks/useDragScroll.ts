import { useEffect, type RefObject } from "react";

/** A press that moves less than this is still a click. */
const DRAG_FROM_PX = 5;

/** Lets a mouse move a sideways row: by dragging it or with the wheel. */
export function useDragScroll(row: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = row.current;
    if (!element) return;
    let start: { x: number; scrollLeft: number } | null = null;
    let isDragging = false;

    const press = (event: PointerEvent) => {
      // A finger scrolls the row by itself.
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      start = { x: event.clientX, scrollLeft: element.scrollLeft };
    };
    const move = (event: PointerEvent) => {
      if (!start) return;
      const moved = event.clientX - start.x;
      if (Math.abs(moved) >= DRAG_FROM_PX) isDragging = true;
      if (isDragging) element.scrollLeft = start.scrollLeft - moved;
    };
    const release = () => {
      start = null;
      // The browser sends the click right after this.
      setTimeout(() => (isDragging = false));
    };
    const ignoreClickAfterDrag = (event: MouseEvent) => {
      if (!isDragging) return;
      event.preventDefault();
      event.stopPropagation();
    };
    // Otherwise the browser drags the photo or the link itself.
    const keepInPlace = (event: DragEvent) => event.preventDefault();
    const turnWheel = (event: WheelEvent) => {
      const isSideways = Math.abs(event.deltaX) >= Math.abs(event.deltaY);
      if (isSideways || element.scrollWidth <= element.clientWidth) return;
      event.preventDefault();
      element.scrollLeft += event.deltaY;
    };

    const listeners = new AbortController();
    const { signal } = listeners;
    element.addEventListener("pointerdown", press, { signal });
    window.addEventListener("pointermove", move, { signal });
    window.addEventListener("pointerup", release, { signal });
    window.addEventListener("pointercancel", release, { signal });
    element.addEventListener("click", ignoreClickAfterDrag, {
      signal,
      capture: true,
    });
    element.addEventListener("dragstart", keepInPlace, { signal });
    element.addEventListener("wheel", turnWheel, { signal, passive: false });
    return () => listeners.abort();
  }, [row]);
}
