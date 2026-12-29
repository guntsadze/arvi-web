"use client";

import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";
import { PlaceMap } from "./PlaceMap";
import { PlaceSearch } from "./PlaceSearch";
import { usePlaceField } from "./usePlaceField";

/** `PlaceField` for the top of a window: the address lies on a wide map. */
export function PlaceOnMap({ label }: { label: string }) {
  const { place, cityField, error, asksForCity, choose, pick, setExact } =
    usePlaceField();

  return (
    <div className="relative">
      <PlaceMap
        point={place}
        onPick={pick}
        className="h-52 rounded-none sm:h-80"
      />
      {/* No panel behind them: what is written on the map itself has its own. */}
      <div className="space-y-3 p-4 fields-on-map sm:[&_p]:w-fit sm:[&_p]:rounded-md sm:[&_p]:bg-surface-1 sm:[&_p]:px-2 sm:absolute sm:top-4 sm:left-4 sm:w-80 sm:p-0">
        <PlaceSearch
          label={label}
          chosen={[place?.address, cityField.value].filter(Boolean).join(", ")}
          error={asksForCity ? undefined : error}
          inputRef={cityField.ref}
          onChoose={choose}
        />
        {asksForCity && <Input label="ქალაქი" error={error} {...cityField} />}
        {place && (
          <div className="w-fit sm:rounded-md sm:bg-surface-1 sm:px-3 sm:py-2">
            <Checkbox
              label="ზუსტი ადგილი ყველამ დაინახოს"
              checked={place.isExact}
              onChange={(event) => setExact(event.target.checked)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
