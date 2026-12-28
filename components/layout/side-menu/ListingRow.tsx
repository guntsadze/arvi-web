import { useEffect, useRef } from "react";
import { Car as CarIcon } from "lucide-react";
import { formatPrice } from "@/components/marketplace/listing/formatPrice";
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

  // Unfolded it is about as tall as the list, so it goes to the top of it.
  useEffect(() => {
    const list = row.current?.closest("[data-side-list]");
    if (!isOpen || !row.current || !list) return;
    list.scrollTop +=
      row.current.getBoundingClientRect().top -
      list.getBoundingClientRect().top;
    // On a low screen the list itself may be out of sight.
    row.current.scrollIntoView({ block: "nearest" });
  }, [isOpen]);

  return (
    <div ref={row}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="group block w-full text-left"
      >
        <SideRow
          // The unfolded part has the same photo, only larger.
          picture={!isOpen && <SidePhoto url={photo?.url} icon={CarIcon} />}
          title={listing.title}
          details={[formatPrice(listing), listing.location]}
          isOpen={isOpen}
        />
      </button>
      {isOpen && <ListingDetails listing={listing} />}
    </div>
  );
}
