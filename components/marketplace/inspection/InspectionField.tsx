import { useController, useFormContext } from "react-hook-form";
import { ChipRow } from "@/components/ui/ChipRow";
import { Input } from "@/components/ui/Input";
import { RatingSteps } from "@/components/ui/RatingSteps";
import type { Inspection } from "@/types/inspection.types";
import type { InspectionField as Field } from "./inspectionSections";

const YES_OR_NO = [
  { value: true, label: "კი" },
  { value: false, label: "არა" },
];

/** One question of the inspection, in the way its kind is answered. */
export function InspectionField({ field }: { field: Field }) {
  const { register, control } = useFormContext<{ inspection: Inspection }>();
  const path = `inspection.${field.name}` as const;
  const { value, onChange } = useController({ control, name: path }).field;
  const { label } = field;

  switch (field.kind) {
    case "rating":
      return (
        <RatingSteps
          label="შეფასება"
          rating={Number(value ?? 0)}
          onChange={onChange}
        />
      );
    case "flag":
      return (
        <ChipRow
          label={label}
          options={YES_OR_NO}
          value={value as boolean | null | undefined}
          onChange={onChange}
          isInline
        />
      );
    case "select":
      return (
        <ChipRow
          label={label}
          options={field.options}
          value={value as string | null | undefined}
          onChange={onChange}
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
