import { useEffect, useState } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import type { CarRecord, NewCarRecord, RecordKind } from "./recordKinds";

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

  /** Tells whether it worked, so that the form knows when to empty itself. */
  const add = async (record: NewCarRecord) => {
    try {
      const added = await kind.add(carId, record);
      setRecords((current) => [added, ...(current ?? [])]);
      return true;
    } catch (error) {
      toast.error(getApiErrorMessage(error, "ჩანაწერი ვერ დაემატა"));
      return false;
    }
  };

  const remove = async (id: string) => {
    try {
      await kind.remove(id);
      setRecords((current) => current?.filter((item) => item.id !== id) ?? null);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "ჩანაწერი ვერ წაიშალა"));
    }
  };

  return { records, loadFailed, add, remove };
}
