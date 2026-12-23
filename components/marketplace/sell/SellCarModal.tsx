"use client";

import { createPortal } from "react-dom";
import { FormProvider, useWatch } from "react-hook-form";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";
import { Select, toSelectOptions } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { InspectionFields } from "@/components/marketplace/inspection/InspectionFields";
import type { Car } from "@/types/car.types";
import { CURRENCIES } from "@/types/listing.types";
import { carTitle, useSellCar } from "./useSellCar";

interface SellCarModalProps {
  car: Car;
  onClose: () => void;
}

/** Puts a car from the garage up for sale. Rendered only after a click, so `document` exists. */
export function SellCarModal({ car, onClose }: SellCarModalProps) {
  const { form, publish, error } = useSellCar(car);
  const {
    register,
    control,
    formState: { errors, isSubmitting },
  } = form;
  const withInspection = useWatch({ control, name: "withInspection" });

  return createPortal(
    <div className="fixed inset-0 z-[210] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onClose}
        className="absolute inset-0 bg-background/90 backdrop-blur-sm"
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="sell-car-title"
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        className="glass-card relative max-h-[90vh] w-full max-w-md overflow-y-auto p-6"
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
          className="mb-1 text-lg font-black uppercase tracking-tight text-text-primary"
        >
          მანქანის გაყიდვა
        </h2>
        <p className="mb-5 text-sm text-text-secondary">{carTitle(car)}</p>

        <FormProvider {...form}>
          <form onSubmit={publish} className="space-y-4">
            <div className="grid grid-cols-[2fr_1fr] gap-3">
              <Input
                label="ფასი"
                type="number"
                inputMode="decimal"
                min={1}
                step="any"
                error={errors.price?.message}
                {...register("price", {
                  valueAsNumber: true,
                  required: "ჩაწერე ფასი",
                })}
              />
              <Select
                label="ვალუტა"
                options={toSelectOptions(CURRENCIES)}
                {...register("currency")}
              />
            </div>
            <Input
              label="ქალაქი"
              error={errors.location?.message}
              {...register("location", {
                validate: (city) => !!city?.trim() || "ჩაწერე ქალაქი",
              })}
            />
            <Textarea label="აღწერა" {...register("description")} />

            <Checkbox
              label="ტექნიკური შემოწმების დამატება"
              {...register("withInspection")}
            />
            {withInspection && <InspectionFields />}

            {error && <p className="text-sm text-error">{error}</p>}
            <Button type="submit" isLoading={isSubmitting} className="w-full">
              გამოქვეყნება
            </Button>
          </form>
        </FormProvider>
      </motion.div>
    </div>,
    document.body,
  );
}
