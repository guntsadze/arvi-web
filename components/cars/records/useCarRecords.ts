import { useEffect, useState } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import type {
  CarRecord,
  RecordFiles,
  RecordFormValues,
} from "@/types/carRecord.types";
import type { RecordKind } from "./recordKinds";

/** Newest first, records without a date last: the order the API uses. */
const newestFirst = (records: CarRecord[]) =>
  records.toSorted((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));

/** One kind of a car's records. Every change goes to the API at once. */
export function useCarRecords(carId: string, kind: RecordKind) {
  const [records, setRecords] = useState<CarRecord[] | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    let isCurrent = true;
    kind
      .load(carId)
      .then((loaded) => isCurrent && setRecords(loaded))
      .catch(() => isCurrent && setLoadFailed(true));
    return () => {
      isCurrent = false;
    };
  }, [carId, kind]);

  /** Tells whether it worked, so that the form knows when to close. */
  const save = async (
    values: RecordFormValues,
    files: RecordFiles,
    id?: string,
  ) => {
    try {
      const saved = await kind.save(carId, values, files, id);
      setRecords((current) =>
        newestFirst([
          saved,
          ...(current ?? []).filter((record) => record.id !== saved.id),
        ]),
      );
      return true;
    } catch (error) {
      toast.error(getApiErrorMessage(error, "ჩანაწერი ვერ შეინახა"));
      return false;
    }
  };

  const remove = async (id: string) => {
    try {
      await kind.remove(id);
      setRecords(
        (current) => current?.filter((item) => item.id !== id) ?? null,
      );
    } catch (error) {
      toast.error(getApiErrorMessage(error, "ჩანაწერი ვერ წაიშალა"));
    }
  };

  return { records, loadFailed, save, remove };
}
