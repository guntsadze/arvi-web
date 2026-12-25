import Link from "next/link";
import { Car as CarIcon } from "lucide-react";
import type { Car } from "@/services/search.service";

interface FoundCarProps {
  car: Car;
  onOpen: () => void;
}

/** A car among the search results. One that is for sale opens in the market. */
export function FoundCar({ car, onOpen }: FoundCarProps) {
  const listing = car.listings?.[0];

  return (
    <Link
      href={listing ? `/marketplace?listing=${listing.id}` : `/cars/${car.id}`}
      onClick={onOpen}
      className="flex items-center gap-3 px-4 py-3 hover:bg-surface-1-hover transition-colors"
    >
      <CarIcon className="text-accent" size={20} />
      <div className="flex-1">
        <div className="text-text-primary font-medium">
          {car.make} {car.model}
        </div>
        {car.nickname && (
          <div className="text-text-secondary text-sm">„{car.nickname}“</div>
        )}
        <div className="text-text-secondary text-xs">
          by @{car.user.username}
        </div>
      </div>
    </Link>
  );
}
