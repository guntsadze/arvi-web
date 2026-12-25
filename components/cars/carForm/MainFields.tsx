import { useWatch, type Control, type UseFormSetValue } from "react-hook-form";
import { ToggleGroup } from "@/components/ui/ToggleGroup";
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

/** The five fields a car can't be saved without. */
export function MainFields({ control, setValue }: MainFieldsProps) {
  const make = useWatch({ control, name: "make" });
  const brands = useCarBrands();
  const models = useCarModels(make);

  return (
    <section className="glass-card space-y-3 p-4">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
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
        <div className="col-span-2 sm:col-span-1">
          <TextField
            control={control}
            name="year"
            label="წელი *"
            type="number"
            inputMode="numeric"
            rules={carFormRules.year}
          />
        </div>
      </div>
      <ToggleGroup
        control={control}
        name="fuelType"
        label="საწვავი *"
        options={FUEL_TYPES}
        rules={carFormRules.fuelType}
      />
      <ToggleGroup
        control={control}
        name="transmission"
        label="გადაცემათა კოლოფი *"
        options={TRANSMISSION_TYPES}
        rules={carFormRules.transmission}
      />
    </section>
  );
}
