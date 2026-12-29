"use client";

import { createPortal } from "react-dom";
import { FormProvider } from "react-hook-form";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { InspectionFields } from "@/components/marketplace/inspection/InspectionFields";
import { cn } from "@/lib/utils";
import { fade, fromMiddle } from "@/lib/windowMotion";
import type { Car } from "@/types/car.types";
import { InspectionButton } from "./InspectionButton";
import { SaleFields } from "./SaleFields";
import { carTitle, useSellCar } from "./useSellCar";

interface SellCarModalProps {
  car: Car;
  onClose: () => void;
}

/**
 * Puts a car from the garage up for sale. Its condition takes almost the
 * whole screen.
 * Rendered only after a click, so `document` exists.
 */
export function SellCarModal({ car, onClose }: SellCarModalProps) {
  const { form, error, publish, isInspecting, toggleInspection } =
    useSellCar(car);

  return createPortal(
    <div className="fixed inset-0 z-[210] flex items-center justify-center p-4">
      <motion.div
        {...fade}
        onClick={onClose}
        className="absolute inset-0 behind-window"
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="მანქანის გაყიდვა"
        {...fromMiddle}
        className={cn(
          "window-glass rounded-md border border-border shadow-2xl thin-scrollbar relative flex max-h-full w-full flex-col overflow-y-auto pb-6",
          isInspecting ? "h-full max-w-400" : "max-w-4xl",
        )}
      >
        <FormProvider {...form}>
          {/* Over the map, or beside the title of the condition. */}
          <div className="absolute top-4 right-4 z-10 flex gap-2">
            <InspectionButton
              isOpen={isInspecting}
              onClick={toggleInspection}
            />
            <Button
              variant="secondary"
              onClick={onClose}
              className="w-10 px-0"
              aria-label="დახურვა"
            >
              <X size={16} />
            </Button>
          </div>
          {isInspecting && (
            <h2 className="px-6 pt-5 pr-48 pb-5 text-lg font-bold text-text-primary">
              {carTitle(car)}
            </h2>
          )}

          <form
            onSubmit={publish}
            className="flex flex-1 flex-col gap-5 lg:min-h-0"
          >
            {/* Hidden, not removed, so that the map stays as it was. */}
            <div className={cn(isInspecting && "hidden")}>
              <SaleFields title={carTitle(car)} />
            </div>
            {isInspecting && (
              <div className="drop-in flex-1 px-6 lg:min-h-0">
                <InspectionFields bodyType={car.bodyType} />
              </div>
            )}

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
      </motion.div>
    </div>,
    document.body,
  );
}
