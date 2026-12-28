import { useState } from "react";
import { Loader2 } from "lucide-react";
import { LoadFailed } from "@/components/marketplace/search/LoadFailed";
import { NothingFound } from "@/components/marketplace/search/NothingFound";
import { OpenListing } from "@/components/marketplace/search/OpenListing";
import { useMapListings } from "@/hooks/useMapListings";
import { useOpenItem } from "@/hooks/useOpenItem";
import type { ListingFilters } from "@/types/listing.types";
import type { MapListing } from "@/types/listingMap.types";
import { ListingRow } from "./ListingRow";
import { splitByPlace } from "./mapView";
import { PriceMap } from "./PriceMap";

/** The market as a map of prices. A chosen car unfolds under it. */
export function MarketMap({ filters }: { filters: ListingFilters }) {
  const { listings, error, reload } = useMapListings(filters);
  const { openId, open, close } = useOpenItem("listing");
  const [samePlace, setSamePlace] = useState<MapListing[]>([]);

  if (error) return <LoadFailed message={error} onRetry={reload} />;
  if (!listings) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="animate-spin" aria-label="იტვირთება" />
      </div>
    );
  }

  const { placed, unplaced } = splitByPlace(listings);
  const toAgree = unplaced.filter(({ price }) => price <= 0);
  const others = unplaced.filter(({ price }) => price > 0);

  return (
    <div>
      {placed.length > 0 && (
        // It stays in sight while the open car is read.
        <div className="sticky top-16 z-20 bg-background">
          <PriceMap
            // A new search starts with the whole map.
            key={JSON.stringify(filters)}
            listings={placed}
            openId={openId}
            onOpen={open}
            onSamePlace={setSamePlace}
          />
        </div>
      )}
      {listings.length === 0 && !openId && <NothingFound />}

      {openId ? (
        <div className="pt-4">
          <OpenListing
            key={openId}
            id={openId}
            title={listings.find(({ id }) => id === openId)?.title}
            className="scroll-mt-52"
            onClose={close}
            onChange={() => void reload()}
            onRemoved={() => {
              close();
              void reload();
            }}
          />
        </div>
      ) : (
        <div className="space-y-6 pt-4">
          <ListingRow
            title="ერთი წელი და ფასი"
            listings={samePlace}
            scrollsIntoView
            onOpen={open}
          />
          <ListingRow
            title="ფასი შეთანხმებით"
            listings={toAgree}
            onOpen={open}
          />
          <ListingRow
            title="სხვა განცხადებები"
            listings={others}
            onOpen={open}
          />
        </div>
      )}
    </div>
  );
}
