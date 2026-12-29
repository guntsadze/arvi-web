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
export function SaleFields() {
  "use no memo";
  const { register, control } = useFormContext<SellCarForm>();
  const { errors } = useFormState({ control });
  const { field: currency } = useController({ control, name: "currency" });

  return (
    <div className="grid gap-4 [--height:clamp(11rem,26vh,16rem)] @3xl:grid-cols-[4fr_3fr]">
      <PlaceOnMap label="ავტომობილის ადგილმდებარეობა" />
      <div className="space-y-3">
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
        {/* As tall as the map, without the price above it. */}
        <Textarea
          label="აღწერა"
          className="h-[calc(var(--height)-4rem)] resize-none"
          {...register("description")}
        />
      </div>
    </div>
  );
}
