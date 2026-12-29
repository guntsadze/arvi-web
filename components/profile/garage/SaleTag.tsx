import Link from "next/link";
import { formatPrice } from "@/components/marketplace/listing/formatPrice";
import { openHere } from "@/lib/openHere";
import type { CarListing } from "@/types/car.types";

interface SaleTagProps {
  listing: CarListing;
  onOpen: () => void;
}

/** The price on the photo of a car that is for sale. It opens the listing. */
export const SaleTag = ({ listing, onOpen }: SaleTagProps) => (
  <Link
    href={`/listings/${listing.id}`}
    onClick={(event) => openHere(event, onOpen)}
    className="pop-in absolute top-3 left-3 rounded-md bg-primary px-3 py-1.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-hover"
  >
    იყიდება · {formatPrice(listing)}
  </Link>
);
