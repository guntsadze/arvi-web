import { useState, type FormEvent } from "react";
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
 * The sale form's state, in two steps: the listing, then the car's condition,
 * which may stay empty. A published listing opens straight away.
 */
export function useSellCar(car: Car) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState<"sale" | "inspection">("sale");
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
  });

  const goOn = async (event: FormEvent) => {
    if (step === "inspection") return publish(event);
    event.preventDefault();
    if (await form.trigger(["price", "location"], { shouldFocus: true })) {
      setStep("inspection");
    }
  };

  return { form, error, step, goOn, goBack: () => setStep("sale") };
}
