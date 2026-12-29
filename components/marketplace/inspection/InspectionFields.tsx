"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { AnswerCount } from "./AnswerCount";
import { InspectionCar } from "./InspectionCar";
import { InspectionField } from "./InspectionField";
import {
  INSPECTION_SECTIONS,
  type InspectionField as Field,
} from "./inspectionSections";

/** So that the answers of one question stand in one line. */
const takesRow = (field: Field) =>
  field.kind === "rating" ||
  (field.kind === "select" && field.options.length > 3);

interface InspectionFieldsProps {
  bodyType?: string | null;
  /** Stands under the questions, or above the car on a narrow screen. */
  children?: ReactNode;
}

/**
 * The inspection part of a listing form: a car, and the questions about the
 * part of it that was clicked. Needs a FormProvider with `inspection` in it.
 */
export function InspectionFields({
  bodyType,
  children,
}: InspectionFieldsProps) {
  const [open, setOpen] = useState(INSPECTION_SECTIONS[0]);

  return (
    <div className="@container h-full">
      <div
        className={cn(
          "grid gap-5 @3xl:h-full @3xl:grid-cols-[2fr_3fr]",
          children && "@3xl:grid-rows-[minmax(0,1fr)_auto]",
        )}
      >
        <div
          className={cn(
            "flex rounded-md bg-surface-2/40",
            children && "@3xl:row-span-2",
          )}
        >
          <InspectionCar
            bodyType={bodyType ?? ""}
            open={open}
            onOpen={setOpen}
            mark={(section) => <AnswerCount section={section} />}
          />
        </div>
        {/* Where there is little room all of them lie in one place, so that nothing
            under them moves when another is opened. */}
        <div className="thin-scrollbar @container grid rounded-md bg-surface-2/40 p-5 @3xl:min-h-0 @3xl:overflow-y-auto">
          {INSPECTION_SECTIONS.map((section) => (
            <div
              key={section.title}
              role="group"
              aria-label={section.title}
              className={cn(
                "col-start-1 row-start-1 grid grid-flow-dense content-start gap-x-5 gap-y-4 @lg:grid-cols-2",
                section === open ? "drop-in" : "invisible @lg:hidden",
              )}
            >
              <h3 className="col-span-full text-lg font-bold text-text-primary">
                {section.title}
              </h3>
              {section.fields.map((field) => (
                <div
                  key={field.name}
                  className={cn(takesRow(field) && "col-span-full")}
                >
                  <InspectionField field={field} />
                </div>
              ))}
            </div>
          ))}
        </div>
        {children && (
          <div className="order-first @3xl:order-none">{children}</div>
        )}
      </div>
    </div>
  );
}
