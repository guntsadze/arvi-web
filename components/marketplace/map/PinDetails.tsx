import { formatPrice } from "@/components/marketplace/listing/formatPrice";
import { cn } from "@/lib/utils";
import type { MapSize } from "./mapView";
import type { Pin } from "./pins";

const MOST_CARS = 4;

/** What is under the mouse, on the side of the photo that has more room. */
export function PinDetails({ pin, size }: { pin: Pin; size: MapSize }) {
  const { x, y, listings } = pin;
  const others = listings.length - MOST_CARS;

  return (
    <div
      style={{ left: x, top: y }}
      className={cn(
        "pointer-events-none absolute z-20 w-max max-w-64 space-y-2 rounded-md bg-surface-2 px-3 py-2 text-sm",
        x < size.width / 2 ? "ml-12" : "-ml-12 -translate-x-full",
        y > size.height / 2 && "-translate-y-full",
      )}
    >
      {listings.slice(0, MOST_CARS).map((listing) => (
        <div key={listing.id}>
          <p className="font-semibold text-text-primary">
            {listing.car?.make} {listing.car?.model}
          </p>
          <p className="text-text-secondary">
            {[
              listing.year,
              listing.car?.mileage != null &&
                `${listing.car.mileage.toLocaleString()} კმ`,
              listing.location,
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
          <p className="font-semibold text-text-primary">
            {formatPrice(listing)}
          </p>
        </div>
      ))}
      {others > 0 && <p className="text-text-secondary">და კიდევ {others}</p>}
    </div>
  );
}
