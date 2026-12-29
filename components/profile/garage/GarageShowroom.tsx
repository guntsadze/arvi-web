"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { GarageSkeleton } from "@/components/loaders/GarageSkeleton";
import { Button } from "@/components/ui/Button";
import type { Car } from "@/types/car.types";
import type { GarageSummary } from "@/types/user";
import { GarageNameModal } from "./GarageNameModal";
import { GarageMenu } from "./GarageMenu";
import { GarageView } from "./GarageView";

interface GarageShowroomProps {
  garages: GarageSummary[];
  /** Null until the cars have loaded. */
  carsByGarage: Record<string, Car[]> | null;
  loadFailed: boolean;
  onReload: () => void;
  isOwner: boolean;
  onAddCar: (garageId: string) => void;
  onParkVehicle: (garageId: string) => void;
  onEditCar: (car: Car) => void;
  onSellCar: (car: Car) => void;
  /** A garage was made or renamed. */
  onGarageSaved: (garage: GarageSummary) => void;
}

/** The top of a profile: pick a garage, see its cars. */
export function GarageShowroom({
  garages,
  carsByGarage,
  loadFailed,
  onReload,
  isOwner,
  onAddCar,
  onParkVehicle,
  onGarageSaved,
  ...carActions
}: GarageShowroomProps) {
  const [chosenId, setChosenId] = useState<string | null>(null);
  const [naming, setNaming] = useState<GarageSummary | "new" | null>(null);

  // Open on a garage that has something to show.
  const garage =
    garages.find((g) => g.id === chosenId) ??
    garages.find((g) => g.carCount > 0) ??
    garages[0];
  const carsElsewhere = garages.some(
    (g) => g.id !== garage?.id && g.carCount > 0,
  );

  const handleSaved = (saved: GarageSummary) => {
    onGarageSaved(saved);
    setChosenId(saved.id);
  };

  return (
    // Where the page gives it more height, the cars take all of it.
    <section className="flex flex-1 flex-col gap-4">
      <GarageMenu
        garages={garages}
        selected={garage}
        onSelect={setChosenId}
        onCreate={isOwner ? () => setNaming("new") : undefined}
        onRename={isOwner ? setNaming : undefined}
      />

      {garage &&
        (carsByGarage ? (
          <GarageView
            key={garage.id}
            cars={carsByGarage[garage.id] ?? []}
            onChanged={onReload}
            owner={
              isOwner
                ? {
                    ...carActions,
                    onAddCar: () => onAddCar(garage.id),
                    onParkVehicle: carsElsewhere
                      ? () => onParkVehicle(garage.id)
                      : undefined,
                  }
                : undefined
            }
          />
        ) : loadFailed ? (
          <CarsFailed onRetry={onReload} />
        ) : (
          <GarageSkeleton />
        ))}

      <AnimatePresence>
        {naming && (
          <GarageNameModal
            garage={naming === "new" ? undefined : naming}
            onClose={() => setNaming(null)}
            onSaved={handleSaved}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

const CarsFailed = ({ onRetry }: { onRetry: () => void }) => (
  <div className="flex aspect-[2/1] flex-col items-center justify-center gap-4 text-sm text-text-secondary md:aspect-[3/1]">
    <p>მანქანები ვერ ჩაიტვირთა</p>
    <Button variant="secondary" onClick={onRetry}>
      თავიდან ცდა
    </Button>
  </div>
);
