"use client";

import { FormProvider } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { LargeWindow } from "@/components/ui/LargeWindow";
import { InspectionFields } from "@/components/marketplace/inspection/InspectionFields";
import type { Car } from "@/types/car.types";
import { SaleFields } from "./SaleFields";
import { carTitle, useSellCar } from "./useSellCar";

interface SellCarModalProps {
  car: Car;
  onClose: () => void;
  /** The form is busy until this is done. */
  onPublished: () => Promise<void>;
}

/**
 * Puts a car from the garage up for sale, on almost the whole screen: the place
 * and the price are needed, the condition of the car may stay empty.
 */
export function SellCarModal(props: SellCarModalProps) {
  const { car, onClose, onPublished } = props;
  const { form, error, publish } = useSellCar(car, onPublished);

  return (
    <LargeWindow
      title={carTitle(car)}
      onClose={onClose}
      className="h-full max-w-400 pb-6"
    >
      <FormProvider {...form}>
        <form
          onSubmit={publish}
          className="flex flex-1 flex-col gap-5 lg:min-h-0"
        >
          <div className="flex-1 px-6 lg:min-h-0">
            <InspectionFields bodyType={car.bodyType}>
              <SaleFields />
            </InspectionFields>
          </div>

          {error && <p className="px-6 text-sm text-error">{error}</p>}
          <Button
            type="submit"
            isLoading={form.formState.isSubmitting}
            className="mr-6 min-w-40 self-end"
          >
            გამოქვეყნება
          </Button>
        </form>
      </FormProvider>
    </LargeWindow>
  );
}
