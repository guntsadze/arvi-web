import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { marketplaceService } from "@/services/marketplace.service";
import type { ListingSummary } from "@/types/listing.types";
import { ListingRow } from "./ListingRow";
import { SideList } from "./SideList";

interface MarketListProps {
  pageSize: number;
  isHidden: boolean;
  isAboveFilter: boolean;
}

/** The newest cars for sale. One unfolds at a time. */
export function MarketList({ pageSize, ...place }: MarketListProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <SideList<ListingSummary>
      icon={ShoppingBag}
      title="მარკეტი"
      href="/marketplace"
      {...place}
      emptyText="განცხადება არ არის"
      fetchPage={(page) =>
        marketplaceService.searchListings(page, {}, pageSize)
      }
      renderItem={(listing) => (
        <ListingRow
          listing={listing}
          isOpen={listing.id === openId}
          onToggle={() => setOpenId(listing.id === openId ? null : listing.id)}
        />
      )}
    />
  );
}
