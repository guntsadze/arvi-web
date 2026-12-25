"use client";

import { useState } from "react";
import type { Car } from "@/types/car.types";
import { AddCarTiles } from "./AddCarTiles";
import { AddRecordButtons } from "./AddRecordButtons";
import { coverOf } from "./CarPhoto";
import { CarStage } from "./CarStage";
import { CarStrip } from "./CarStrip";

interface GarageViewProps {
  cars: Car[];
  isOwner: boolean;
  onAddCar: () => void;
  onParkVehicle?: () => void;
  onEditCar: (car: Car) => void;
  onSellCar: (car: Car) => void;
}

/** One garage: a car on stage and the rest in a row under it. */
export function GarageView({
  cars,
  isOwner,
  onAddCar,
  onParkVehicle,
  onEditCar,
  onSellCar,
}: GarageViewProps) {
  const [chosenId, setChosenId] = useState<string | null>(null);
  // Until someone chooses, or once the chosen car has left this garage, open
  // on a car that has a photo.
  const onStage =
    cars.find((car) => car.id === chosenId) ?? cars.find(coverOf) ?? cars[0];
  const addTiles = isOwner && (
    <AddCarTiles onAddCar={onAddCar} onParkVehicle={onParkVehicle} />
  );

  if (!onStage) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center gap-5 p-6">
        <p className="text-sm text-text-secondary">გარაჟი ცარიელია</p>
        <div className="flex flex-wrap justify-center gap-3">{addTiles}</div>
      </div>
    );
  }

  return (
    <>
      <CarStage
        car={onStage}
        isOwner={isOwner}
        onEdit={onEditCar}
        onSell={onSellCar}
      />
      {isOwner && <AddRecordButtons car={onStage} />}
      {(cars.length > 1 || isOwner) && (
        <CarStrip
          cars={cars}
          selectedId={onStage.id}
          onSelect={setChosenId}
        >
          {addTiles}
        </CarStrip>
      )}
    </>
  );
}
