import { DetailItem } from "@/components/marketplace/listing/DetailItem";
import type { Inspection } from "@/types/inspection.types";
import {
  INSPECTION_NOTES,
  INSPECTION_SECTIONS,
  type InspectionField,
} from "./inspectionSections";
import { isAnswered } from "./inspectionValues";

const FIELDS = [
  ...INSPECTION_SECTIONS.flatMap((section) => section.fields),
  INSPECTION_NOTES,
];
const RATINGS = FIELDS.filter((field) => field.kind === "rating");
const DETAILS = FIELDS.filter((field) => field.kind !== "rating");

/** What the seller reported about the car's condition, as a buyer sees it. */
export function InspectionReport({ inspection }: { inspection: Inspection }) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-bold">ტექნიკური შემოწმება</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {RATINGS.filter(({ name }) => isAnswered(inspection[name])).map(
          ({ name, label }) => (
            <div
              key={name}
              className="p-4 rounded-md bg-surface-2/60 flex flex-col items-center text-center"
            >
              <span className="text-accent text-2xl font-bold">
                {inspection[name]}/10
              </span>
              <span className="text-xs text-text-secondary mt-1">{label}</span>
            </div>
          ),
        )}
      </div>

      <dl className="flex flex-wrap gap-x-4 gap-y-3 sm:gap-x-8">
        {DETAILS.map((field) => (
          <DetailItem
            key={field.name}
            label={field.label}
            value={displayValue(field, inspection[field.name])}
          />
        ))}
      </dl>
    </section>
  );
}

function displayValue(
  field: InspectionField,
  value: Inspection[keyof Inspection],
) {
  if (field.kind !== "select") return value;
  return field.options.find((option) => option.value === value)?.label ?? value;
}
