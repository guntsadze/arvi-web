import {
  BODY_TYPES,
  DRIVE_TYPES,
  FUEL_TYPES,
  labelOf,
  TRANSMISSION_TYPES,
} from "@/constants/carOptions";
import { formatNumber } from "@/lib/formatNumber";
import type { MapCar } from "@/types/carMap.types";

interface NumberAxis {
  label: string;
  /** The filter moves by this much. */
  step: number;
  unit?: string;
  numberOf: (car: MapCar) => number | null | undefined;
}

interface NameAxis {
  label: string;
  nameOf: (car: MapCar) => string | null | undefined;
}

export type Axis = NumberAxis | NameAxis;

/** What cars can be laid out by. Nobody has to fill in all of it. */
export const AXES = {
  year: { label: "წელი", step: 1, numberOf: (car) => car.year },
  mileage: {
    label: "გარბენი",
    step: 1000,
    unit: "კმ",
    numberOf: (car) => car.mileage,
  },
  horsepower: {
    label: "სიმძლავრე",
    step: 10,
    unit: "ცხ.ძ.",
    numberOf: (car) => car.horsepower,
  },
  modifications: {
    label: "მოდიფიკაციები",
    step: 1,
    numberOf: (car) => car._count.modifications,
  },
  make: { label: "მარკა", nameOf: (car) => car.make },
  body: {
    label: "ძარა",
    nameOf: (car) => labelOf(BODY_TYPES, car.bodyType),
  },
  transmission: {
    label: "გადაცემათა კოლოფი",
    nameOf: (car) => labelOf(TRANSMISSION_TYPES, car.transmission),
  },
  fuel: {
    label: "საწვავი",
    nameOf: (car) => labelOf(FUEL_TYPES, car.fuelType),
  },
  drive: {
    label: "წამყვანი თვლები",
    nameOf: (car) => labelOf(DRIVE_TYPES, car.driveType),
  },
} as const satisfies Record<string, Axis>;

export type AxisKey = keyof typeof AXES;

export const axisOf = (key: AxisKey): Axis => AXES[key];

export const isKnown = (car: MapCar, key: AxisKey) => {
  const axis = axisOf(key);
  const value = "step" in axis ? axis.numberOf(car) : axis.nameOf(car);
  return value != null && value !== "";
};

/** Years go without a comma, everything else with one. */
export const formatOn = (key: AxisKey, value: number) => {
  const axis = axisOf(key);
  const number = key === "year" ? String(value) : formatNumber(value);
  return "unit" in axis && axis.unit ? `${number} ${axis.unit}` : number;
};
