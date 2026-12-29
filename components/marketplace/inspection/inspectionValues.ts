import type { Inspection } from "@/types/inspection.types";
import {
  INSPECTION_NOTES,
  INSPECTION_SECTIONS,
  type InspectionField,
  type InspectionSection,
} from "./inspectionSections";

/** "No" is an answer too. An untouched field is "", NaN or nothing at all. */
export const isAnswered = (value: unknown) =>
  value === false || (!!value && !Number.isNaN(value));

/** Whether the seller said anything about the car's condition. */
export const hasAnswers = (inspection: Inspection) =>
  [
    ...INSPECTION_SECTIONS.flatMap(({ fields }) => fields),
    INSPECTION_NOTES,
  ].some(({ name }) => isAnswered(inspection[name]));

/**
 * How many questions about a part are answered, and of how many. What is typed
 * does not count: not everyone can measure a tyre, and there may be nothing to
 * write.
 */
export function countAnswers(
  { fields }: InspectionSection,
  inspection: Inspection,
) {
  const asked = fields.filter(
    ({ kind }) => kind !== "text" && kind !== "number",
  );
  const answered = asked.filter(({ name }) => isAnswered(inspection[name]));
  return { answered: answered.length, asked: asked.length };
}

/** What was left blank goes as null, so it also clears an older answer. */
export function inspectionToSend(inspection: Inspection) {
  return Object.fromEntries(
    Object.entries(inspection).map(([name, value]) => [
      name,
      isAnswered(value) ? value : null,
    ]),
  );
}

/** The part's mark out of ten, if the seller gave one. */
export function ratingOf(
  { fields }: InspectionSection,
  inspection: Inspection,
) {
  const rating = fields.find(({ kind }) => kind === "rating");
  return (rating && Number(inspection[rating.name])) || null;
}

/** Everything else the seller said about the part, in words. */
export const answersOf = (
  { fields }: InspectionSection,
  inspection: Inspection,
) =>
  fields
    .filter(
      ({ kind, name }) => kind !== "rating" && isAnswered(inspection[name]),
    )
    .map((field) => ({
      label: field.label,
      value: inWords(field, inspection[field.name]),
    }));

function inWords(field: InspectionField, value: Inspection[keyof Inspection]) {
  if (typeof value === "boolean") return value ? "კი" : "არა";
  const option =
    field.kind === "select" &&
    field.options.find((option) => option.value === value);
  return option ? option.label : String(value);
}
