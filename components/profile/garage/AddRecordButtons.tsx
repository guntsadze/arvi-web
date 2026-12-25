import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { RecordForm } from "@/components/cars/records/RecordForm";
import { RecordsSection } from "@/components/cars/records/RecordsSection";
import {
  MAINTENANCE,
  MODIFICATIONS,
  type RecordKind,
} from "@/components/cars/records/recordKinds";
import { Button } from "@/components/ui/Button";
import { SidePanel } from "@/components/ui/SidePanel";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import type { Car } from "@/types/car.types";
import type { RecordFiles, RecordFormValues } from "@/types/carRecord.types";

/** Adds a service visit or a modification to the car on stage. */
export function AddRecordButtons({ car }: { car: Car }) {
  const [openKind, setOpenKind] = useState<RecordKind | null>(null);
  const [isSaved, setIsSaved] = useState(false);

  const openForm = (kind: RecordKind) => {
    setIsSaved(false);
    setOpenKind(kind);
  };

  const save = async (values: RecordFormValues, files: RecordFiles) => {
    try {
      await openKind?.save(car.id, values, files);
      setIsSaved(true);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "ჩანაწერი ვერ შეინახა"));
    }
  };

  return (
    <div className="grid grid-cols-2 gap-2 border-t border-border p-3">
      {[MAINTENANCE, MODIFICATIONS].map((kind) => (
        <Button
          key={kind.single}
          type="button"
          variant="secondary"
          onClick={() => openForm(kind)}
        >
          <Plus size={16} />
          {kind.single}
        </Button>
      ))}

      {openKind && (
        <SidePanel
          title={`${car.make} ${car.model}`}
          onClose={() => setOpenKind(null)}
        >
          {/* The saved record shows among the car's others. */}
          {isSaved ? (
            <RecordsSection
              carId={car.id}
              carMileage={car.mileage}
              kind={openKind}
              canEdit
            />
          ) : (
            <>
              <h3 className="font-bold text-text-primary">{openKind.single}</h3>
              <RecordForm kind={openKind} onSave={save} />
            </>
          )}
        </SidePanel>
      )}
    </div>
  );
}
