import { useEffect, useEffectEvent, useRef, useState } from "react";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { marketplaceService } from "@/services/marketplace.service";
import type { ListingFilters } from "@/types/listing.types";
import type { MapListing } from "@/types/listingMap.types";

/** Everything the filters find, for the map. The old cars stay until the new ones come. */
export function useMapListings(filters: ListingFilters) {
  const [listings, setListings] = useState<MapListing[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  // Tells the answer to the newest request from late ones.
  const lastRequest = useRef(0);

  const load = async () => {
    const request = ++lastRequest.current;
    const isLate = () => request !== lastRequest.current;
    try {
      const found = await marketplaceService.getMap(filters);
      if (isLate()) return;
      setListings(found);
      setError(null);
    } catch (err) {
      if (!isLate()) {
        setError(getApiErrorMessage(err, "განცხადებები ვერ ჩაიტვირთა"));
      }
    }
  };

  const loadFound = useEffectEvent(load);
  useEffect(() => {
    void loadFound();
  }, [filters]);

  return { listings, error, reload: load };
}
