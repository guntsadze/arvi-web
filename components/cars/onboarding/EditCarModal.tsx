"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { GarageInductionWizard } from "@/components/cars/onboarding/GarageInductionWizard";
import { carsService, type Car } from "@/services/cars/cars.service";
import { getErrorMessage } from "@/lib/error-handler";

interface EditCarModalProps {
  carId: string;
  onClose: () => void;
  onSuccess: () => void;
}

/**
 * Loads the complete car before opening the edit wizard. The garage list only
 * carries one preview photo per car, so a form seeded from it would hide the
 * rest of the gallery from the owner.
 */
export function EditCarModal({ carId, onClose, onSuccess }: EditCarModalProps) {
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
        toast.error(getErrorMessage(error));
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
      <div className="fixed inset-0 z-[60] flex items-center justify-center bg-background/95">
        <Loader2 size={28} className="animate-spin text-primary" />
      </div>
    );
  }

  return (
    <GarageInductionWizard
      variant="modal"
      initialData={car}
      onClose={onClose}
      onSuccess={onSuccess}
    />
  );
}
