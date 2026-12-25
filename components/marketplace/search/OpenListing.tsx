import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { ListingView } from "@/components/marketplace/listing/ListingView";
import type { ListingDetails, ListingSummary } from "@/types/listing.types";

interface OpenListingProps {
  listing: ListingSummary;
  onClose: () => void;
  onChange: (changes: Partial<ListingDetails>) => void;
  onRemoved: () => void;
}

/** A listing unfolded across the whole width of the list, under its own row. */
export function OpenListing(props: OpenListingProps) {
  const { listing, onClose, onChange, onRemoved } = props;
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    section.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <section
      ref={section}
      aria-label={listing.title}
      // Tall from the start: the page must be long enough to scroll to it
      // before the listing has loaded.
      className="col-span-full min-h-screen scroll-mt-4 rounded-md border border-highlight/60 bg-card p-4"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="min-w-0 truncate text-xl font-bold">{listing.title}</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="დახურვა"
          className="shrink-0 p-2 text-text-secondary transition-colors hover:text-text-primary"
        >
          <X size={22} />
        </button>
      </div>
      <ListingView id={listing.id} onChange={onChange} onRemoved={onRemoved} />
    </section>
  );
}
