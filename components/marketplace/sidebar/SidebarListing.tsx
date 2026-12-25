import { useEffect, useRef } from "react";
import Image from "next/image";
import { Car, ChevronDown, MapPin } from "lucide-react";
import { formatPrice } from "@/components/marketplace/listing/formatPrice";
import { cn } from "@/lib/utils";
import type { ListingSummary } from "@/types/listing.types";
import { SidebarListingDetails } from "./SidebarListingDetails";

interface SidebarListingProps {
  listing: ListingSummary;
  isOpen: boolean;
  onToggle: () => void;
  onLeave: () => void;
}

/** One car for sale in the side menu. A click unfolds it in place. */
export function SidebarListing(props: SidebarListingProps) {
  const { listing, isOpen, onToggle, onLeave } = props;
  const row = useRef<HTMLLIElement>(null);

  // The unfolded part may end up below the edge of the menu.
  useEffect(() => {
    if (isOpen) row.current?.scrollIntoView({ block: "nearest" });
  }, [isOpen]);

  return (
    <li
      ref={row}
      // The list's heading stays on top while scrolling.
      className={cn("scroll-mt-10", isOpen && "bg-surface-2/50")}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="group flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors hover:bg-surface-1-hover/30"
      >
        {!isOpen && <Thumbnail listing={listing} />}
        <span className="min-w-0 flex-1">
          <span
            className={cn(
              "block truncate font-bold group-hover:text-accent",
              isOpen
                ? "text-sm text-text-primary"
                : "text-[11px] text-text-secondary",
            )}
          >
            {listing.title}
          </span>
          <span className="mt-0.5 flex items-center gap-2 text-[11px]">
            <span className={cn("shrink-0 font-black", isOpen && "text-base")}>
              {formatPrice(listing)}
            </span>
            {listing.location && (
              <span className="flex min-w-0 items-center gap-0.5 text-text-secondary">
                <MapPin size={10} className="shrink-0" />
                <span className="truncate">{listing.location}</span>
              </span>
            )}
          </span>
        </span>
        <ChevronDown
          size={14}
          className={cn(
            "shrink-0 text-text-secondary transition-transform",
            isOpen && "rotate-180",
          )}
        />
      </button>
      {isOpen && <SidebarListingDetails listing={listing} onLeave={onLeave} />}
    </li>
  );
}

function Thumbnail({ listing }: { listing: ListingSummary }) {
  const photo = listing.car?.coverPhoto ?? listing.car?.photos?.[0];

  return (
    <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden border border-border">
      {photo ? (
        <Image
          src={photo.url}
          alt=""
          fill
          sizes="40px"
          className="object-cover"
        />
      ) : (
        <Car size={16} className="text-text-secondary" />
      )}
    </span>
  );
}
