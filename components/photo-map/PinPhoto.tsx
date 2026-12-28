import Image from "next/image";
import { CarSilhouette } from "@/components/cars/carForm/CarSilhouette";
import type { MapItem } from "./mapItem";

/** Fills its parent with a small photo of the car, or with its outline. */
export const PinPhoto = ({ item }: { item: MapItem }) => (
  <span className="pop-in relative flex h-full w-full items-center justify-center overflow-hidden rounded-md bg-surface-2">
    {item.photoUrl ? (
      <Image
        src={item.photoUrl}
        alt=""
        fill
        sizes="96px"
        className="object-cover"
      />
    ) : (
      <CarSilhouette bodyType={item.bodyType ?? ""} />
    )}
  </span>
);
