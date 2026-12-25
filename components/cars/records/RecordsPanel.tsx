import { createPortal } from "react-dom";
import { Loader2, Trash2, X } from "lucide-react";
import { RecordForm } from "./RecordForm";
import type { RecordKind } from "./recordKinds";
import { useCarRecords } from "./useCarRecords";

interface RecordsPanelProps {
  carId: string;
  kind: RecordKind;
  onClose: () => void;
}

/** Side panel with one kind of the car's records: see, add and delete. */
export function RecordsPanel({ carId, kind, onClose }: RecordsPanelProps) {
  const { records, loadFailed, add, remove } = useCarRecords(carId, kind);

  // Outside the car form in the page, because a form can't hold another form.
  return createPortal(
    <div className="fixed inset-0 z-[220] flex justify-end">
      <div onClick={onClose} className="absolute inset-0 bg-background/80" />

      <div
        role="dialog"
        aria-modal
        aria-label={kind.title}
        // React passes events on to the car form, which would save itself.
        onSubmit={(event) => event.stopPropagation()}
        className="relative flex h-full w-full max-w-md flex-col gap-5 overflow-y-auto border-l border-border bg-card p-5"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-text-primary">{kind.title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="დახურვა"
            className="text-text-muted transition-colors hover:text-text-primary"
          >
            <X size={20} />
          </button>
        </div>

        <RecordForm kind={kind} onAdd={add} />

        {loadFailed && (
          <p className="text-sm text-error">ჩანაწერები ვერ ჩაიტვირთა</p>
        )}
        {!records && !loadFailed && (
          <Loader2 className="mx-auto animate-spin text-text-muted" />
        )}
        <ul className="space-y-2">
          {records?.map((record) => (
            <li
              key={record.id}
              className="flex items-center justify-between gap-3 rounded-md border border-border px-3 py-2 text-sm"
            >
              <span className="min-w-0 truncate text-text-primary">
                {record.title}
              </span>
              <span className="ml-auto shrink-0 text-text-muted">
                {record.cost != null && `${record.cost} ₾`}
              </span>
              <button
                type="button"
                onClick={() => remove(record.id)}
                aria-label="წაშლა"
                className="shrink-0 text-text-muted transition-colors hover:text-error"
              >
                <Trash2 size={16} />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>,
    document.body,
  );
}
