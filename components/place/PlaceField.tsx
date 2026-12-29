"use client";

import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";
import { PlaceMap } from "./PlaceMap";
import { PlaceSearch } from "./PlaceSearch";
import { usePlaceField } from "./usePlaceField";

/** Where the car can be seen: found by its street or marked on the map. */
export function PlaceField() {
  const { place, cityField, error, asksForCity, choose, pick, setExact } =
    usePlaceField();

  return (
    <div className="flex h-full flex-col gap-3">
      <PlaceSearch
        chosen={[place?.address, cityField.value].filter(Boolean).join(", ")}
        error={asksForCity ? undefined : error}
        inputRef={cityField.ref}
        onChoose={choose}
      />
      {asksForCity && <Input label="ქალაქი" error={error} {...cityField} />}
      <PlaceMap point={place} onPick={pick} className="min-h-56 flex-1" />
      {place && (
        <Checkbox
          label="ზუსტი ადგილი ყველამ დაინახოს"
          checked={place.isExact}
          onChange={(event) => setExact(event.target.checked)}
        />
      )}
    </div>
  );
}
