import { useEffect, type RefObject } from "react";

const FADE_MS = 900;
const BRIGHTNESS = 0.2;

/**
 * Lights up the tile of the floor under the mouse and lets it fade. `room` is
 * the element around the floor whose mouse it follows.
 */
export function useTileTrail(
  floor: RefObject<SVGSVGElement | null>,
  room: string,
) {
  useEffect(() => {
    // The cars lie over the floor, so it can't hear the mouse by itself.
    const around = floor.current?.closest<HTMLElement>(room);
    if (!around || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;

    const lightTile = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const tile = document
        .elementsFromPoint(event.clientX, event.clientY)
        .find((element) => element.parentElement === floor.current);
      tile?.animate([{ fillOpacity: BRIGHTNESS }, { fillOpacity: 0 }], FADE_MS);
    };

    around.addEventListener("pointermove", lightTile);
    return () => around.removeEventListener("pointermove", lightTile);
  }, [floor, room]);
}
