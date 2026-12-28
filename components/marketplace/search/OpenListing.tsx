import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { ListingView } from "@/components/marketplace/listing/ListingView";
import { cn } from "@/lib/utils";
import type { ListingDetails } from "@/types/listing.types";

interface OpenListingProps {
  id: string;
  /** Unknown for a listing that the filters leave out. */
  title?: string;
  className?: string;
  onClose: () => void;
  onChange: (changes: Partial<ListingDetails>) => void;
  onRemoved: () => void;
}

/** A listing unfolded across the whole width of the list, under its own row. */
export function OpenListing(props: OpenListingProps) {
  const { id, title, className, onClose, onChange, onRemoved } = props;
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    section.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <section
      ref={section}
      aria-label={title ?? "განცხადება"}
      className={cn(
        "@container relative col-span-full scroll-mt-20 rounded-md bg-surface-2/40 p-4",
        className,
      )}
    >
      {/* Beside the title. On a narrow list the photo is there instead. */}
      <button
        type="button"
        onClick={onClose}
        aria-label="დახურვა"
        className="mb-2 ml-auto block p-1 text-text-secondary transition-colors hover:text-text-primary @xl:absolute @xl:top-4 @xl:right-4 @xl:mb-0"
      >
        <X size={22} />
      </button>
      <ListingView id={id} onChange={onChange} onRemoved={onRemoved} />
    </section>
  );
}
