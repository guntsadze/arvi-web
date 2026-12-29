import { useState } from "react";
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

/** The sale form's state. */
export function useSellCar(car: Car, onPublished: () => Promise<void>) {
  const [error, setError] = useState<string | null>(null);
  const form = useForm<SellCarForm>({
    defaultValues: {
      currency: "GEL",
      location: "",
      place: null,
      inspection: {},
    },
  });

  const publish = form.handleSubmit(async ({ inspection, ...sale }) => {
    setError(null);
    try {
      await marketplaceService.createListing({
        ...sale,
        type: "CAR",
        carId: car.id,
        title: carTitle(car),
        inspection: hasAnswers(inspection)
          ? inspectionToSend(inspection)
          : undefined,
      });
      await onPublished();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  });

  return { form, error, publish };
}
