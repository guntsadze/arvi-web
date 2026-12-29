import { useState } from "react";
import { toast } from "sonner";
import { RecordForm } from "@/components/cars/records/RecordForm";
import type { RecordKind } from "@/components/cars/records/recordKinds";
import { RecordsSection } from "@/components/cars/records/RecordsSection";
import { SidePanel } from "@/components/ui/SidePanel";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import type { Car } from "@/types/car.types";
import type { RecordFiles, RecordFormValues } from "@/types/carRecord.types";

interface AddRecordPanelProps {
  car: Car;
  kind: RecordKind;
  onClose: () => void;
}

/** Adds a service visit or a modification, then shows it among the others. */
export function AddRecordPanel({ car, kind, onClose }: AddRecordPanelProps) {
  const [isSaved, setIsSaved] = useState(false);

  const save = async (values: RecordFormValues, files: RecordFiles) => {
    try {
      await kind.save(car.id, values, files);
      setIsSaved(true);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "ჩანაწერი ვერ შეინახა"));
    }
  };

  return (
    <SidePanel title={`${car.make} ${car.model}`} onClose={onClose}>
      {isSaved ? (
        <RecordsSection
          carId={car.id}
          carMileage={car.mileage}
          kind={kind}
          canEdit
        />
      ) : (
        <>
          <h3 className="font-bold text-text-primary">{kind.single}</h3>
          <RecordForm kind={kind} onSave={save} />
        </>
      )}
    </SidePanel>
  );
}
