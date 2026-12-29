import { HoverLink } from "@/components/ui/HoverLink";
import { formatNumber } from "@/lib/formatNumber";
import { CarPhoto } from "@/components/profile/garage/CarPhoto";
import { UserPhoto } from "@/components/user/UserPhoto";
import {
  FUEL_TYPES,
  labelOf,
  TRANSMISSION_TYPES,
} from "@/constants/carOptions";
import { openHere } from "@/lib/openHere";
import type { CarWithOwner } from "@/services/cars/cars.service";

interface CarRowProps {
  car: CarWithOwner;
  onOpen: () => void;
}

/** A car in the cars list. The row opens the car, the owner opens the profile. */
export function CarRow({ car, onOpen }: CarRowProps) {
  const engine = [
    labelOf(TRANSMISSION_TYPES, car.transmission),
    labelOf(FUEL_TYPES, car.fuelType),
  ];

  return (
    <li className="rise-in relative flex items-center gap-4 px-4 py-3 transition-colors hover:bg-surface-1-hover">
      <div className="relative aspect-[16/10] w-28 shrink-0 overflow-hidden rounded-md sm:w-36">
        <CarPhoto car={car} sizes="144px" iconSize={32} />
      </div>

      <div className="min-w-0 flex-1 space-y-1 sm:flex sm:items-center sm:gap-4 sm:space-y-0">
        <div className="min-w-0 sm:flex-1">
          <h2 className="flex text-base font-semibold text-text-primary">
            {/* The link's ::after covers the row, so a click anywhere opens it. */}
            <HoverLink
              href={`/cars/${car.id}`}
              onClick={(event) => openHere(event, onOpen)}
              className="truncate after:absolute after:inset-0"
            >
              {car.make} {car.model}
            </HoverLink>
          </h2>
          <p className="text-sm text-text-secondary">{car.year}</p>
        </div>

        <div className="min-w-0 text-sm text-text-secondary sm:flex-1">
          {car.mileage != null && (
            <p className="truncate">{formatNumber(car.mileage)} კმ</p>
          )}
          <p className="truncate">{engine.filter(Boolean).join(" · ")}</p>
        </div>

        <HoverLink
          href={`/profile/${car.user.username || car.user.id}`}
          className="relative z-10 flex w-fit max-w-full min-w-0 items-center gap-2 text-sm text-text-secondary hover:text-text-primary sm:w-40"
        >
          <UserPhoto avatar={car.user.avatar} size="sm" />
          <span className="truncate">@{car.user.username || car.user.id}</span>
        </HoverLink>
      </div>
    </li>
  );
}
