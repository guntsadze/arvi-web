import {
  carPicture,
  joinFacts,
  kilometres,
  type MapItem,
} from "@/components/photo-map/mapItem";
import type { LayoutFor } from "@/components/photo-map/mapLayout";
import { across, EDGE, upwards } from "@/components/photo-map/mapLayout";
import type { MapCar } from "@/types/carMap.types";
import { formatOn } from "./axes";
import { scaleOf, type AxisFilter } from "./axisScale";

export interface CarItem extends MapItem {
  car: MapCar;
}

export const itemOf = (car: MapCar): CarItem => ({
  id: car.id,
  href: `/cars/${car.id}`,
  title: `${car.make} ${car.model}`,
  facts: joinFacts([
    car.year,
    kilometres(car.mileage),
    car.horsepower && formatOn("horsepower", car.horsepower),
  ]),
  car,
  ...carPicture(car),
});

/** Where the cars go when one filter is across and the other goes up. */
export function layoutOf(
  cars: MapCar[],
  x: AxisFilter,
  y: AxisFilter,
): LayoutFor<CarItem> {
  const xScale = scaleOf(cars, x);
  const yScale = scaleOf(cars, y);

  return (size) => ({
    place: ({ car }) => ({
      x: across(xScale.place(car) ?? 0, size),
      y: upwards(yScale.place(car) ?? 0, size),
    }),
    xTicks: xScale
      .ticks(size.width - EDGE.left - EDGE.right)
      .map(({ part, label }) => ({ at: across(part, size), label })),
    yTicks: yScale
      .ticks(size.height - EDGE.top - EDGE.bottom)
      .map(({ part, label }) => ({ at: upwards(part, size), label })),
  });
}
