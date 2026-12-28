import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { getErrorMessage } from "@/lib/error-handler";
import { marketplaceService } from "@/services/marketplace.service";
import type { Car } from "@/types/car.types";
import type { SellCarInput } from "@/types/listing.types";
import {
  INSPECTION_DEFAULTS,
  inspectionToSend,
} from "../inspection/inspectionValues";

export type SellCarForm = Pick<
  Required<SellCarInput>,
  "price" | "currency" | "location" | "place" | "description" | "inspection"
> & { withInspection: boolean };

export const carTitle = (car: Car) => `${car.year} ${car.make} ${car.model}`;

/** The sale form's state. A published listing opens straight away. */
export function useSellCar(car: Car) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const form = useForm<SellCarForm>({
    defaultValues: {
      currency: "GEL",
      location: "",
      place: null,
      withInspection: false,
      inspection: INSPECTION_DEFAULTS,
    },
  });

  const publish = form.handleSubmit(
    async ({ withInspection, inspection, ...sale }) => {
      setError(null);
      try {
        const listing = await marketplaceService.createListing({
          ...sale,
          type: "CAR",
          carId: car.id,
          title: carTitle(car),
          inspection: withInspection ? inspectionToSend(inspection) : undefined,
        });
        router.push(`/listings/${listing.id}`);
      } catch (err) {
        setError(getErrorMessage(err));
      }
    },
  );

  return { form, publish, error };
}
