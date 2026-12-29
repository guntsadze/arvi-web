"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { carsService, type Car } from "@/services/cars/cars.service";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { CarFormSkeleton } from "@/components/loaders/CarFormSkeleton";
import { LargeWindow } from "@/components/ui/LargeWindow";
import { CarForm } from "./CarForm";

/** The form comes in place of the window below, once that one has opened. */
const OPEN_MS = 250;
const opened = () => new Promise((done) => setTimeout(done, OPEN_MS));

interface EditCarFormProps {
  carId: string;
  onClose: () => void;
  onSaved: () => void;
}

/**
 * Loads the complete car before opening the form. The garage list only
 * carries one preview photo per car, so a form seeded from it would hide the
 * rest of the gallery from the owner.
 */
export function EditCarForm({ carId, onClose, onSaved }: EditCarFormProps) {
  const [car, setCar] = useState<Car | null>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all([carsService.getCarDetails(carId), opened()])
      .then(([data]: [Car, unknown]) => {
        if (!cancelled) setCar(data);
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        toast.error(getApiErrorMessage(error, "ავტომობილი ვერ ჩაიტვირთა"));
        onClose();
      });
    return () => {
      cancelled = true;
    };
    // onClose is a fresh closure on every parent render; re-running for it
    // would refetch and discard what the user has typed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [carId]);

  if (!car) {
    return (
      <LargeWindow
        title="ავტომობილის რედაქტირება"
        onClose={onClose}
        className="max-w-6xl"
      >
        <CarFormSkeleton />
      </LargeWindow>
    );
  }

  return <CarForm car={car} onClose={onClose} onSaved={onSaved} />;
}
