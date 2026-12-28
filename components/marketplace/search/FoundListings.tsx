import { Loader2 } from "lucide-react";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { marketplaceService } from "@/services/marketplace.service";
import type { ListingFilters, ListingSummary } from "@/types/listing.types";
import { ListingGrid } from "./ListingGrid";
import { LoadFailed } from "./LoadFailed";
import { NothingFound } from "./NothingFound";

const PAGE_SIZE = 24;

/** The market as cards, loaded as the page scrolls. */
export function FoundListings({ filters }: { filters: ListingFilters }) {
  const {
    data: listings,
    loading,
    error,
    refresh,
  } = useInfiniteScroll<ListingSummary>(
    (page) => marketplaceService.searchListings(page, filters, PAGE_SIZE),
    [filters],
  );

  return (
    <>
      <ListingGrid listings={listings} loading={loading} />
      {!loading && !error && listings.length === 0 && <NothingFound />}
      {error && <LoadFailed message={error} onRetry={refresh} />}
      {loading && (
        <div className="flex justify-center py-12">
          <Loader2 className="animate-spin" aria-label="იტვირთება" />
        </div>
      )}
    </>
  );
}
