import type { Control, UseFormRegister } from "react-hook-form";
import { Textarea } from "@/components/ui/Textarea";
import { CAR_CHARACTER_TAGS } from "@/constants/carOptions";
import type { CarFormValues } from "@/types/carForm.types";
import { carFormRules } from "./carFormRules";
import { SelectField } from "./SelectField";
import { TextField } from "./TextField";

interface MoreFieldsProps {
  control: Control<CarFormValues>;
  register: UseFormRegister<CarFormValues>;
}

/** What tells this very car from every other, and what it is to its owner. */
export function MoreFields({ control, register }: MoreFieldsProps) {
  return (
    <div className="mt-4 grid items-start gap-3.5 @md:grid-cols-2 @3xl:grid-cols-4">
      <TextField control={control} name="vin" label="VIN" />
      <TextField
        control={control}
        name="licensePlate"
        label="სანომრე ნიშანი"
        placeholder="XX-000-XX"
        rules={carFormRules.licensePlate}
      />
      <TextField control={control} name="paintCode" label="ფერის კოდი" />
      <TextField control={control} name="nickname" label="ზედმეტსახელი" />
      <SelectField
        control={control}
        name="characterTag"
        label="ხასიათი"
        options={CAR_CHARACTER_TAGS}
      />
      <div className="@md:col-span-full @3xl:col-span-3">
        {/* One line at first. It grows with the text. */}
        <Textarea
          label="ისტორია"
          rows={1}
          className="field-sizing-content max-h-40 resize-none"
          {...register("description")}
        />
      </div>
    </div>
  );
}
