import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Wrench, Zap } from "lucide-react";
import { toast } from "sonner";
import { RecordForm } from "@/components/cars/records/RecordForm";
import { RecordsSection } from "@/components/cars/records/RecordsSection";
import {
  MAINTENANCE,
  MODIFICATIONS,
  type RecordKind,
} from "@/components/cars/records/recordKinds";
import { SidePanel } from "@/components/ui/SidePanel";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import type { Car } from "@/types/car.types";
import type { RecordFiles, RecordFormValues } from "@/types/carRecord.types";
import { carAction } from "./carAction";

const BUTTONS = [
  { kind: MAINTENANCE, icon: Wrench },
  { kind: MODIFICATIONS, icon: Zap },
];

/** Adds a service visit or a modification to the car in the middle. */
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
    <>
      {BUTTONS.map(({ kind, icon: Icon }) => (
        <button
          key={kind.single}
          type="button"
          title={kind.single}
          onClick={() => openForm(kind)}
          className={carAction}
        >
          <Icon size={16} />
          <span className="max-md:sr-only">{kind.single}</span>
        </button>
      ))}

      <AnimatePresence>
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
                <h3 className="font-bold text-text-primary">
                  {openKind.single}
                </h3>
                <RecordForm kind={openKind} onSave={save} />
              </>
            )}
          </SidePanel>
        )}
      </AnimatePresence>
    </>
  );
}
