import { SectionWrapper } from "@/components/ui/SectionWrapper";
import type { Car } from "@/types/car.types";
import { carFacts } from "./carFacts";
import { DetailItem } from "./DetailItem";

interface CarSpecsProps {
  car?: Car | null;
  description?: string | null;
}

/** The car's own data, and what the owner wrote about it. */
export function CarSpecs({ car, description }: CarSpecsProps) {
  return (
    <SectionWrapper title="მონაცემები">
      <dl className="flex flex-wrap gap-x-4 gap-y-3 sm:gap-x-8">
        {carFacts(car).map(({ label, value, icon: Icon }) => (
          <DetailItem
            key={label}
            label={label}
            value={value}
            icon={Icon && <Icon size={14} />}
          />
        ))}
      </dl>

      {description && (
        <div className="mt-8 p-6 rounded-xl bg-surface-1/40 border border-border">
          <h4 className="text-text-secondary text-sm mb-3">აღწერა</h4>
          <p className="text-text-secondary leading-relaxed whitespace-pre-line">
            {description}
          </p>
        </div>
      )}
    </SectionWrapper>
  );
}
