import { DetailItem } from "@/components/marketplace/listing/DetailItem";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import type { Inspection } from "@/types/inspection.types";
import {
  INSPECTION_SECTIONS,
  type InspectionField,
} from "./inspectionSections";

const FIELDS = INSPECTION_SECTIONS.flatMap((section) => section.fields);
const RATINGS = FIELDS.filter((field) => field.kind === "rating");
const DETAILS = FIELDS.filter((field) => field.kind !== "rating");

/** What the seller reported about the car's condition, as a buyer sees it. */
export function InspectionReport({ inspection }: { inspection: Inspection }) {
  return (
    <SectionWrapper title="ტექნიკური შემოწმება">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {RATINGS.map(({ name, label }) => (
          <div
            key={name}
            className="p-4 rounded-xl bg-accent/5 border border-accent/10 flex flex-col items-center text-center"
          >
            <span className="text-accent text-2xl font-bold">
              {inspection[name] ?? 0}/10
            </span>
            <span className="text-[11px] text-text-secondary uppercase mt-1">
              {label}
            </span>
          </div>
        ))}
      </div>

      <dl className="mt-6 flex flex-wrap gap-x-4 gap-y-3 sm:gap-x-8">
        {DETAILS.map((field) => (
          <DetailItem
            key={field.name}
            label={field.label}
            value={displayValue(field, inspection[field.name])}
          />
        ))}
      </dl>
    </SectionWrapper>
  );
}

function displayValue(
  field: InspectionField,
  value: Inspection[keyof Inspection],
) {
  if (field.kind !== "select") return value;
  return field.options.find((option) => option.value === value)?.label ?? value;
}
