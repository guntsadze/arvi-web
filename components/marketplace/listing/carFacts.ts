import {
  Calendar,
  Fuel,
  Gauge,
  Settings2,
  Tag,
  type LucideIcon,
} from "lucide-react";
import { formatNumber } from "@/lib/formatNumber";
import {
  DRIVE_TYPES,
  FUEL_TYPES,
  labelOf,
  TRANSMISSION_TYPES,
} from "@/constants/carOptions";
import type { Car } from "@/types/car.types";

interface CarFact {
  label: string;
  value: string;
  icon?: LucideIcon;
}

/** What is known about a car. Whatever nobody filled in is left out. */
export function carFacts(car?: Car | null): CarFact[] {
  if (!car) return [];
  const facts = [
    { label: "მარკა", value: car.make, icon: Tag },
    { label: "მოდელი", value: car.model, icon: Settings2 },
    { label: "წელი", value: car.year, icon: Calendar },
    {
      label: "გარბენი",
      value: car.mileage && `${formatNumber(car.mileage)} კმ`,
      icon: Gauge,
    },
    { label: "საწვავი", value: labelOf(FUEL_TYPES, car.fuelType), icon: Fuel },
    { label: "ძრავი", value: car.engine },
    {
      label: "სიმძლავრე",
      value: car.horsepower && `${car.horsepower} ცხ.ძ.`,
    },
    {
      label: "კოლოფი",
      value: labelOf(TRANSMISSION_TYPES, car.transmission),
    },
    { label: "წამყვანი", value: labelOf(DRIVE_TYPES, car.driveType) },
  ];
  return facts.flatMap(({ value, ...fact }) =>
    value ? [{ ...fact, value: String(value) }] : [],
  );
}
