"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { Car } from "@/types/car.types";
import type { GarageSummary } from "@/types/user";
import { GarageNameModal } from "./GarageNameModal";
import { GarageSwitcher } from "./GarageSwitcher";
import { GarageView } from "./GarageView";

interface GarageShowroomProps {
  garages: GarageSummary[];
  /** Null until the cars have loaded. */
  carsByGarage: Record<string, Car[]> | null;
  loadFailed: boolean;
  onRetry: () => void;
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
  onRetry,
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
    <section className="space-y-4">
      <GarageSwitcher
        garages={garages}
        selectedId={garage?.id}
        onSelect={setChosenId}
        onCreate={isOwner ? () => setNaming("new") : undefined}
        onRename={isOwner ? setNaming : undefined}
      />

      {garage && (
        <div className="overflow-hidden rounded-xl border border-border bg-surface-1">
          {carsByGarage ? (
            <GarageView
              key={garage.id}
              cars={carsByGarage[garage.id] ?? []}
              isOwner={isOwner}
              onAddCar={() => onAddCar(garage.id)}
              onParkVehicle={
                carsElsewhere ? () => onParkVehicle(garage.id) : undefined
              }
              {...carActions}
            />
          ) : (
            <CarsPending failed={loadFailed} onRetry={onRetry} />
          )}
        </div>
      )}

      {naming && (
        <GarageNameModal
          garage={naming === "new" ? undefined : naming}
          onClose={() => setNaming(null)}
          onSaved={handleSaved}
        />
      )}
    </section>
  );
}

function CarsPending({
  failed,
  onRetry,
}: {
  failed: boolean;
  onRetry: () => void;
}) {
  return (
    <div className="flex aspect-[4/3] flex-col items-center justify-center gap-4 text-sm text-text-secondary md:aspect-[21/9]">
      {failed ? (
        <>
          <p>მანქანები ვერ ჩაიტვირთა</p>
          <Button variant="secondary" onClick={onRetry}>
            თავიდან ცდა
          </Button>
        </>
      ) : (
        <Loader2 className="animate-spin" aria-label="იტვირთება" />
      )}
    </div>
  );
}
