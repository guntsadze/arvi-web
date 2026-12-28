import { useState, type ReactNode } from "react";
import { AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { SidePanel } from "@/components/ui/SidePanel";
import { Loading, Skeleton } from "@/components/ui/Skeleton";
import type { CarRecord } from "@/types/carRecord.types";
import { NextServices } from "./NextServices";
import { RecordCard } from "./RecordCard";
import { RecordForm } from "./RecordForm";
import { MAINTENANCE, type RecordKind } from "./recordKinds";
import type { useCarRecords } from "./useCarRecords";

interface RecordsPanelProps {
  history: ReturnType<typeof useCarRecords>;
  carMileage?: number | null;
  kind: RecordKind;
  canEdit: boolean;
  /** Beside the button that adds a record. */
  heading?: ReactNode;
  /** Only an icon to add a record, and long lists scroll inside. */
  isCompact?: boolean;
}

/** The records themselves. The owner adds and edits them right here. */
export function RecordsPanel(props: RecordsPanelProps) {
  const { history, carMileage, kind, canEdit, heading, isCompact } = props;
  const { records, loadFailed, save, remove } = history;
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [edited, setEdited] = useState<CarRecord>();

  const openForm = (record?: CarRecord) => {
    setEdited(record);
    setIsFormOpen(true);
  };

  return (
    <section className="space-y-3">
      {(heading || canEdit) && (
        <div className="flex min-h-10 items-center justify-between gap-3">
          {heading}
          {canEdit && isCompact && (
            <IconButton
              icon={Plus}
              label={`${kind.single}: დამატება`}
              onClick={() => openForm()}
            />
          )}
          {canEdit && !isCompact && (
            <Button type="button" size="sm" onClick={() => openForm()}>
              <Plus size={16} />
              დამატება
            </Button>
          )}
        </div>
      )}

      {loadFailed && (
        <p className="text-sm text-error">ჩანაწერები ვერ ჩაიტვირთა</p>
      )}
      {!records && !loadFailed && (
        <Loading className="space-y-3">
          <Skeleton className="h-16" />
          <Skeleton className="h-16" />
        </Loading>
      )}
      {records && kind === MAINTENANCE && (
        <NextServices records={records} carMileage={carMileage} />
      )}
      {isCompact && records?.length === 0 && (
        <p className="text-sm text-text-secondary">ცარიელია</p>
      )}
      <ul
        className={
          isCompact
            ? "thin-scrollbar max-h-96 space-y-3 overflow-y-auto"
            : "space-y-3"
        }
      >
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

      <AnimatePresence>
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
      </AnimatePresence>
    </section>
  );
}
