import { cn } from "@/lib/utils";
import type { MapItem } from "./mapItem";
import type { MapSize } from "./mapLayout";
import type { Pin } from "./pins";

const MOST_ITEMS = 4;

/** What is under the mouse, on the side of the photo that has more room. */
export function PinDetails(props: { pin: Pin<MapItem>; size: MapSize }) {
  const { pin, size } = props;
  const { x, y, items } = pin;
  const others = items.length - MOST_ITEMS;

  return (
    <div
      style={{ left: x, top: y }}
      className={cn(
        "pointer-events-none absolute z-20 w-max max-w-64 space-y-2 rounded-md bg-surface-2 px-3 py-2 text-sm",
        x < size.width / 2 ? "ml-12" : "-ml-12 -translate-x-full",
        y > size.height / 2 && "-translate-y-full",
      )}
    >
      {items.slice(0, MOST_ITEMS).map(({ id, title, facts, note }) => (
        <div key={id}>
          <p className="font-semibold text-text-primary">{title}</p>
          <p className="text-text-secondary">{facts}</p>
          {note && <p className="font-semibold text-text-primary">{note}</p>}
        </div>
      ))}
      {others > 0 && <p className="text-text-secondary">და კიდევ {others}</p>}
    </div>
  );
}
