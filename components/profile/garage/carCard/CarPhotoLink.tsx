import Link from "next/link";
import { CoverPhoto } from "@/components/ui/CoverPhoto";
import { cropPhoto } from "@/lib/cropPhoto";
import { openHere } from "@/lib/openHere";
import type { Car } from "@/types/car.types";
import { coverOf } from "../CarPhoto";
import { carTitle } from "../carTitle";

interface CarPhotoLinkProps {
  car: Car;
  isMiddle: boolean;
  onOpen: () => void;
}

/** A car's cover. A click turns the card over; the address is for a new tab. */
export const CarPhotoLink = ({ car, isMiddle, onOpen }: CarPhotoLinkProps) => (
  <Link
    href={`/cars/${car.id}`}
    aria-label={carTitle(car)}
    onClick={(event) => openHere(event, onOpen)}
    className="block h-full"
  >
    <CoverPhoto
      photo={croppedCover(car)}
      bodyType={car.bodyType}
      sizes={isMiddle ? "(max-width: 767px) 76vw, 600px" : "200px"}
      className="h-full"
    />
  </Link>
);

/** The card is 16:10, and a phone's photo is often upright. */
function croppedCover(car: Car) {
  const cover = coverOf(car);
  return cover && { url: cropPhoto(cover.url, "16:10") };
}
