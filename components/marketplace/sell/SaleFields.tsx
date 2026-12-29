import { useController, useFormContext, useFormState } from "react-hook-form";
import { CURRENCY_SIGNS } from "@/components/marketplace/listing/formatPrice";
import { PlaceOnMap } from "@/components/place/PlaceOnMap";
import { Input } from "@/components/ui/Input";
import { SwitchRow } from "@/components/ui/SwitchRow";
import { Textarea } from "@/components/ui/Textarea";
import { CURRENCIES } from "@/types/listing.types";
import type { SellCarForm } from "./useSellCar";

const CURRENCY_OPTIONS = CURRENCIES.map((value) => ({
  value,
  label: CURRENCY_SIGNS[value],
}));

/** The place, the price and the words of a new listing. */
export function SaleFields({ title }: { title: string }) {
  "use no memo";
  const { register, control } = useFormContext<SellCarForm>();
  const { errors } = useFormState({ control });
  const { field: currency } = useController({ control, name: "currency" });

  return (
    <>
      <PlaceOnMap label="ავტომობილის ადგილმდებარეობა" />
      <div className="grid gap-x-6 gap-y-4 px-6 pt-5 md:grid-cols-[2fr_3fr]">
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-text-primary">{title}</h2>
          <div className="flex items-start gap-2">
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
            <div className="mt-1.5 w-32 shrink-0">
              <SwitchRow
                label="ვალუტა"
                options={CURRENCY_OPTIONS}
                value={currency.value}
                onChange={currency.onChange}
              />
            </div>
          </div>
        </div>
        <Textarea label="აღწერა" rows={4} {...register("description")} />
      </div>
    </>
  );
}
