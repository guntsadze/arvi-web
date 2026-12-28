"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { carsService, type Car } from "@/services/cars/cars.service";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { SidePanel } from "@/components/ui/SidePanel";
import { CarForm } from "./CarForm";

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
    carsService
      .getCarDetails(carId)
      .then((data: Car) => {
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
      <SidePanel title="ავტომობილის რედაქტირება" onClose={onClose}>
        <Loader2 size={28} className="m-auto animate-spin text-primary" />
      </SidePanel>
    );
  }

  return <CarForm car={car} onClose={onClose} onSaved={onSaved} />;
}
