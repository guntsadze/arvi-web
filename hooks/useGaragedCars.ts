import { useCallback, useEffect, useState } from "react";
import { carsService } from "@/services/cars/cars.service";
import type { Car } from "@/types/car.types";

function extractCars(response: unknown): Car[] {
  if (Array.isArray(response)) return response as Car[];
  if (
    response &&
    typeof response === "object" &&
    "data" in response &&
    Array.isArray((response as { data: unknown }).data)
  ) {
    return (response as { data: Car[] }).data;
  }
  return [];
}

/**
 * All of a user's cars, grouped by garage. The API puts every car in a garage
 * before a profile loads, so a car without one is skipped.
 */
export function useGaragedCars(userId: string) {
  // Null until the first load, so "still loading" never looks like "empty".
  const [carsByGarage, setCarsByGarage] = useState<Record<
    string,
    Car[]
  > | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);

  const refresh = useCallback(async () => {
    setLoadFailed(false);
    try {
      const response: unknown = await carsService.getUserGarage(userId, {
        page: 1,
        limit: 100,
      });
      const grouped: Record<string, Car[]> = {};
      for (const car of extractCars(response)) {
        if (!car.garageId) continue;
        (grouped[car.garageId] ??= []).push(car);
      }
      setCarsByGarage(grouped);
    } catch {
      setLoadFailed(true);
    }
  }, [userId]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return { carsByGarage, loadFailed, refresh };
}
