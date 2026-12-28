import { useState } from "react";
import { ZoomOut } from "lucide-react";
import { MARKET_MAP_HEIGHT } from "@/components/photo-map/mapHeights";
import { PhotoMap } from "@/components/photo-map/PhotoMap";
import { Button } from "@/components/ui/Button";
import type { PlacedListing } from "./listingItem";
import { isInView, layoutOf, viewOf } from "./mapView";

interface PriceMapProps {
  listings: PlacedListing[];
  openId: string | null;
  onOpen: (id: string) => void;
  /** These have the same year and price: no zoom can tell them apart. */
  onSamePlace: (listings: PlacedListing[]) => void;
}

/** Newer cars to the right, dearer ones higher. */
export function PriceMap(props: PriceMapProps) {
  const { listings, openId, onOpen, onSamePlace } = props;
  const [zoomedTo, setZoomedTo] = useState<PlacedListing[] | null>(null);
  const view = viewOf(zoomedTo ?? listings);

  return (
    <PhotoMap
      items={listings.filter((listing) => isInView(listing, view))}
      layoutFor={layoutOf(view)}
      openId={openId}
      onOpen={onOpen}
      onTogether={(together, comesApart) =>
        comesApart(layoutOf(viewOf(together)))
          ? setZoomedTo(together)
          : onSamePlace(together)
      }
      className={MARKET_MAP_HEIGHT}
    >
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
    </PhotoMap>
  );
}
