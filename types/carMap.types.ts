import type { Car } from "@/services/cars/cars.service";

/** One car as GET /cars/map returns it. */
export interface MapCar extends Pick<
  Car,
  | "id"
  | "make"
  | "model"
  | "year"
  | "mileage"
  | "horsepower"
  | "fuelType"
  | "transmission"
  | "driveType"
  | "bodyType"
  | "coverPhoto"
  | "photos"
> {
  _count: { modifications: number };
}
