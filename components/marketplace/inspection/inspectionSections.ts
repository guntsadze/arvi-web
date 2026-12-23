import type { SelectOption } from "@/components/ui/Select";
import type { Inspection } from "@/types/inspection.types";
import {
  PAINT,
  GLASS,
  SUSPENSION,
  EXHAUST,
  INTERIOR,
  OIL,
  COOLANT,
  TRANSMISSION,
  BRAKES,
} from "./inspectionOptions";

export type InspectionField = { name: keyof Inspection; label: string } & (
  | { kind: "rating" | "flag" | "number" | "text" }
  | { kind: "select"; options: SelectOption[] }
);

interface InspectionSection {
  title: string;
  fields: InspectionField[];
}

/** Every inspection field once: the form and the buyer's report both draw from it. */
export const INSPECTION_SECTIONS: InspectionSection[] = [
  {
    title: "ძარა",
    fields: [
      { name: "exteriorVisualRating", label: "გარეგნობა", kind: "rating" },
      {
        name: "bodyCondition",
        label: "საღებავი",
        kind: "select",
        options: PAINT,
      },
      {
        name: "glassCondition",
        label: "შუშები",
        kind: "select",
        options: GLASS,
      },
      { name: "hasRust", label: "ჟანგი ეტყობა", kind: "flag" },
      { name: "panelSymmetry", label: "ღრეჩოები თანაბარია", kind: "flag" },
    ],
  },
  {
    title: "საბურავები და სავალი ნაწილი",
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
        options: SUSPENSION,
      },
      { name: "chassisCondition", label: "ძირის მდგომარეობა", kind: "text" },
      { name: "tireTreadDepth", label: "პროტექტორი (მმ)", kind: "number" },
      { name: "tireAge", label: "საბურავების წელი", kind: "number" },
      {
        name: "tireUniformity",
        label: "ოთხივე საბურავი ერთნაირია",
        kind: "flag",
      },
    ],
  },
  {
    title: "განათება და გამონაბოლქვი",
    fields: [
      {
        name: "lightsExhaustRating",
        label: "განათება და გამონაბოლქვი",
        kind: "rating",
      },
      {
        name: "exhaustCondition",
        label: "მაყუჩი",
        kind: "select",
        options: EXHAUST,
      },
      { name: "lightsFunctional", label: "ყველა ფარი მუშაობს", kind: "flag" },
      { name: "catalystPresent", label: "კატალიზატორი ადგილზეა", kind: "flag" },
    ],
  },
  {
    title: "სალონი",
    fields: [
      { name: "cabinComfortTechRating", label: "სალონი", kind: "rating" },
      {
        name: "interiorCondition",
        label: "სალონის მდგომარეობა",
        kind: "select",
        options: INTERIOR,
      },
      { name: "dashboardWarnings", label: "შეცდომები დაფაზე", kind: "text" },
      { name: "acFunctional", label: "კონდიციონერი მუშაობს", kind: "flag" },
      { name: "airbagsIntact", label: "აირბაგები ადგილზეა", kind: "flag" },
      { name: "isSmokedIn", label: "სალონში ეწეოდნენ", kind: "flag" },
      { name: "hasWaterDamage", label: "დატბორილია", kind: "flag" },
    ],
  },
  {
    title: "ძრავი და მექანიკა",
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
        options: OIL,
      },
      {
        name: "coolantStatus",
        label: "გამაგრილებელი სითხე",
        kind: "select",
        options: COOLANT,
      },
      {
        name: "transmissionShift",
        label: "გადაცემათა კოლოფი",
        kind: "select",
        options: TRANSMISSION,
      },
      {
        name: "brakeCondition",
        label: "მუხრუჭები",
        kind: "select",
        options: BRAKES,
      },
      { name: "engineNoise", label: "ძრავის ხმა", kind: "text" },
      { name: "oilLeaking", label: "ზეთი ჟონავს", kind: "flag" },
      { name: "inspectorNotes", label: "შენიშვნა", kind: "text" },
    ],
  },
];
