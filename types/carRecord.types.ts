import type { AttachedMedia } from "@/services/media.service";

/** A service visit or a modification, in the same words for both. */
export interface CarRecord {
  id: string;
  type: string;
  title: string;
  description?: string | null;
  date?: string | null;
  doneBy?: string | null;
  media: AttachedMedia[];

  /** Only the owner gets these two. */
  cost?: number | null;
  receipt?: AttachedMedia | null;

  // Service visits
  mileage?: number | null;
  location?: string | null;
  nextDate?: string | null;
  nextMileage?: number | null;

  // Modifications
  brand?: string | null;
  hpGain?: number | null;
}

/** The record form while the user fills it in. Numbers are text too. */
export interface RecordFormValues {
  type: string;
  title: string;
  description: string;
  date: string;
  doneBy: string;
  cost: string;
  mileage: string;
  location: string;
  nextDate: string;
  nextMileage: string;
  brand: string;
  hpGain: string;
}

/** Uploaded files of a record. */
export interface RecordFiles {
  mediaIds: string[];
  receiptMediaId: string | null;
}
