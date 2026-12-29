import type { MouseEvent } from "react";
import { formatNumber } from "@/lib/formatNumber";
import { HoverLink } from "@/components/ui/HoverLink";
import { CarImage } from "@/components/cars/CarImage";
import { CarSilhouette } from "@/components/cars/carForm/CarSilhouette";
import { formatPrice } from "@/components/marketplace/listing/formatPrice";
import { TiledFloor } from "@/components/ui/TiledFloor";
import { floorTiles } from "@/lib/floorTiles";
import { cn } from "@/lib/utils";
import type { ListingSummary } from "@/types/listing.types";

const FLOOR = floorTiles({
  width: 240,
  half: 6,
  farWidth: 26,
  nearWidth: 69,
  rows: [0, 16, 40, 76, 126],
});

interface ListingTileProps {
  listing: ListingSummary;
  isOpen: boolean;
  onToggle: () => void;
}

/** One listing in the marketplace grid: the car on the floor of a showroom. */
export function ListingTile({ listing, isOpen, onToggle }: ListingTileProps) {
  const { car } = listing;
  const facts = [
    car?.year,
    car?.mileage != null && `${formatNumber(car.mileage)} კმ`,
  ];

  // Still a link: it can be copied or opened in a new tab.
  const handleClick = (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    onToggle();
  };

  return (
    <HoverLink
      href={`/listings/${listing.id}`}
      onClick={handleClick}
      aria-expanded={isOpen}
      data-listing={listing.id}
      className={cn(
        "rise-in group relative isolate flex h-full flex-col overflow-hidden rounded-lg border bg-surface-1 p-4 transition-colors",
        isOpen ? "border-highlight" : "glass border-border",
      )}
    >
      <TiledFloor
        floor={FLOOR}
        room="a"
        className="inset-x-0 bottom-0 h-3/5 w-full mask-[linear-gradient(transparent,black_40%)]"
      />

      <h3 className="truncate text-lg font-semibold text-text-primary">
        {car ? `${car.make} ${car.model}` : listing.title}
      </h3>
      {/* The height is kept for a listing that has no facts. */}
      <p className="h-5 truncate text-sm text-text-secondary">
        {facts.filter(Boolean).join(" · ")}
      </p>

      <ListingPhoto listing={listing} />

      <div className="flex items-baseline justify-between gap-3">
        <p className="text-lg font-bold whitespace-nowrap text-text-primary">
          {formatPrice(listing)}
        </p>
        <p className="truncate text-sm text-text-secondary">
          {listing.location}
        </p>
      </div>
    </HoverLink>
  );
}

function ListingPhoto({ listing: { car } }: { listing: ListingSummary }) {
  const photo = car?.coverPhoto ?? car?.photos?.[0];

  return (
    <div className="relative my-4 flex aspect-3/2 items-center justify-center overflow-hidden rounded-md transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transform-none">
      {photo ? (
        <CarImage
          src={photo.url}
          sizes="(max-width: 640px) 100vw, 400px"
          bodyType={car?.bodyType}
        />
      ) : (
        <CarSilhouette bodyType={car?.bodyType ?? ""} />
      )}
    </div>
  );
}
