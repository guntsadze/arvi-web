import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Inspection } from "@/types/inspection.types";
import { InspectionCar } from "./InspectionCar";
import {
  INSPECTION_NOTES,
  INSPECTION_SECTIONS,
  type InspectionSection,
} from "./inspectionSections";
import { answersOf, ratingOf } from "./inspectionValues";

interface InspectionReportProps {
  inspection: Inspection;
  bodyType?: string | null;
}

/** What the seller reported about the car's condition, part by part. */
export function InspectionReport(props: InspectionReportProps) {
  const { inspection, bodyType } = props;
  const isKnown = (section: InspectionSection) =>
    !!ratingOf(section, inspection) || !!answersOf(section, inspection).length;
  const [open, setOpen] = useState(
    INSPECTION_SECTIONS.find(isKnown) ?? INSPECTION_SECTIONS[0],
  );
  const notes = inspection[INSPECTION_NOTES.name];

  return (
    <section
      aria-label="ტექნიკური შემოწმება"
      className="@container min-w-0 rounded-md bg-surface-2/60 p-4 text-sm"
    >
      <div className="grid gap-x-6 gap-y-4 @xl:grid-cols-[3fr_2fr]">
        <InspectionCar
          bodyType={bodyType ?? ""}
          open={open}
          onOpen={setOpen}
          mark={(section) => <Rating value={ratingOf(section, inspection)} />}
        />
        {/* All in one place, so that nothing moves when another is opened. */}
        <div className="grid items-center">
          {INSPECTION_SECTIONS.map((section) => (
            <PartAnswers
              key={section.part}
              section={section}
              inspection={inspection}
              isOpen={section === open}
            />
          ))}
        </div>
      </div>
      {notes && (
        <p className="mt-4 break-words whitespace-pre-line text-text-secondary">
          {String(notes)}
        </p>
      )}
    </section>
  );
}

const Rating = ({ value }: { value: number | null }) =>
  value ? <span className="font-bold tabular-nums">{value}/10</span> : null;

interface PartAnswersProps {
  section: InspectionSection;
  inspection: Inspection;
  isOpen: boolean;
}

function PartAnswers({ section, inspection, isOpen }: PartAnswersProps) {
  const answers = answersOf(section, inspection);

  return (
    <div
      className={cn(
        "col-start-1 row-start-1",
        isOpen ? "drop-in" : "invisible",
      )}
    >
      <h3 className="mb-3 flex justify-between gap-4 text-base font-bold">
        {section.title}
        <Rating value={ratingOf(section, inspection)} />
      </h3>
      <dl className="space-y-1.5">
        {answers.map(({ label, value }) => (
          <div key={label} className="flex justify-between gap-4">
            <dt className="text-text-secondary">{label}</dt>
            <dd className="min-w-0 text-right font-medium break-words">
              {value}
            </dd>
          </div>
        ))}
      </dl>
      {!answers.length && <p className="text-text-secondary">უცნობია</p>}
    </div>
  );
}
