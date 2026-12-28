import type { MouseEvent } from "react";
import Link from "next/link";
import { CarPhoto } from "@/components/profile/garage/CarPhoto";
import { UserPhoto } from "@/components/user/UserPhoto";
import { FUEL_TYPES, labelOf, TRANSMISSION_TYPES } from "@/constants/carOptions";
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

  // Still a link: it can be copied or opened in a new tab.
  const handleClick = (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    onOpen();
  };

  return (
    <li className="relative flex items-center gap-4 px-4 py-3 transition-colors hover:bg-surface-1-hover">
      <div className="relative aspect-[16/10] w-28 shrink-0 overflow-hidden rounded-md sm:w-36">
        <CarPhoto car={car} sizes="144px" iconSize={32} />
      </div>

      <div className="min-w-0 flex-1 space-y-1 sm:flex sm:items-center sm:gap-4 sm:space-y-0">
        <div className="min-w-0 sm:flex-1">
          <h2 className="flex text-base font-semibold text-text-primary">
            {/* The link's ::after covers the row, so a click anywhere opens it. */}
            <Link
              href={`/cars/${car.id}`}
              onClick={handleClick}
              className="truncate after:absolute after:inset-0"
            >
              {car.make} {car.model}
            </Link>
          </h2>
          <p className="text-sm text-text-secondary">{car.year}</p>
        </div>

        <div className="min-w-0 text-sm text-text-secondary sm:flex-1">
          {car.mileage != null && (
            <p className="truncate">{car.mileage.toLocaleString()} კმ</p>
          )}
          <p className="truncate">{engine.filter(Boolean).join(" · ")}</p>
        </div>

        <Link
          href={`/profile/${car.user.username || car.user.id}`}
          className="relative z-10 flex w-fit max-w-full min-w-0 items-center gap-2 text-sm text-text-secondary hover:text-text-primary sm:w-40"
        >
          <UserPhoto avatar={car.user.avatar} size="sm" />
          <span className="truncate">@{car.user.username || car.user.id}</span>
        </Link>
      </div>
    </li>
  );
}
