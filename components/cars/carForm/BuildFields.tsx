import type { Control } from "react-hook-form";
import { DRIVE_TYPES } from "@/constants/carOptions";
import type { CarFormValues } from "@/types/carForm.types";
import { carFormRules } from "./carFormRules";
import { SelectField } from "./SelectField";
import { TextField } from "./TextField";

/** The engine and the colour: nothing here is required. */
export function BuildFields({ control }: { control: Control<CarFormValues> }) {
  const wholeNumber = {
    control,
    type: "number",
    inputMode: "numeric",
    rules: carFormRules.wholeNumber,
  } as const;

  return (
    <div className="grid gap-3.5 @md:grid-cols-2 @3xl:grid-cols-1">
      <h3 className="font-semibold text-text-primary @md:col-span-full">
        ძრავა და ფერი
      </h3>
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
    </div>
  );
}
