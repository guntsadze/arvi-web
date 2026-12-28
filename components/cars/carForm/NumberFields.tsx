import type { Control } from "react-hook-form";
import type { CarFormValues } from "@/types/carForm.types";
import { carFormRules } from "./carFormRules";
import { TextField } from "./TextField";

/** What tells this very car from every other. */
export function NumberFields({ control }: { control: Control<CarFormValues> }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <TextField control={control} name="vin" label="VIN" />
      <TextField
        control={control}
        name="licensePlate"
        label="სანომრე ნიშანი"
        placeholder="XX-000-XX"
        rules={carFormRules.licensePlate}
      />
    </div>
  );
}
