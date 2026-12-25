import { Calendar, Fuel, Gauge, Settings2, Tag } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import {
  DRIVE_TYPES,
  FUEL_TYPES,
  TRANSMISSION_TYPES,
} from "@/constants/carOptions";
import type { Car } from "@/types/car.types";
import { DetailItem } from "./DetailItem";

interface CarSpecsProps {
  car?: Car | null;
  description?: string | null;
}

/** The car's own data on a listing, and what the seller wrote about it. */
export function CarSpecs({ car, description }: CarSpecsProps) {
  return (
    <SectionWrapper title="მონაცემები">
      <dl className="flex flex-wrap gap-x-4 gap-y-3 sm:gap-x-8">
        <DetailItem label="მარკა" value={car?.make} icon={<Tag size={14} />} />
        <DetailItem
          label="მოდელი"
          value={car?.model}
          icon={<Settings2 size={14} />}
        />
        <DetailItem
          label="წელი"
          value={car?.year}
          icon={<Calendar size={14} />}
        />
        <DetailItem
          label="გარბენი"
          value={car?.mileage && `${car.mileage.toLocaleString()} კმ`}
          icon={<Gauge size={14} />}
        />
        <DetailItem
          label="საწვავი"
          value={labelOf(FUEL_TYPES, car?.fuelType)}
          icon={<Fuel size={14} />}
        />
        <DetailItem label="ძრავი" value={car?.engine} />
        <DetailItem
          label="სიმძლავრე"
          value={car?.horsepower && `${car.horsepower} ცხ.ძ.`}
        />
        <DetailItem
          label="კოლოფი"
          value={labelOf(TRANSMISSION_TYPES, car?.transmission)}
        />
        <DetailItem
          label="წამყვანი"
          value={labelOf(DRIVE_TYPES, car?.driveType)}
        />
      </dl>

      {description && (
        <div className="mt-8 p-6 rounded-xl bg-surface-1/40 border border-border">
          <h4 className="text-text-secondary text-xs font-mono uppercase mb-3 tracking-widest">
            აღწერა
          </h4>
          <p className="text-text-secondary leading-relaxed whitespace-pre-line">
            {description}
          </p>
        </div>
      )}
    </SectionWrapper>
  );
}

const labelOf = (
  options: readonly { value: string; label: string }[],
  value?: string | null,
) => options.find((option) => option.value === value)?.label ?? value;
