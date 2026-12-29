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
import { SaleFields } from "./SaleFields";
import { carTitle, useSellCar } from "./useSellCar";

interface SellCarModalProps {
  car: Car;
  onClose: () => void;
}

/** Puts a car from the garage up for sale. Rendered only after a click, so `document` exists. */
export function SellCarModal({ car, onClose }: SellCarModalProps) {
  const { form, error, step, goOn, goBack } = useSellCar(car);
  const isLast = step === "inspection";

  return createPortal(
    <div className="fixed inset-0 z-[210] flex items-center justify-center p-4">
      <motion.div
        {...fade}
        onClick={onClose}
        className="absolute inset-0 bg-background/90 backdrop-blur-sm"
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="sell-car-title"
        {...fromMiddle}
        className="glass-card relative max-h-[90vh] w-full max-w-5xl overflow-y-auto p-6"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 text-text-muted transition-colors hover:text-text-primary"
          aria-label="დახურვა"
        >
          <X size={16} />
        </button>

        <h2
          id="sell-car-title"
          className="mb-1 text-lg font-bold text-text-primary"
        >
          {isLast ? "ტექნიკური შემოწმება" : "მანქანის გაყიდვა"}
        </h2>
        <p className="mb-5 text-sm text-text-secondary">{carTitle(car)}</p>

        <FormProvider {...form}>
          <form onSubmit={goOn} className="space-y-4">
            {/* Hidden, not removed, so that the map stays as it was. */}
            <div className={cn(isLast && "hidden")}>
              <SaleFields />
            </div>
            {isLast && (
              <div className="drop-in">
                <InspectionFields bodyType={car.bodyType} />
              </div>
            )}

            {error && <p className="text-sm text-error">{error}</p>}
            <div className="flex gap-2">
              {isLast && (
                <Button variant="secondary" type="button" onClick={goBack}>
                  უკან
                </Button>
              )}
              <Button
                type="submit"
                isLoading={form.formState.isSubmitting}
                className="flex-1"
              >
                {isLast ? "გამოქვეყნება" : "შემდეგი"}
              </Button>
            </div>
          </form>
        </FormProvider>
      </motion.div>
    </div>,
    document.body,
  );
}
