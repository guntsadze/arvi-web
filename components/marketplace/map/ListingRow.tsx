import { useEffect, useRef, type MouseEvent } from "react";
import Link from "next/link";
import { formatPrice } from "@/components/marketplace/listing/formatPrice";
import type { MapListing } from "@/types/listingMap.types";
import { PinPhoto } from "./PinPhoto";

interface ListingRowProps {
  title: string;
  listings: MapListing[];
  onOpen: (id: string) => void;
  /** Brings the row into sight each time it gets other listings. */
  scrollsIntoView?: boolean;
}

/** Listings under the map that can't be told apart on it. */
export function ListingRow(props: ListingRowProps) {
  const { title, listings, onOpen, scrollsIntoView = false } = props;
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!scrollsIntoView) return;
    section.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [scrollsIntoView, listings]);

  if (listings.length === 0) return null;

  const handleClick = (event: MouseEvent, id: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    onOpen(id);
  };

  return (
    <section ref={section} className="scroll-mb-6">
      <h2 className="mb-2 font-semibold text-text-primary">{title}</h2>
      <ul className="flex flex-wrap gap-x-6 gap-y-3">
        {listings.map((listing) => (
          <li key={listing.id}>
            <Link
              href={`/listings/${listing.id}`}
              onClick={(event) => handleClick(event, listing.id)}
              className="group flex items-center gap-3 text-sm"
            >
              <span className="h-12 w-18">
                <PinPhoto listing={listing} />
              </span>
              <span>
                <span className="block font-medium text-text-primary group-hover:underline">
                  {listing.title}
                </span>
                <span className="text-text-secondary">
                  {formatPrice(listing)}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
