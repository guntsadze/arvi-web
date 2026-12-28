import type { Control } from "react-hook-form";
import { BODY_TYPES, DRIVE_TYPES } from "@/constants/carOptions";
import type { CarFormValues } from "@/types/carForm.types";
import { carFormRules } from "./carFormRules";
import { SelectField } from "./SelectField";
import { TextField } from "./TextField";

/** The body and the engine: nothing here is required. */
export function BuildFields({ control }: { control: Control<CarFormValues> }) {
  const wholeNumber = {
    control,
    type: "number",
    inputMode: "numeric",
    rules: carFormRules.wholeNumber,
  } as const;

  return (
    <div className="grid grid-cols-2 gap-3">
      <SelectField
        control={control}
        name="bodyType"
        label="კაროსერია"
        options={BODY_TYPES}
      />
      <SelectField
        control={control}
        name="driveType"
        label="წამყვანი თვლები"
        options={DRIVE_TYPES}
      />
      <TextField
        control={control}
        name="engineVolume"
        label="მოცულობა (ლ)"
        type="number"
        step="0.1"
        inputMode="decimal"
        rules={carFormRules.engineVolume}
      />
      <TextField
        control={control}
        name="engineDescription"
        label="ძრავის აღწერა"
        placeholder="Turbo, V6"
      />
      <TextField name="horsepower" label="ცხენის ძალა" {...wholeNumber} />
      <TextField name="torque" label="ბრუნვა (Nm)" {...wholeNumber} />
      <TextField control={control} name="color" label="ფერი" />
      <TextField control={control} name="paintCode" label="ფერის კოდი" />
    </div>
  );
}
