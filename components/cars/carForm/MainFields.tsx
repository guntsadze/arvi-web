import { useWatch, type Control, type UseFormSetValue } from "react-hook-form";
import { FUEL_TYPES, TRANSMISSION_TYPES } from "@/constants/carOptions";
import { useCarBrands } from "@/hooks/useCarBrands";
import { useCarModels } from "@/hooks/useCarModels";
import type { CarFormValues } from "@/types/carForm.types";
import { carFormRules } from "./carFormRules";
import { SelectField } from "./SelectField";
import { TextField } from "./TextField";

interface MainFieldsProps {
  control: Control<CarFormValues>;
  setValue: UseFormSetValue<CarFormValues>;
}

/** The five fields a car can't be saved without, and the mileage. */
export function MainFields({ control, setValue }: MainFieldsProps) {
  const make = useWatch({ control, name: "make" });
  const brands = useCarBrands();
  const models = useCarModels(make);

  return (
    <div className="grid gap-3.5 @md:grid-cols-2 @3xl:grid-cols-1">
      <h3 className="font-semibold text-text-primary @md:col-span-full">
        მთავარი
      </h3>
      <SelectField
        control={control}
        name="make"
        label="მარკა *"
        options={brands.toSorted((a, b) => a.label.localeCompare(b.label))}
        rules={carFormRules.make}
        // A model belongs to its make.
        onPick={() => setValue("model", "")}
      />
      <SelectField
        control={control}
        name="model"
        label="მოდელი *"
        options={models}
        rules={carFormRules.model}
        disabled={!make}
      />
      <TextField
        control={control}
        name="year"
        label="წელი *"
        type="number"
        inputMode="numeric"
        rules={carFormRules.year}
      />
      <TextField
        control={control}
        name="mileage"
        label="გარბენი (კმ)"
        type="number"
        inputMode="numeric"
        rules={carFormRules.wholeNumber}
      />
      <SelectField
        control={control}
        name="fuelType"
        label="საწვავი *"
        options={FUEL_TYPES}
        rules={carFormRules.fuelType}
      />
      <SelectField
        control={control}
        name="transmission"
        label="გადაცემათა კოლოფი *"
        options={TRANSMISSION_TYPES}
        rules={carFormRules.transmission}
      />
    </div>
  );
}
