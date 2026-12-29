"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { InspectionCar } from "./InspectionCar";
import { InspectionField } from "./InspectionField";
import { INSPECTION_NOTES, INSPECTION_SECTIONS } from "./inspectionSections";

/**
 * The inspection part of a listing form: a car, and the questions about the
 * part of it that was clicked. Needs a FormProvider with `inspection` in it.
 */
export function InspectionFields({ bodyType }: { bodyType?: string | null }) {
  const [open, setOpen] = useState(INSPECTION_SECTIONS[0]);

  return (
    <div className="@container">
      <div className="grid items-start gap-x-6 gap-y-4 @3xl:grid-cols-[2fr_3fr]">
        <div className="space-y-4">
          <InspectionCar
            bodyType={bodyType ?? ""}
            open={open}
            onOpen={setOpen}
          />
          <InspectionField field={INSPECTION_NOTES} />
        </div>
        {/* All of them in one place, so the window keeps the height of the tallest. */}
        <div className="@container grid">
          {INSPECTION_SECTIONS.map((section) => (
            <div
              key={section.title}
              role="group"
              aria-label={section.title}
              className={cn(
                "col-start-1 row-start-1 grid content-start gap-x-6 gap-y-4 @lg:grid-cols-2",
                section === open ? "drop-in" : "invisible",
              )}
            >
              {section.fields.map((field) => (
                <div
                  key={field.name}
                  className={cn(field.kind === "rating" && "col-span-full")}
                >
                  <InspectionField field={field} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
