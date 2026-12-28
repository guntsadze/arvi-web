import type { PlacedListing } from "@/types/listingMap.types";
import { xOf, yOf, type MapSize, type MapView } from "./mapView";

/** One car on the map, or several that would lie on top of each other. */
export interface Pin {
  x: number;
  y: number;
  listings: PlacedListing[];
}

/** How close two photos may come before they become one. */
export interface PinGap {
  x: number;
  y: number;
}

export function pinsOf(
  listings: PlacedListing[],
  view: MapView,
  size: MapSize,
  gap: PinGap,
): Pin[] {
  const pins: Pin[] = [];

  for (const listing of listings) {
    const x = xOf(listing.year, view, size);
    const y = yOf(listing.priceGel, view, size);
    const near = pins.find(
      (pin) => Math.abs(pin.x - x) < gap.x && Math.abs(pin.y - y) < gap.y,
    );
    if (near) near.listings.push(listing);
    else pins.push({ x, y, listings: [listing] });
  }
  return pins;
}
