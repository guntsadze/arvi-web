import { useEffect, type RefObject } from "react";
import { TyreTracks } from "@/lib/tyreTracks";

/** Cards are see-through and windows lie over the page: no marks under them. */
const NOT_ROAD = '[class*="glass"], .fixed';

/** Draws the way of the mouse over the page on a canvas behind it. */
export function useDriftTracks(canvas: RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const element = canvas.current;
    const page = element?.parentElement;
    const context = element?.getContext("2d");
    if (!element || !page || !context) return;

    const tracks = new TyreTracks();
    let frame = 0;

    // Runs only while there is a mark to fade.
    const draw = () => {
      fitToWindow(element, context);
      context.strokeStyle = getComputedStyle(element).color;
      // The marks belong to the page and scroll with it.
      context.translate(0, -window.scrollY);
      const isSeen = tracks.draw(context, performance.now());
      frame = isSeen ? requestAnimationFrame(draw) : 0;
    };

    const follow = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if ((event.target as Element).closest(NOT_ROAD)) return tracks.lift();
      const y = event.clientY + window.scrollY;
      tracks.moveTo(event.clientX, y, performance.now());
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const lift = () => tracks.lift();

    page.addEventListener("pointermove", follow);
    page.addEventListener("pointerleave", lift);
    return () => {
      page.removeEventListener("pointermove", follow);
      page.removeEventListener("pointerleave", lift);
      cancelAnimationFrame(frame);
    };
  }, [canvas]);
}

/** Clears the canvas and keeps it as sharp as the screen. */
function fitToWindow(
  element: HTMLCanvasElement,
  context: CanvasRenderingContext2D,
) {
  const scale = window.devicePixelRatio;
  const width = Math.round(element.clientWidth * scale);
  const height = Math.round(element.clientHeight * scale);
  if (element.width !== width || element.height !== height) {
    element.width = width;
    element.height = height;
  }
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.clearRect(0, 0, width, height);
  context.setTransform(scale, 0, 0, scale, 0, 0);
}
