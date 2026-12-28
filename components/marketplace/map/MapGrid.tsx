import { xOf, yOf, type MapSize, type MapView } from "./mapView";
import { priceTicks, yearTicks } from "./ticks";

const YEAR_WIDTH = 80;
const PRICE_HEIGHT = 60;

interface MapGridProps {
  view: MapView;
  size: MapSize;
}

/** Thin lines with the years below and the prices on the left. */
export function MapGrid({ view, size }: MapGridProps) {
  const years = yearTicks(view.years, size.width / YEAR_WIDTH);
  const prices = priceTicks(view.prices, size.height / PRICE_HEIGHT);

  return (
    <div aria-hidden className="text-xs text-text-secondary">
      {years.map((year) => (
        <div
          key={year}
          style={{ left: xOf(year, view, size) }}
          className="absolute top-0 bottom-7 w-px bg-surface-2"
        >
          <span className="absolute top-full left-0 -translate-x-1/2 pt-1">
            {year}
          </span>
        </div>
      ))}
      {prices.map((price) => (
        <div
          key={price}
          style={{ top: yOf(price, view, size) }}
          className="absolute inset-x-0 h-px bg-surface-2"
        >
          <span className="absolute bottom-1 left-0">
            {price.toLocaleString()} ₾
          </span>
        </div>
      ))}
    </div>
  );
}
