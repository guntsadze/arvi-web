import { useFormContext, useWatch } from "react-hook-form";
import { CarSilhouette } from "@/components/cars/carForm/CarSilhouette";
import { carShape } from "@/components/cars/carForm/carShapes";
import { cn } from "@/lib/utils";
import type { Inspection } from "@/types/inspection.types";
import {
  INSPECTION_SECTIONS,
  type InspectionSection,
} from "./inspectionSections";
import { filledShare } from "./inspectionValues";
import { PartMark } from "./PartMark";

/** What `CarSilhouette` shows of the box the shapes are drawn in. */
const VIEW = { left: 20, top: 25, width: 400, height: 165 };

interface InspectionCarProps {
  bodyType: string;
  open: InspectionSection;
  onOpen: (section: InspectionSection) => void;
}

/** The car from the side, with a mark on each part that tells how much of it is filled. */
export function InspectionCar({ bodyType, open, onOpen }: InspectionCarProps) {
  const { control } = useFormContext<{ inspection: Inspection }>();
  const inspection = useWatch({ control, name: "inspection" });
  const { wheels } = carShape(bodyType);

  return (
    <div className="rounded-md bg-surface-2/40 px-4 py-6">
      <div className="relative mx-auto w-full max-w-100">
        <CarSilhouette bodyType={bodyType} className="w-full" />
        {INSPECTION_SECTIONS.map((section) => {
          const { x, y } =
            section.spot === "rearWheel"
              ? { x: wheels.rear, y: wheels.y }
              : section.spot;
          const isOpen = section === open;
          return (
            <button
              key={section.title}
              type="button"
              aria-pressed={isOpen}
              onClick={() => onOpen(section)}
              style={{
                left: `${((x - VIEW.left) / VIEW.width) * 100}%`,
                top: `${((y - VIEW.top) / VIEW.height) * 100}%`,
              }}
              className="group absolute -translate-x-1/2 -translate-y-1/2"
            >
              <PartMark
                rating={ratingOf(section, inspection)}
                share={filledShare(section, inspection)}
                isOpen={isOpen}
              />
              <span
                className={cn(
                  "absolute left-1/2 -translate-x-1/2 text-xs font-medium whitespace-nowrap transition-colors",
                  // The names of the low ones stand under the car.
                  y > 120 ? "top-full mt-1.5" : "bottom-full mb-1.5",
                  isOpen
                    ? "text-text-primary"
                    : "text-text-secondary group-hover:text-text-primary",
                )}
              >
                {section.title}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ratingOf({ fields }: InspectionSection, inspection: Inspection) {
  const rating = fields.find(({ kind }) => kind === "rating");
  return Number((rating && inspection[rating.name]) ?? 0);
}
