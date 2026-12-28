import { useEffect, useEffectEvent, useState } from "react";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { carsService } from "@/services/cars/cars.service";
import type { Car } from "@/types/car.types";

const MOST_CARS = 100;

/** Someone's cars from all their garages. Those already seen come back at once. */
export function useCarsOf(userId: string) {
  const [carsByUser, setCarsByUser] = useState<Record<string, Car[]>>({});
  const [error, setError] = useState<{ of: string; message: string } | null>(
    null,
  );

  const load = async () => {
    setError(null);
    try {
      const { data } = (await carsService.getUserGarage(userId, {
        page: 1,
        limit: MOST_CARS,
      })) as { data: Car[] };
      setCarsByUser((known) => ({ ...known, [userId]: data }));
    } catch (err) {
      const message = getApiErrorMessage(err, "მანქანები ვერ ჩაიტვირთა");
      setError({ of: userId, message });
    }
  };

  const loadNew = useEffectEvent((id: string) => {
    if (!carsByUser[id]) void load();
  });
  useEffect(() => loadNew(userId), [userId]);

  return {
    cars: carsByUser[userId] ?? null,
    // The answer for someone chosen before says nothing about this one.
    error: error?.of === userId ? error.message : null,
    reload: load,
  };
}
