import { roundTicks } from "@/components/photo-map/ticks";
import type { MapCar } from "@/types/carMap.types";
import { axisOf, formatOn, type AxisKey } from "./axes";

export type Range = [from: number, to: number];

/** An axis with what is picked on it. Nothing picked shows every car. */
export interface AxisFilter {
  key: AxisKey;
  range: Range | null;
  names: string[];
}

/** Parts of the way along the axis, from 0 to 1. */
interface AxisScale {
  /** Null for a car that is filtered out, or that has nothing to go by. */
  place: (car: MapCar) => number | null;
  /** `room` is the length of the axis in pixels. */
  ticks: (room: number) => { part: number; label: string }[];
}

const NUMBER_ROOM = 90;
const NAME_ROOM = 24;

export const wholeAxis = (key: AxisKey): AxisFilter => ({
  key,
  range: null,
  names: [],
});

export const isFiltered = ({ range, names }: AxisFilter) =>
  range !== null || names.length > 0;

/** From the lowest to the highest among the cars, in whole steps. */
export function limitsOf(cars: MapCar[], key: AxisKey): Range | null {
  const axis = axisOf(key);
  if (!("step" in axis)) return null;
  const numbers = cars.flatMap((car) => axis.numberOf(car) ?? []);
  if (numbers.length === 0) return null;

  const from = Math.floor(Math.min(...numbers) / axis.step) * axis.step;
  const to = Math.ceil(Math.max(...numbers) / axis.step) * axis.step;
  return [from, Math.max(to, from + axis.step)];
}

export function namesOf(cars: MapCar[], key: AxisKey): string[] {
  const axis = axisOf(key);
  if ("step" in axis) return [];
  const names = cars.flatMap((car) => axis.nameOf(car) || []);
  return [...new Set(names)].toSorted((a, b) => a.localeCompare(b, "ka"));
}

export function scaleOf(cars: MapCar[], filter: AxisFilter): AxisScale {
  const { key, range, names } = filter;
  const axis = axisOf(key);

  if ("step" in axis) {
    const limits = range ?? limitsOf(cars, key);
    // Nobody has filled it in yet.
    if (!limits) return { place: () => null, ticks: () => [] };
    const [from, to] = limits;
    const partOf = (value: number) => (value - from) / (to - from);
    return {
      place: (car) => {
        const value = axis.numberOf(car);
        return value == null || value < from || value > to
          ? null
          : partOf(value);
      },
      ticks: (room) =>
        roundTicks([from, to], room / NUMBER_ROOM).map((value) => ({
          part: partOf(value),
          label: formatOn(key, value),
        })),
    };
  }

  const shown = names.length > 0 ? names : namesOf(cars, key);
  const partOf = (index: number) => (index + 0.5) / shown.length;
  return {
    place: (car) => {
      const index = shown.indexOf(axis.nameOf(car) ?? "");
      return index < 0 ? null : partOf(index);
    },
    // Too many names would run into each other.
    ticks: (room) =>
      shown
        .map((label, index) => ({ part: partOf(index), label }))
        .filter(
          (_, index) =>
            index % Math.ceil((shown.length * NAME_ROOM) / room) === 0,
        ),
  };
}

/** The filter that shows only these cars. The same if the axis can't tell them apart. */
export function closeUpOn(cars: MapCar[], filter: AxisFilter): AxisFilter {
  const { key } = filter;
  const axis = axisOf(key);
  if ("step" in axis) {
    const areSame = new Set(cars.map(axis.numberOf)).size === 1;
    return areSame ? filter : { ...filter, range: limitsOf(cars, key) };
  }
  const names = namesOf(cars, key);
  return names.length === 1 ? filter : { ...filter, names };
}
