import { Fuel, Gauge, Settings } from "lucide-react";
import {
  DRIVE_TYPES,
  FUEL_TYPES,
  TRANSMISSION_TYPES,
} from "@/constants/carOptions";
import type { Car } from "@/services/cars/cars.service";

type Options = readonly { value: string; label: string }[];

const labelOf = (options: Options, value?: string) =>
  options.find((option) => option.value === value)?.label ?? value;

/** The car's numbers in tiles. What isn't filled in has no tile. */
export function CarSpecs({ car }: { car: Car }) {
  const specs = [
    {
      label: "ცხ.ძ.",
      icon: <Gauge size={16} />,
      value: car.horsepower && `${car.horsepower} hp`,
    },
    { label: "ბრუნვის მომენტი", value: car.torque && `${car.torque} Nm` },
    {
      label: "საწვავი",
      icon: <Fuel size={16} />,
      value: labelOf(FUEL_TYPES, car.fuelType),
    },
    {
      label: "გადაცემათა კოლოფი",
      icon: <Settings size={16} />,
      value: labelOf(TRANSMISSION_TYPES, car.transmission),
    },
    { label: "წამყვანი", value: labelOf(DRIVE_TYPES, car.driveType) },
    {
      label: "გარბენი",
      value: car.mileage != null && `${car.mileage.toLocaleString()} კმ`,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {specs
        .filter((spec) => spec.value)
        .map(({ label, icon, value }) => (
          <div key={label} className="rounded-lg bg-surface-1 p-4">
            <p className="flex items-center gap-2 text-sm text-text-secondary">
              {icon}
              {label}
            </p>
            <p className="text-xl font-bold">{value}</p>
          </div>
        ))}
    </div>
  );
}
