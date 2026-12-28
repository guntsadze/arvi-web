import { useRef } from "react";
import { Car as CarIcon } from "lucide-react";
import { formatPrice } from "@/components/marketplace/listing/formatPrice";
import { Fold } from "@/components/ui/Fold";
import { useKeepOnTop } from "@/hooks/useKeepOnTop";
import type { ListingSummary } from "@/types/listing.types";
import { ListingDetails } from "./ListingDetails";
import { SidePhoto } from "./SidePhoto";
import { SideRow } from "./SideRow";

interface ListingRowProps {
  listing: ListingSummary;
  isOpen: boolean;
  onToggle: () => void;
}

/** One car for sale. A click unfolds it in place. */
export function ListingRow({ listing, isOpen, onToggle }: ListingRowProps) {
  const row = useRef<HTMLDivElement>(null);
  const photo = listing.car?.coverPhoto ?? listing.car?.photos?.[0];

  useKeepOnTop(row, isOpen);

  return (
    <div ref={row}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="group block w-full text-left"
      >
        <SideRow
          picture={<SidePhoto url={photo?.url} icon={CarIcon} />}
          title={listing.title}
          details={[formatPrice(listing), listing.location]}
          isOpen={isOpen}
        />
      </button>
      <Fold isOpen={isOpen}>
        <ListingDetails listing={listing} />
      </Fold>
    </div>
  );
}
