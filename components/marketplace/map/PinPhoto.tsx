import Image from "next/image";
import { CarSilhouette } from "@/components/cars/carForm/CarSilhouette";
import type { ListingSummary } from "@/types/listing.types";

export const photoOf = ({ car }: ListingSummary) =>
  car?.coverPhoto ?? car?.photos?.[0];

/** Fills its parent with a small photo of the car, or with its outline. */
export function PinPhoto({ listing }: { listing: ListingSummary }) {
  const photo = photoOf(listing);

  return (
    <span className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-md bg-surface-2">
      {photo ? (
        <Image
          src={photo.url}
          alt=""
          fill
          sizes="96px"
          className="object-cover"
        />
      ) : (
        <CarSilhouette bodyType={listing.car?.bodyType ?? ""} />
      )}
    </span>
  );
}
