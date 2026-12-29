import Link from "next/link";
import { formatNumber } from "@/lib/formatNumber";
import { openHere } from "@/lib/openHere";
import type { Car } from "@/types/car.types";
import { carTitle } from "./carTitle";

interface CarSummaryProps {
  car: Car;
  onOpen: () => void;
}

/** The name and the main numbers of the car in the middle. */
export function CarSummary({ car, onOpen }: CarSummaryProps) {
  const facts = [
    car.nickname && `${car.make} ${car.model}`,
    car.year,
    car.horsepower && `${car.horsepower} ცხ.ძ.`,
    car.mileage && `${formatNumber(car.mileage)} კმ`,
  ].filter(Boolean);

  return (
    <>
      <h2 className="truncate text-2xl font-bold text-text-primary">
        <Link
          href={`/cars/${car.id}`}
          onClick={(event) => openHere(event, onOpen)}
          className="hover:underline"
        >
          {carTitle(car)}
        </Link>
      </h2>
      <p className="truncate text-sm text-text-secondary">
        {facts.join(" · ")}
      </p>
    </>
  );
}
