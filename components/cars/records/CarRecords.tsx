import { useState } from "react";
import { ClipboardList, Wrench } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MAINTENANCE, MODIFICATIONS, type RecordKind } from "./recordKinds";
import { RecordsPanel } from "./RecordsPanel";

/** Opens the car's modifications and service history. They save on their own. */
export function CarRecords({ carId }: { carId: string }) {
  const [openKind, setOpenKind] = useState<RecordKind | null>(null);

  return (
    <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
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

      {openKind && (
        <RecordsPanel
          carId={carId}
          kind={openKind}
          onClose={() => setOpenKind(null)}
        />
      )}
    </div>
  );
}
