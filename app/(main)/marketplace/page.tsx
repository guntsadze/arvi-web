"use client";

import { Suspense, useEffect, useState } from "react";
import { MarketSkeleton } from "@/components/loaders/MarketSkeleton";
import { MarketMap } from "@/components/marketplace/map/MarketMap";
import { FoundListings } from "@/components/marketplace/search/FoundListings";
import { ListingFilterBar } from "@/components/marketplace/search/ListingFilterBar";
import { SwitchRow } from "@/components/ui/SwitchRow";
import { useDebounce } from "@/hooks/useDebounce";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearFilters } from "@/store/slices/listingFiltersSlice";

const VIEWS = [
  { value: "map", label: "რუკა" },
  { value: "grid", label: "ბადე" },
];

export default function MarketplacePage() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.listingFilters);
  const search = useDebounce(filters, 400);
  const [view, setView] = useState("map");
  // On a phone the cars of a map would lie on top of each other.
  const hasRoomForMap = useMediaQuery("(min-width: 64rem)");

  // The next visit starts with everything that is for sale.
  useEffect(() => () => void dispatch(clearFilters()), [dispatch]);

  return (
    <div className="px-4 py-10 text-text-primary lg:py-4">
      <h1 className="sr-only">მარკეტი</h1>
      <ListingFilterBar />
      {hasRoomForMap !== false && (
        <div className="mb-4 ml-auto w-44 max-lg:hidden">
          <SwitchRow
            label="ხედი"
            options={VIEWS}
            value={view}
            onChange={setView}
          />
        </div>
      )}

      {/* Both read the address, which a prebuilt page doesn't have yet. */}
      <Suspense fallback={<MarketSkeleton />}>
        {hasRoomForMap === null ? (
          <MarketSkeleton />
        ) : hasRoomForMap && view === "map" ? (
          <MarketMap filters={search} />
        ) : (
          <FoundListings filters={search} />
        )}
      </Suspense>
    </div>
  );
}
