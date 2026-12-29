import { useFormContext, useFormState } from "react-hook-form";
import { PlaceField } from "@/components/place/PlaceField";
import { Input } from "@/components/ui/Input";
import { Select, toSelectOptions } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { CURRENCIES } from "@/types/listing.types";
import type { SellCarForm } from "./useSellCar";

/** The price, the words and the place of a new listing. */
export function SaleFields() {
  "use no memo";
  const { register, control } = useFormContext<SellCarForm>();
  const { errors } = useFormState({ control });

  return (
    <div className="grid gap-x-6 gap-y-4 md:grid-cols-2">
      <div className="space-y-4">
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
        <Textarea label="აღწერა" rows={7} {...register("description")} />
      </div>
      <PlaceField />
    </div>
  );
}
