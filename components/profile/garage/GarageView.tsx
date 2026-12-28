import { useState } from "react";
import type { Car } from "@/types/car.types";
import { CarActions } from "./CarActions";
import { coverOf } from "./CarPhoto";
import { CarPhotoLink } from "./CarPhotoLink";
import { CarSummary } from "./CarSummary";
import { Carousel, type Slide } from "./Carousel";
import { carTitle } from "./carTitle";
import { FreePlace } from "./FreePlace";
import { GarageFloor } from "./GarageFloor";

const FREE_PLACE = "free-place";

interface GarageViewProps {
  cars: Car[];
  isOwner: boolean;
  onAddCar: () => void;
  onParkVehicle?: () => void;
  onEditCar: (car: Car) => void;
  onSellCar: (car: Car) => void;
}

/** One garage: its cars in a carousel and the middle one's details under it. */
export function GarageView({
  cars,
  isOwner,
  onAddCar,
  onParkVehicle,
  onEditCar,
  onSellCar,
}: GarageViewProps) {
  const [chosenId, setChosenId] = useState<string | null>(null);

  const slides: Slide[] = cars.map((car) => ({
    id: car.id,
    label: carTitle(car),
    content: <CarPhotoLink car={car} />,
  }));
  if (isOwner) {
    slides.push({
      id: FREE_PLACE,
      label: "მანქანის დამატება",
      content: <FreePlace onAddCar={onAddCar} onParkVehicle={onParkVehicle} />,
      // With two ways to add, it comes to the middle to offer both.
      onSideClick: onParkVehicle ? undefined : onAddCar,
    });
  }

  if (slides.length === 0) {
    return (
      <p className="py-20 text-center text-text-secondary">გარაჟი ცარიელია</p>
    );
  }

  // Until someone chooses, or once the chosen car has left this garage, open
  // on a car that has a photo.
  const middleId = slides.some(({ id }) => id === chosenId)
    ? chosenId
    : (cars.find(coverOf)?.id ?? slides[0].id);
  const index = slides.findIndex(({ id }) => id === middleId);
  const car = cars.find(({ id }) => id === middleId);
  const moveTo = (next: number) =>
    setChosenId(slides[(next + slides.length) % slides.length].id);

  return (
    <div className="relative isolate">
      <GarageFloor />
      <div className="relative">
        <Carousel slides={slides} index={index} onMove={moveTo} />
        {car && (
          <CarActions
            car={car}
            isOwner={isOwner}
            onEdit={onEditCar}
            onSell={onSellCar}
          />
        )}
      </div>
      {/* One height for a car and the free place, so nothing below jumps. */}
      <div className="mt-3 flex h-14 flex-col justify-center text-center">
        {car ? (
          <CarSummary car={car} />
        ) : (
          <p className="text-lg text-text-secondary">თავისუფალი ადგილი</p>
        )}
      </div>
    </div>
  );
}
