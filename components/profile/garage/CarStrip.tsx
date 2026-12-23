import type { ReactNode } from "react";
import type { Car } from "@/types/car.types";
import { CarPhoto } from "./CarPhoto";
import { carTitle } from "./carTitle";

interface CarStripProps {
  cars: Car[];
  selectedId: string;
  onSelect: (carId: string) => void;
  /** Extra tiles after the last car. */
  children?: ReactNode;
}

/** The row of small photos under the stage. Choosing one puts that car on stage. */
export function CarStrip({
  cars,
  selectedId,
  onSelect,
  children,
}: CarStripProps) {
  return (
    <div className="flex gap-3 overflow-x-auto p-3">
      {cars.map((car) => (
        <button
          key={car.id}
          type="button"
          onClick={() => onSelect(car.id)}
          aria-pressed={car.id === selectedId}
          className="group w-32 shrink-0 text-left md:w-40"
        >
          <span className="relative block aspect-video overflow-hidden rounded-lg border-2 border-border transition-colors group-hover:border-text-muted group-aria-pressed:border-highlight">
            <CarPhoto car={car} sizes="160px" iconSize={28} />
          </span>
          <span className="mt-1.5 block truncate text-xs text-text-secondary group-aria-pressed:text-text-primary">
            {carTitle(car)}
          </span>
        </button>
      ))}
      {children}
    </div>
  );
}
