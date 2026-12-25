import { differenceInCalendarDays, parseISO } from "date-fns";
import type { CarRecord } from "@/types/carRecord.types";

const SOON_KM = 1000;
const SOON_DAYS = 30;

export interface NextService {
  id: string;
  type: string;
  parts: string[];
  urgency: "overdue" | "soon" | "later";
}

const km = (distance: number) => `${distance.toLocaleString("ka-GE")} კმ`;

function distancePart(nextMileage: number, currentMileage: number) {
  if (!currentMileage) return `${km(nextMileage)}-ზე`;
  const left = nextMileage - currentMileage;
  return left > 0 ? `${km(left)}-ში` : `${km(-left)}-ით გადაცილებული`;
}

function datePart(daysLeft: number) {
  if (daysLeft === 0) return "დღეს";
  return daysLeft > 0 ? `${daysLeft} დღეში` : `${-daysLeft} დღით გადაცილებული`;
}

/**
 * What the car needs next. Only the latest visit of each type counts: a new oil
 * change replaces the plan of the one before. Expects the newest record first.
 */
export function nextServices(
  records: CarRecord[],
  carMileage?: number | null,
): NextService[] {
  // Owners write the mileage at a visit more often than they update the car.
  const mileages = records.map((record) => record.mileage ?? 0);
  const mileage = Math.max(carMileage ?? 0, ...mileages);

  const latest = records.filter(
    (record, index) =>
      records.findIndex((other) => other.type === record.type) === index,
  );
  return latest.flatMap((record) => {
    const { id, type, nextMileage, nextDate } = record;
    const kmLeft =
      nextMileage && mileage ? nextMileage - mileage : Number.POSITIVE_INFINITY;
    const daysLeft = nextDate
      ? differenceInCalendarDays(parseISO(nextDate.slice(0, 10)), new Date())
      : Number.POSITIVE_INFINITY;

    const parts = [
      ...(nextMileage ? [distancePart(nextMileage, mileage)] : []),
      ...(nextDate ? [datePart(daysLeft)] : []),
    ];
    if (!parts.length) return [];

    const isOverdue = kmLeft <= 0 || daysLeft < 0;
    const isSoon = kmLeft <= SOON_KM || daysLeft <= SOON_DAYS;
    return {
      id,
      type,
      parts,
      urgency: isOverdue ? "overdue" : isSoon ? "soon" : "later",
    };
  });
}
