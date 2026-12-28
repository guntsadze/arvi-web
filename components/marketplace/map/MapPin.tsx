import type { MouseEvent } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { PlacedListing } from "@/types/listingMap.types";
import { photoOf, PinPhoto } from "./PinPhoto";
import type { Pin } from "./pins";

interface MapPinProps {
  pin: Pin;
  isOpen: boolean;
  /** Whether another car is open: the rest step back. */
  isDimmed: boolean;
  isSmall: boolean;
  onOpen: (id: string) => void;
  onSplit: (listings: PlacedListing[]) => void;
  onHover: (pin: Pin | null) => void;
}

/** A photo on the map. One car opens; several bring the map closer. */
export function MapPin(props: MapPinProps) {
  const { pin, isOpen, isDimmed, isSmall, onOpen, onSplit, onHover } = props;
  const { listings, x, y } = pin;
  const [listing] = listings;
  const others = listings.length - 1;

  const shared = {
    style: { left: x, top: y },
    onPointerEnter: () => onHover(pin),
    onPointerLeave: () => onHover(null),
    onFocus: () => onHover(pin),
    onBlur: () => onHover(null),
    className: cn(
      "absolute -translate-x-1/2 -translate-y-1/2 rounded-md ring-2 ring-background transition-[scale,opacity] hover:z-10 hover:scale-125 hover:opacity-100",
      isSmall ? "h-6 w-9" : "h-10 w-15",
      isOpen && "z-10 scale-125 ring-highlight",
      isDimmed && "opacity-50",
    ),
  };

  if (others > 0) {
    return (
      <button
        type="button"
        aria-label={`${listings.length} მანქანა`}
        onClick={() => onSplit(listings)}
        {...shared}
      >
        <PinPhoto listing={listings.find(photoOf) ?? listing} />
        <span className="absolute -top-2 -right-2 rounded-md bg-highlight px-1 text-2xs font-semibold text-background">
          +{others}
        </span>
      </button>
    );
  }

  // Still a link: it can be copied or opened in a new tab.
  const handleClick = (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    onOpen(listing.id);
  };

  return (
    <Link
      href={`/listings/${listing.id}`}
      aria-label={listing.title}
      aria-current={isOpen || undefined}
      onClick={handleClick}
      {...shared}
    >
      <PinPhoto listing={listing} />
    </Link>
  );
}
