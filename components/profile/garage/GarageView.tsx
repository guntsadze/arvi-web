import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ListingWindow } from "@/components/marketplace/listing/ListingWindow";
import type { Car } from "@/types/car.types";
import { CarActions, type CarOwnerActions } from "./CarActions";
import { coverOf } from "./CarPhoto";
import { CarCard } from "./carCard/CarCard";
import { CarSummary } from "./CarSummary";
import { Carousel, type Slide } from "./Carousel";
import { carTitle } from "./carTitle";
import { FreePlace } from "./FreePlace";
import { GarageFloor } from "./GarageFloor";

const FREE_PLACE = "free-place";

/** What the owner can do in their garage. */
interface OwnerActions extends CarOwnerActions {
  onAddCar: () => void;
  onParkVehicle?: () => void;
}

interface GarageViewProps {
  cars: Car[];
  /** A listing of one of the cars was edited, sold or deleted. */
  onChanged: () => void;
  /** Left out for a visitor. */
  owner?: OwnerActions;
}

/** One garage: its cars in a carousel and the middle one's details under it. */
export function GarageView({ cars, onChanged, owner }: GarageViewProps) {
  const [chosenId, setChosenId] = useState<string | null>(null);
  // It stays open from one car to the next.
  const [isOpen, setIsOpen] = useState(false);
  const [listingId, setListingId] = useState<string | null>(null);

  // Until someone chooses, or once the chosen car has left this garage, open
  // on a car that has a photo.
  const isHere =
    cars.some(({ id }) => id === chosenId) ||
    (owner && chosenId === FREE_PLACE);
  const middleId = isHere
    ? chosenId
    : (cars.find(coverOf)?.id ?? cars[0]?.id ?? FREE_PLACE);

  const slides: Slide[] = cars.map((car) => ({
    id: car.id,
    label: carTitle(car),
    content: (isMiddle) => (
      <CarCard
        car={car}
        isMiddle={isMiddle}
        isOpen={isOpen && car.id === middleId}
        onOpen={() => setIsOpen(true)}
        onClose={() => setIsOpen(false)}
        onOpenListing={setListingId}
      />
    ),
  }));
  if (owner) {
    const { onAddCar, onParkVehicle } = owner;
    slides.push({
      id: FREE_PLACE,
      label: "მანქანის დამატება",
      content: () => (
        <FreePlace onAddCar={onAddCar} onParkVehicle={onParkVehicle} />
      ),
      // With two ways to add, it comes to the middle to offer both.
      onSideClick: onParkVehicle ? undefined : onAddCar,
    });
  }

  if (slides.length === 0) {
    return (
      <p className="py-20 text-center text-text-secondary">გარაჟი ცარიელია</p>
    );
  }

  const index = slides.findIndex(({ id }) => id === middleId);
  const car = cars.find(({ id }) => id === middleId);
  const moveTo = (next: number) =>
    setChosenId(slides[(next + slides.length) % slides.length].id);

  return (
    <div className="relative isolate flex flex-1 flex-col justify-center">
      <GarageFloor />
      <div className="rise-in relative">
        <Carousel
          slides={slides}
          index={index}
          onMove={moveTo}
          isRoomy={isOpen && !!car}
        />
        {car && owner && !isOpen && (
          <CarActions
            key={car.id}
            car={car}
            owner={owner}
            onOpenListing={setListingId}
            onChanged={onChanged}
          />
        )}
      </div>
      {/* One height for a car and the free place, so nothing below jumps. */}
      <div className="mt-3 flex h-14 flex-col justify-center text-center">
        {car ? (
          <CarSummary car={car} onOpen={() => setIsOpen(true)} />
        ) : (
          <p className="text-lg text-text-secondary">თავისუფალი ადგილი</p>
        )}
      </div>
      <AnimatePresence>
        {listingId && (
          <ListingWindow
            key={listingId}
            id={listingId}
            onClose={() => setListingId(null)}
            onChanged={onChanged}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
