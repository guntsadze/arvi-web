import Link from "next/link";
import { CoverPhoto } from "@/components/ui/CoverPhoto";
import type { Car } from "@/types/car.types";
import { coverOf } from "./CarPhoto";
import { carTitle } from "./carTitle";

/** A car's photo in the carousel; opens the car's page. */
export function CarPhotoLink({ car }: { car: Car }) {
  return (
    <Link
      href={`/cars/${car.id}`}
      aria-label={carTitle(car)}
      className="block h-full"
    >
      <CoverPhoto
        photo={coverOf(car)}
        bodyType={car.bodyType}
        sizes="(max-width: 768px) 76vw, 583px"
        className="h-full"
      />
    </Link>
  );
}
