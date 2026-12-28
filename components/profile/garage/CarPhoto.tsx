import { Car as CarIcon } from "lucide-react";
import { CarImage } from "@/components/cars/CarImage";
import type { Car } from "@/types/car.types";

interface CarPhotoProps {
  car: Car;
  /** How wide the photo is drawn, so the browser loads a file of that size. */
  sizes: string;
  iconSize: number;
}

export const coverOf = (car: Car) => car.coverPhoto ?? car.photos?.[0];

/** Fills its parent with the car's cover photo, or with an icon when it has none. */
export function CarPhoto({ car, sizes, iconSize }: CarPhotoProps) {
  const photo = coverOf(car);

  if (!photo) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-surface-2 text-text-muted">
        <CarIcon size={iconSize} strokeWidth={1} aria-hidden />
      </div>
    );
  }

  return <CarImage src={photo.url} sizes={sizes} bodyType={car.bodyType} />;
}
