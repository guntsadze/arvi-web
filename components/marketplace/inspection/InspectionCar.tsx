import type { ReactNode } from "react";
import { carShape } from "@/components/cars/carForm/carShapes";
import { cn } from "@/lib/utils";
import { CarParts } from "./CarParts";
import {
  INSPECTION_SECTIONS,
  type InspectionSection,
} from "./inspectionSections";
import { PartName } from "./PartName";

/** What `CarParts` shows of the box the shapes are drawn in. */
const VIEW = { left: 20, top: 25, width: 400, height: 165 };

interface InspectionCarProps {
  bodyType: string;
  open: InspectionSection;
  onOpen: (section: InspectionSection) => void;
  /** Stands beside the name of the part. */
  mark: (section: InspectionSection) => ReactNode;
}

/** The car from the side, with the names of its parts. A click opens one. */
export function InspectionCar(props: InspectionCarProps) {
  const { bodyType, open, onOpen, mark } = props;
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
    <div className="@container flex flex-1 items-center px-2 pt-8 pb-12 @sm:px-4">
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
                isChosen={section === open}
                isInside={section.part === "body" || section.part === "cabin"}
              >
                {mark(section)}
              </PartName>
            </button>
          );
        })}
      </div>
    </div>
  );
}
