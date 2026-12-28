import { useState } from "react";
import { MapSkeleton } from "@/components/loaders/MapSkeleton";
import { LoadFailed } from "@/components/marketplace/search/LoadFailed";
import { NothingFound } from "@/components/marketplace/search/NothingFound";
import { OpenListing } from "@/components/marketplace/search/OpenListing";
import { ItemMenu } from "@/components/photo-map/ItemMenu";
import { ItemRow } from "@/components/photo-map/ItemRow";
import { MARKET_MAP_HEIGHT } from "@/components/photo-map/mapHeights";
import { useMapListings } from "@/hooks/useMapListings";
import { useOpenItem } from "@/hooks/useOpenItem";
import type { ListingFilters } from "@/types/listing.types";
import { sortByPlace, type PlacedListing } from "./listingItem";
import { PriceMap } from "./PriceMap";

/** The market as a map of prices. A chosen car unfolds under it. */
export function MarketMap({ filters }: { filters: ListingFilters }) {
  const { listings, error, reload } = useMapListings(filters);
  const { openId, open, close } = useOpenItem("listing");
  const [samePlace, setSamePlace] = useState<PlacedListing[]>([]);

  if (error) return <LoadFailed message={error} onRetry={reload} />;
  if (!listings) return <MapSkeleton className={MARKET_MAP_HEIGHT} />;

  const { placed, toAgree, others } = sortByPlace(listings);

  // What has no place on the map.
  const unplaced = [
    { title: "ფასი შეთანხმებით", items: toAgree },
    { title: "სხვა განცხადებები", items: others },
  ];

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
          {!openId && (
            // Old and dear: the emptiest corner. The prices stay readable.
            <div className="absolute top-2 left-24 z-20 flex gap-2">
              {unplaced.map((list) => (
                <ItemMenu
                  key={list.title}
                  {...list}
                  align="left"
                  onOpen={open}
                />
              ))}
              {samePlace.length > 0 && (
                <ItemMenu
                  title="ერთი წელი და ფასი"
                  items={samePlace}
                  align="left"
                  startsOpen
                  onOpen={open}
                  onClose={() => setSamePlace([])}
                />
              )}
            </div>
          )}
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
        placed.length === 0 &&
        unplaced.map((list) => (
          <ItemRow key={list.title} {...list} onOpen={open} />
        ))
      )}
    </div>
  );
}
