import { useFormContext, useWatch } from "react-hook-form";
import { carShape } from "@/components/cars/carForm/carShapes";
import { cn } from "@/lib/utils";
import type { Inspection } from "@/types/inspection.types";
import { CarParts } from "./CarParts";
import {
  INSPECTION_SECTIONS,
  type InspectionSection,
} from "./inspectionSections";
import { countAnswers } from "./inspectionValues";
import { PartName } from "./PartName";

/** What `CarParts` shows of the box the shapes are drawn in. */
const VIEW = { left: 20, top: 25, width: 400, height: 165 };

interface InspectionCarProps {
  bodyType: string;
  open: InspectionSection;
  onOpen: (section: InspectionSection) => void;
}

/** The car from the side. A click on a part of it opens the questions about it. */
export function InspectionCar({ bodyType, open, onOpen }: InspectionCarProps) {
  const { control } = useFormContext<{ inspection: Inspection }>();
  const inspection = useWatch({ control, name: "inspection" });
  const { belt, names, wheels } = carShape(bodyType);

  const middle = (wheels.front + wheels.rear) / 2;
  // On the part itself, over it, or in the line under the wheels.
  const places = {
    cabin: { ...names.cabin, className: "-translate-y-1/2" },
    body: {
      x: names.body?.x ?? middle,
      y: names.body?.y ?? (belt + 142) / 2,
      className: "-translate-y-1/2",
    },
    engine: { ...names.engine, className: "-translate-y-full" },
    lights: { x: 62, y: 185, className: "" },
    chassis: { x: middle, y: 185, className: "" },
  };

  return (
    <div className="@container flex flex-1 items-center rounded-md bg-surface-2/40 px-2 pt-8 pb-12 @sm:px-4">
      <div className="relative mx-auto w-full max-w-160">
        <CarParts
          bodyType={bodyType}
          chosen={open.part}
          onChoose={(part) => {
            const section = INSPECTION_SECTIONS.find(
              (one) => one.part === part,
            );
            if (section) onOpen(section);
          }}
        />
        {INSPECTION_SECTIONS.map((section) => {
          const { x, y, className } = places[section.part];
          return (
            <button
              key={section.part}
              type="button"
              aria-pressed={section === open}
              onClick={() => onOpen(section)}
              style={{
                left: `${((x - VIEW.left) / VIEW.width) * 100}%`,
                top: `${((y - VIEW.top) / VIEW.height) * 100}%`,
              }}
              className={cn("group absolute -translate-x-1/2", className)}
            >
              <PartName
                title={section.title}
                {...countAnswers(section, inspection)}
                isChosen={section === open}
                isInside={section.part === "body" || section.part === "cabin"}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
