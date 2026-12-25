import { useState } from "react";
import { Loader2, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { CarRecord } from "@/types/carRecord.types";
import { NextServices } from "./NextServices";
import { RecordCard } from "./RecordCard";
import { RecordForm } from "./RecordForm";
import { MAINTENANCE, type RecordKind } from "./recordKinds";
import { SidePanel } from "@/components/ui/SidePanel";
import { useCarRecords } from "./useCarRecords";

interface RecordsSectionProps {
  carId: string;
  carMileage?: number | null;
  kind: RecordKind;
  canEdit: boolean;
}

/** One kind of the car's records. The owner adds and edits them right here. */
export function RecordsSection(props: RecordsSectionProps) {
  const { carId, carMileage, kind, canEdit } = props;
  const { records, loadFailed, save, remove } = useCarRecords(carId, kind);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [edited, setEdited] = useState<CarRecord>();

  const openForm = (record?: CarRecord) => {
    setEdited(record);
    setIsFormOpen(true);
  };

  if (records?.length === 0 && !canEdit) return null;

  return (
    <section className="space-y-3">
      <div className="flex min-h-10 items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-text-primary">{kind.title}</h2>
        {canEdit && (
          <Button type="button" size="sm" onClick={() => openForm()}>
            <Plus size={16} />
            დამატება
          </Button>
        )}
      </div>

      {loadFailed && (
        <p className="text-sm text-error">ჩანაწერები ვერ ჩაიტვირთა</p>
      )}
      {!records && !loadFailed && (
        <Loader2 className="mx-auto animate-spin text-text-muted" />
      )}
      {records && kind === MAINTENANCE && (
        <NextServices records={records} carMileage={carMileage} />
      )}
      <ul className="space-y-3">
        {records?.map((record) => (
          <RecordCard
            key={record.id}
            kind={kind}
            record={record}
            canEdit={canEdit}
            onEdit={() => openForm(record)}
            onRemove={() => {
              if (window.confirm(`წავშალოთ „${record.title}“?`))
                remove(record.id);
            }}
          />
        ))}
      </ul>

      {isFormOpen && (
        <SidePanel title={kind.title} onClose={() => setIsFormOpen(false)}>
          <RecordForm
            kind={kind}
            record={edited}
            onSave={async (values, files) => {
              const isSaved = await save(values, files, edited?.id);
              if (isSaved) setIsFormOpen(false);
            }}
          />
        </SidePanel>
      )}
    </section>
  );
}
