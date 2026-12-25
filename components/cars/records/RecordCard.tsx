import { format, parseISO } from "date-fns";
import { Pencil, Trash2 } from "lucide-react";
import type { CarRecord } from "@/types/carRecord.types";
import { typeLabel, type RecordKind } from "./recordKinds";
import { RecordPhotos } from "./RecordPhotos";

interface RecordCardProps {
  kind: RecordKind;
  record: CarRecord;
  canEdit: boolean;
  onEdit: () => void;
  onRemove: () => void;
}

/** Saved as midnight UTC, so another time zone could show the day before. */
const showDay = (date: string) =>
  format(parseISO(date.slice(0, 10)), "dd.MM.yyyy");

/** The short facts in one line. The API leaves out what isn't for this viewer. */
function facts(kind: RecordKind, record: CarRecord) {
  const label = typeLabel(kind, record.type);
  return [
    label !== record.title && label,
    record.date && showDay(record.date),
    record.mileage != null && `${record.mileage.toLocaleString("ka-GE")} კმ`,
    record.brand,
    record.hpGain && `${record.hpGain > 0 ? "+" : ""}${record.hpGain} ცხ.ძ.`,
    record.doneBy,
    record.location,
  ].filter(Boolean);
}

/** One service visit or modification in the car's history. */
export function RecordCard(props: RecordCardProps) {
  const { kind, record, canEdit, onEdit, onRemove } = props;

  return (
    <li className="rounded-lg border border-border bg-surface-1 p-4 text-sm">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold break-words text-text-primary">
            {record.title}
          </h3>
          <p className="mt-0.5 break-words text-text-secondary">
            {facts(kind, record).join(" · ")}
          </p>
        </div>
        {record.cost != null && (
          <span className="shrink-0 font-semibold text-text-primary">
            {record.cost.toLocaleString("ka-GE")} ₾
          </span>
        )}
        {canEdit && (
          <div className="flex shrink-0 gap-2 text-text-muted">
            <button
              type="button"
              onClick={onEdit}
              aria-label="რედაქტირება"
              className="transition-colors hover:text-text-primary"
            >
              <Pencil size={16} />
            </button>
            <button
              type="button"
              onClick={onRemove}
              aria-label="წაშლა"
              className="transition-colors hover:text-error"
            >
              <Trash2 size={16} />
            </button>
          </div>
        )}
      </div>
      {record.description && (
        <p className="mt-2 break-words whitespace-pre-wrap text-text-secondary">
          {record.description}
        </p>
      )}
      <RecordPhotos record={record} />
    </li>
  );
}
