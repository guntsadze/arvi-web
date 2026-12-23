"use client";

import { useFormContext, useWatch } from "react-hook-form";
import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";
import { RatingSlider } from "@/components/ui/RatingSlider";
import { Select } from "@/components/ui/Select";
import type { Inspection } from "@/types/inspection.types";
import {
  INSPECTION_SECTIONS,
  type InspectionField,
} from "./inspectionSections";

/** The inspection part of a listing form. Needs a FormProvider with `inspection` in it. */
export function InspectionFields() {
  return (
    <div className="space-y-6">
      {INSPECTION_SECTIONS.map(({ title, fields }) => (
        <fieldset key={title} className="space-y-4 border-t border-border pt-4">
          <legend className="pr-3 text-sm font-bold text-text-primary">
            {title}
          </legend>
          {fields.map((field) => (
            <FieldInput key={field.name} field={field} />
          ))}
        </fieldset>
      ))}
    </div>
  );
}

function FieldInput({ field }: { field: InspectionField }) {
  const { register, control } = useFormContext<{ inspection: Inspection }>();
  const path = `inspection.${field.name}` as const;
  const value = useWatch({ control, name: path });
  const { label } = field;

  switch (field.kind) {
    case "rating":
      return (
        <RatingSlider
          label={label}
          rating={value as number | undefined}
          {...register(path, { valueAsNumber: true })}
        />
      );
    case "flag":
      return <Checkbox label={label} {...register(path)} />;
    case "select":
      return (
        <Select
          label={label}
          options={field.options}
          placeholder="აირჩიე"
          {...register(path)}
        />
      );
    case "number":
      return (
        <Input
          label={label}
          type="number"
          min={0}
          step={field.name === "tireAge" ? 1 : "any"}
          {...register(path, { valueAsNumber: true })}
        />
      );
    case "text":
      return <Input label={label} {...register(path)} />;
  }
}
