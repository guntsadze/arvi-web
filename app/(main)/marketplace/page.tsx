"use client";

import { Suspense, useState } from "react";
import { Loader2, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { ListingFilterBar } from "@/components/marketplace/search/ListingFilterBar";
import { ListingGrid } from "@/components/marketplace/search/ListingGrid";
import { NO_FILTERS } from "@/components/marketplace/search/listingFilters";
import { useDebounce } from "@/hooks/useDebounce";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { marketplaceService } from "@/services/marketplace.service";
import type { ListingSummary } from "@/types/listing.types";

const PAGE_SIZE = 24;

export default function MarketplacePage() {
  const [filters, setFilters] = useState(NO_FILTERS);
  const search = useDebounce(filters, 400);
  const {
    data: listings,
    loading,
    error,
    refresh,
  } = useInfiniteScroll<ListingSummary>(
    (page) => marketplaceService.searchListings(page, search, PAGE_SIZE),
    [search],
  );
  const nothingFound = !loading && !error && listings.length === 0;

  return (
    <div className="min-h-screen bg-background text-text-primary">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <PageHeader title="მარკეტი" />
        <ListingFilterBar filters={filters} onChange={setFilters} />

        {/* The grid reads the address, which a prebuilt page doesn't have yet. */}
        <Suspense>
          <ListingGrid listings={listings} loading={loading} />
        </Suspense>

        {nothingFound && (
          <div className="flex flex-col items-center rounded-3xl border border-dashed border-border bg-surface-1/20 py-20">
            <SlidersHorizontal size={48} className="mb-4 text-text-muted" />
            <p className="text-xl font-medium text-text-secondary">
              განცხადება ვერ მოიძებნა
            </p>
          </div>
        )}

        {error && (
          <div className="flex flex-col items-center gap-4 py-12">
            <p className="text-sm text-error">{error}</p>
            <Button variant="secondary" onClick={refresh}>
              თავიდან ცდა
            </Button>
          </div>
        )}

        {loading && (
          <div className="flex justify-center py-12">
            <Loader2 className="animate-spin" aria-label="იტვირთება" />
          </div>
        )}
      </div>
    </div>
  );
}
