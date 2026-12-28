import type { Point } from "./mapLayout";

/** One photo on the map, or several that would lie on top of each other. */
export interface Pin<T> extends Point {
  items: T[];
}

/** `gap` is how close two photos may come before they become one. */
export function pinsOf<T>(
  items: T[],
  place: (item: T) => Point,
  gap: Point,
): Pin<T>[] {
  const pins: Pin<T>[] = [];

  for (const item of items) {
    const { x, y } = place(item);
    const near = pins.find(
      (pin) => Math.abs(pin.x - x) < gap.x && Math.abs(pin.y - y) < gap.y,
    );
    if (near) near.items.push(item);
    else pins.push({ x, y, items: [item] });
  }
  return pins;
}
