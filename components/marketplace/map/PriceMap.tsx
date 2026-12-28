import { useState } from "react";
import { ZoomOut } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useElementSize } from "@/hooks/useElementSize";
import { cn } from "@/lib/utils";
import type { PlacedListing } from "@/types/listingMap.types";
import { MapGrid } from "./MapGrid";
import { MapPin } from "./MapPin";
import { isInView, viewOf } from "./mapView";
import { PinDetails } from "./PinDetails";
import { pinsOf, type Pin } from "./pins";

const GAP = { x: 52, y: 36 };
const SMALL_GAP = { x: 32, y: 22 };

interface PriceMapProps {
  listings: PlacedListing[];
  openId: string | null;
  onOpen: (id: string) => void;
  /** These have the same year and price: no zoom can tell them apart. */
  onSamePlace: (listings: PlacedListing[]) => void;
}

/** Newer cars to the right, dearer ones higher. A strip while one is open. */
export function PriceMap(props: PriceMapProps) {
  const { listings, openId, onOpen, onSamePlace } = props;
  const { element, size } = useElementSize<HTMLDivElement>();
  const [zoomedTo, setZoomedTo] = useState<PlacedListing[] | null>(null);
  const [hovered, setHovered] = useState<Pin | null>(null);

  const isStrip = openId !== null;
  const gap = isStrip ? SMALL_GAP : GAP;
  const view = viewOf(zoomedTo ?? listings);
  const visible = listings.filter((listing) => isInView(listing, view));
  const isOpen = ({ id }: PlacedListing) => id === openId;
  // The open one stands alone, so it is never hidden among others.
  const pins = size
    ? [
        ...pinsOf(
          visible.filter((l) => !isOpen(l)),
          view,
          size,
          gap,
        ),
        ...pinsOf(visible.filter(isOpen), view, size, gap),
      ]
    : [];

  const split = (together: PlacedListing[]) => {
    setHovered(null);
    if (!size) return;
    const closer = pinsOf(together, viewOf(together), size, gap);
    if (closer.length > 1) setZoomedTo(together);
    else onSamePlace(together);
  };

  return (
    <div
      ref={element}
      className={cn(
        // No transition: the open car scrolls to its place right away.
        "relative overflow-hidden",
        isStrip ? "h-32" : "h-[calc(100vh-12rem)] min-h-96",
      )}
    >
      {size && <MapGrid view={view} size={size} />}
      {pins.map((pin) => (
        <MapPin
          key={pin.listings[0].id}
          pin={pin}
          isOpen={isOpen(pin.listings[0])}
          isDimmed={isStrip && !isOpen(pin.listings[0])}
          isSmall={isStrip}
          onOpen={(id) => {
            setHovered(null);
            onOpen(id);
          }}
          onSplit={split}
          onHover={setHovered}
        />
      ))}
      {hovered && size && !isStrip && <PinDetails pin={hovered} size={size} />}
      {zoomedTo && (
        <Button
          variant="secondary"
          size="sm"
          className="absolute top-2 right-2 z-10"
          onClick={() => setZoomedTo(null)}
        >
          <ZoomOut size={16} />
          მთლიანი რუკა
        </Button>
      )}
    </div>
  );
}
