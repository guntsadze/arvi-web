import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { getErrorMessage } from "@/lib/error-handler";
import { marketplaceService } from "@/services/marketplace.service";
import type { Car } from "@/types/car.types";
import type { SellCarInput } from "@/types/listing.types";
import { hasAnswers, inspectionToSend } from "../inspection/inspectionValues";

export type SellCarForm = Pick<
  Required<SellCarInput>,
  "price" | "currency" | "location" | "place" | "description" | "inspection"
>;

export const carTitle = (car: Car) => `${car.year} ${car.make} ${car.model}`;

/**
 * The sale form's state. The car's condition opens over the listing at any
 * time and may stay empty. A published listing opens straight away.
 */
export function useSellCar(car: Car) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isInspecting, setIsInspecting] = useState(false);
  const form = useForm<SellCarForm>({
    defaultValues: {
      currency: "GEL",
      location: "",
      place: null,
      inspection: {},
    },
  });

  const publish = form.handleSubmit(
    async ({ inspection, ...sale }) => {
      setError(null);
      try {
        const listing = await marketplaceService.createListing({
          ...sale,
          type: "CAR",
          carId: car.id,
          title: carTitle(car),
          inspection: hasAnswers(inspection)
            ? inspectionToSend(inspection)
            : undefined,
        });
        router.push(`/listings/${listing.id}`);
      } catch (err) {
        setError(getErrorMessage(err));
      }
      // What is missing is there.
    },
    () => setIsInspecting(false),
  );

  return {
    form,
    error,
    publish,
    isInspecting,
    toggleInspection: () => setIsInspecting(!isInspecting),
  };
}
