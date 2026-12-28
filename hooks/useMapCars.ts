import { useEffect, useEffectEvent, useState } from "react";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { carsService } from "@/services/cars/cars.service";
import type { MapCar } from "@/types/carMap.types";

/** Every public car, for the map. */
export function useMapCars() {
  const [cars, setCars] = useState<MapCar[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    try {
      setCars(await carsService.getMap());
      setError(null);
    } catch (err) {
      setError(getApiErrorMessage(err, "მანქანები ვერ ჩაიტვირთა"));
    }
  };

  const loadFirst = useEffectEvent(load);
  useEffect(() => {
    void loadFirst();
  }, []);

  return { cars, error, reload: load };
}
