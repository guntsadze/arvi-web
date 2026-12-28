import Link from "next/link";
import { CoverPhoto } from "@/components/ui/CoverPhoto";
import { openHere } from "@/lib/openHere";
import type { Car } from "@/types/car.types";
import { coverOf } from "../CarPhoto";
import { carTitle } from "../carTitle";

interface CarPhotoLinkProps {
  car: Car;
  onOpen: () => void;
}

/** A car's cover. A click turns the card over; the address is for a new tab. */
export const CarPhotoLink = ({ car, onOpen }: CarPhotoLinkProps) => (
  <Link
    href={`/cars/${car.id}`}
    aria-label={carTitle(car)}
    onClick={(event) => openHere(event, onOpen)}
    className="block h-full"
  >
    <CoverPhoto
      photo={coverOf(car)}
      bodyType={car.bodyType}
      sizes="(max-width: 768px) 92vw, 52vw"
      className="h-full"
    />
  </Link>
);
