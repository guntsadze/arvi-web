import type { Inspection } from "@/types/inspection.types";

/** A healthy car: the seller changes only what is wrong. */
export const INSPECTION_DEFAULTS: Inspection = {
  exteriorVisualRating: 7,
  chassisStructuralRating: 7,
  lightsExhaustRating: 7,
  cabinComfortTechRating: 7,
  drivetrainPerformanceRating: 7,
  hasRust: false,
  panelSymmetry: true,
  tireUniformity: true,
  lightsFunctional: true,
  catalystPresent: true,
  isSmokedIn: false,
  hasWaterDamage: false,
  acFunctional: true,
  airbagsIntact: true,
  oilLeaking: false,
};

const isEmpty = (value: unknown) => value === "" || Number.isNaN(value);

/** Clears what was left blank: an untouched select is "" and an empty number is NaN. */
export function inspectionToSend(inspection: Inspection) {
  return Object.fromEntries(
    Object.entries(inspection).map(([name, value]) => [
      name,
      isEmpty(value) ? null : value,
    ]),
  );
}
