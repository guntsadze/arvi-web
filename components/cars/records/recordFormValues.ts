import { format } from "date-fns";
import { toText } from "@/lib/formText";
import type { CarRecord, RecordFormValues } from "@/types/carRecord.types";

/** Today as a date input wants it, in the visitor's own time zone. */
export const today = () => format(new Date(), "yyyy-MM-dd");

/** The API sends midnight UTC, a date input takes only the day. */
const toDay = (date?: string | null) => toText(date).slice(0, 10);

/** Everything the form saves must be loaded here, or an edit would erase it. */
export function toRecordFormValues(
  defaultType: string,
  record?: CarRecord,
): RecordFormValues {
  return {
    type: record?.type ?? defaultType,
    title: toText(record?.title),
    description: toText(record?.description),
    date: record ? toDay(record.date) : today(),
    doneBy: toText(record?.doneBy),
    cost: toText(record?.cost),
    mileage: toText(record?.mileage),
    location: toText(record?.location),
    nextDate: toDay(record?.nextDate),
    nextMileage: toText(record?.nextMileage),
    brand: toText(record?.brand),
    hpGain: toText(record?.hpGain),
  };
}
