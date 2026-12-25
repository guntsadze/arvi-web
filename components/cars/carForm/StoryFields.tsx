import type { Control, UseFormRegister } from "react-hook-form";
import { Textarea } from "@/components/ui/Textarea";
import { ToggleGroup } from "@/components/ui/ToggleGroup";
import { CAR_CHARACTER_TAGS } from "@/constants/carOptions";
import type { CarFormValues } from "@/types/carForm.types";

interface StoryFieldsProps {
  control: Control<CarFormValues>;
  register: UseFormRegister<CarFormValues>;
}

/** What this car is to its owner. */
export function StoryFields({ control, register }: StoryFieldsProps) {
  return (
    <section className="glass-card space-y-3 p-4">
      <ToggleGroup
        control={control}
        name="characterTag"
        label="ხასიათი"
        options={CAR_CHARACTER_TAGS}
      />
      <Textarea label="ისტორია" rows={2} {...register("description")} />
    </section>
  );
}
