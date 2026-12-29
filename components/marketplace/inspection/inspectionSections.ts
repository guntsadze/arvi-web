import type { SelectOption } from "@/components/ui/Select";
import type { Inspection } from "@/types/inspection.types";
import * as answers from "./inspectionOptions";

export type InspectionField = { name: keyof Inspection; label: string } & (
  | { kind: "rating" | "flag" | "number" | "text" }
  | { kind: "select"; options: SelectOption[] }
);

export interface InspectionSection {
  title: string;
  /** Where it is on the drawn car, in the 440 by 200 box of `carShape`. */
  spot: { x: number; y: number } | "rearWheel";
  fields: InspectionField[];
}

/** Every inspection field once: the form and the buyer's report both draw from it. */
export const INSPECTION_SECTIONS: InspectionSection[] = [
  {
    title: "ძარა",
    spot: { x: 262, y: 112 },
    fields: [
      { name: "exteriorVisualRating", label: "გარეგნობა", kind: "rating" },
      {
        name: "bodyCondition",
        label: "საღებავი",
        kind: "select",
        options: answers.PAINT,
      },
      {
        name: "glassCondition",
        label: "შუშები",
        kind: "select",
        options: answers.GLASS,
      },
      { name: "hasRust", label: "ჟანგი ეტყობა", kind: "flag" },
      { name: "panelSymmetry", label: "ღრეჩოები თანაბარია", kind: "flag" },
    ],
  },
  {
    title: "სავალი ნაწილი",
    spot: "rearWheel",
    fields: [
      {
        name: "chassisStructuralRating",
        label: "სავალი ნაწილი",
        kind: "rating",
      },
      {
        name: "suspensionStatus",
        label: "ამორტიზატორები",
        kind: "select",
        options: answers.SUSPENSION,
      },
      {
        name: "brakeCondition",
        label: "მუხრუჭები",
        kind: "select",
        options: answers.BRAKES,
      },
      {
        name: "exhaustCondition",
        label: "მაყუჩი",
        kind: "select",
        options: answers.EXHAUST,
      },
      { name: "chassisCondition", label: "ძირის მდგომარეობა", kind: "text" },
      { name: "tireTreadDepth", label: "პროტექტორი (მმ)", kind: "number" },
      { name: "tireAge", label: "საბურავების წელი", kind: "number" },
      {
        name: "tireUniformity",
        label: "ოთხივე საბურავი ერთნაირია",
        kind: "flag",
      },
      { name: "catalystPresent", label: "კატალიზატორი ადგილზეა", kind: "flag" },
    ],
  },
  {
    title: "განათება",
    spot: { x: 52, y: 126 },
    fields: [
      { name: "lightsExhaustRating", label: "განათება", kind: "rating" },
      { name: "lightsFunctional", label: "ყველა ფარი მუშაობს", kind: "flag" },
    ],
  },
  {
    title: "სალონი",
    spot: { x: 195, y: 74 },
    fields: [
      { name: "cabinComfortTechRating", label: "სალონი", kind: "rating" },
      {
        name: "interiorCondition",
        label: "სალონის მდგომარეობა",
        kind: "select",
        options: answers.INTERIOR,
      },
      { name: "dashboardWarnings", label: "შეცდომები დაფაზე", kind: "text" },
      { name: "acFunctional", label: "კონდიციონერი მუშაობს", kind: "flag" },
      { name: "airbagsIntact", label: "აირბაგები ადგილზეა", kind: "flag" },
      { name: "isSmokedIn", label: "სალონში ეწეოდნენ", kind: "flag" },
      { name: "hasWaterDamage", label: "დატბორილია", kind: "flag" },
    ],
  },
  {
    title: "ძრავი",
    spot: { x: 108, y: 94 },
    fields: [
      {
        name: "drivetrainPerformanceRating",
        label: "ძრავი და მექანიკა",
        kind: "rating",
      },
      {
        name: "engineOilStatus",
        label: "ძრავის ზეთი",
        kind: "select",
        options: answers.OIL,
      },
      {
        name: "coolantStatus",
        label: "გამაგრილებელი სითხე",
        kind: "select",
        options: answers.COOLANT,
      },
      {
        name: "transmissionShift",
        label: "გადაცემათა კოლოფი",
        kind: "select",
        options: answers.TRANSMISSION,
      },
      { name: "engineNoise", label: "ძრავის ხმა", kind: "text" },
      { name: "oilLeaking", label: "ზეთი ჟონავს", kind: "flag" },
    ],
  },
];

/** About the whole car, so it belongs to no part of it. */
export const INSPECTION_NOTES: InspectionField = {
  name: "inspectorNotes",
  label: "შენიშვნა",
  kind: "text",
};
