/** The condition report a seller may attach to a listing. */
export interface Inspection {
  exteriorVisualRating?: number;
  chassisStructuralRating?: number;
  lightsExhaustRating?: number;
  cabinComfortTechRating?: number;
  drivetrainPerformanceRating?: number;

  bodyCondition?: string;
  glassCondition?: string;
  hasRust?: boolean;
  panelSymmetry?: boolean;

  tireTreadDepth?: number;
  tireAge?: number;
  tireUniformity?: boolean;
  chassisCondition?: string;
  suspensionStatus?: string;

  lightsFunctional?: boolean;
  catalystPresent?: boolean;
  exhaustCondition?: string;

  interiorCondition?: string;
  isSmokedIn?: boolean;
  hasWaterDamage?: boolean;
  acFunctional?: boolean;
  airbagsIntact?: boolean;
  dashboardWarnings?: string;

  engineOilStatus?: string;
  coolantStatus?: string;
  transmissionShift?: string;
  brakeCondition?: string;
  engineNoise?: string;
  oilLeaking?: boolean;

  inspectorNotes?: string;
}
