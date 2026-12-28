import { useRef, useState } from "react";
import { useController, useFormContext } from "react-hook-form";
import { placesService } from "@/services/places.service";
import type { FoundPlace, ListingPlace, MapPoint } from "@/types/place.types";

export interface PlaceForm {
  /** The city, which lists and filters show. */
  location: string;
  place: ListingPlace | null;
}

/** The place in a listing's form. The city follows the point on the map. */
export function usePlaceField() {
  const { control } = useFormContext<PlaceForm>();
  const { field: placeField } = useController({ control, name: "place" });
  const { field: cityField, fieldState: cityState } = useController({
    control,
    name: "location",
    rules: { validate: (city) => !!city?.trim() || "მიუთითე მისამართი" },
  });
  const [asksForCity, setAsksForCity] = useState(false);
  const lastPoint = useRef<MapPoint | null>(null);
  const place = placeField.value;
  const isExact = place?.isExact ?? false;

  const save = (point: MapPoint, found: FoundPlace | null) => {
    const { latitude, longitude } = point;
    const address = found?.address ?? undefined;
    placeField.onChange({ latitude, longitude, address, isExact });
    cityField.onChange(found?.city ?? "");
  };

  const choose = (found: FoundPlace) => {
    lastPoint.current = found;
    save(found, found);
    setAsksForCity(!found.city);
  };

  const pick = async (point: MapPoint) => {
    lastPoint.current = point;
    save(point, null);
    setAsksForCity(false);
    const found = await placesService.at(point).catch(() => null);
    // Another point was chosen while this one was looked up.
    if (lastPoint.current !== point) return;
    if (found) save(point, found);
    setAsksForCity(!found?.city);
  };

  return {
    place,
    cityField,
    error: cityState.error?.message,
    asksForCity,
    choose,
    pick,
    setExact: (exact: boolean) =>
      place && placeField.onChange({ ...place, isExact: exact }),
  };
}
