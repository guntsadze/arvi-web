import type { Car } from "@/types/car.types";

export const carTitle = (car: Car) =>
  car.nickname || `${car.make} ${car.model}`;
