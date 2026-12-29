import type { Inspection } from "@/types/inspection.types";
import {
  INSPECTION_NOTES,
  INSPECTION_SECTIONS,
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
 * How much of a part is filled, from 0 to 1. What is typed does not count: not
 * everyone can measure a tyre, and there may be nothing to write.
 */
export function filledShare(
  { fields }: InspectionSection,
  inspection: Inspection,
) {
  const asked = fields.filter(
    ({ kind }) => kind !== "text" && kind !== "number",
  );
  const answered = asked.filter(({ name }) => isAnswered(inspection[name]));
  return answered.length / asked.length;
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
