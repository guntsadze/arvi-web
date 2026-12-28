import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ClipboardList, Wrench } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { Car } from "@/services/cars/cars.service";
import { MAINTENANCE, MODIFICATIONS, type RecordKind } from "./recordKinds";
import { RecordsSection } from "./RecordsSection";
import { SidePanel } from "@/components/ui/SidePanel";

/** Opens the car's modifications and service history. They save on their own. */
export function CarRecords({ car }: { car: Car }) {
  const [openKind, setOpenKind] = useState<RecordKind | null>(null);

  const carName = `${car.make} ${car.model}`;

  return (
    <div className="grid grid-cols-2 gap-2">
      <Button
        type="button"
        variant="secondary"
        onClick={() => setOpenKind(MODIFICATIONS)}
      >
        <Wrench size={16} />
        {MODIFICATIONS.title}
      </Button>
      <Button
        type="button"
        variant="secondary"
        onClick={() => setOpenKind(MAINTENANCE)}
      >
        <ClipboardList size={16} />
        {MAINTENANCE.title}
      </Button>

      <AnimatePresence>
        {openKind && (
          <SidePanel title={carName} onClose={() => setOpenKind(null)}>
            <RecordsSection
              carId={car.id}
              carMileage={car.mileage}
              kind={openKind}
              canEdit
            />
          </SidePanel>
        )}
      </AnimatePresence>
    </div>
  );
}
