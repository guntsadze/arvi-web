import { useState, type ReactNode } from "react";
import { useElementSize } from "@/hooks/useElementSize";
import { cn } from "@/lib/utils";
import { MapGrid } from "./MapGrid";
import type { MapItem } from "./mapItem";
import type { LayoutFor } from "./mapLayout";
import { MapPin } from "./MapPin";
import { PinDetails } from "./PinDetails";
import { pinsOf, type Pin } from "./pins";

const GAP = { x: 52, y: 36 };
const SMALL_GAP = { x: 32, y: 22 };

interface PhotoMapProps<T> {
  items: T[];
  layoutFor: LayoutFor<T>;
  openId: string | null;
  onOpen: (id: string) => void;
  /**
   * A click on several in one place. `comesApart` tells whether another layout
   * would show them separately.
   */
  onTogether: (
    items: T[],
    comesApart: (layoutFor: LayoutFor<T>) => boolean,
  ) => void;
  className?: string;
  /** Lies over the map. */
  children?: ReactNode;
}

/** Cars as photos on two axes. A thin strip while one of them is open. */
export function PhotoMap<T extends MapItem>(props: PhotoMapProps<T>) {
  const { items, layoutFor, openId, onOpen, onTogether, className, children } =
    props;
  const { element, size } = useElementSize<HTMLDivElement>();
  const [hovered, setHovered] = useState<Pin<T> | null>(null);

  const isStrip = openId !== null;
  const gap = isStrip ? SMALL_GAP : GAP;
  const layout = size && layoutFor(size);
  // The open one stands alone, so it is never hidden among others.
  const pins = layout
    ? [
        ...pinsOf(
          items.filter(({ id }) => id !== openId),
          layout.place,
          gap,
        ),
        ...pinsOf(
          items.filter(({ id }) => id === openId),
          layout.place,
          gap,
        ),
      ]
    : [];

  const split = (together: T[]) => {
    setHovered(null);
    if (!size) return;
    onTogether(
      together,
      (closer) => pinsOf(together, closer(size).place, gap).length > 1,
    );
  };

  return (
    <div
      ref={element}
      className={cn("relative overflow-hidden", isStrip ? "h-32" : className)}
    >
      {layout && <MapGrid xTicks={layout.xTicks} yTicks={layout.yTicks} />}
      {pins.map((pin) => {
        const isOpen = pin.items[0].id === openId;
        return (
          <MapPin
            key={pin.items[0].id}
            pin={pin}
            isOpen={isOpen}
            isDimmed={isStrip && !isOpen}
            isSmall={isStrip}
            onOpen={(id) => {
              setHovered(null);
              onOpen(id);
            }}
            onSplit={split}
            onHover={setHovered}
          />
        );
      })}
      {hovered && size && !isStrip && <PinDetails pin={hovered} size={size} />}
      {children}
    </div>
  );
}
