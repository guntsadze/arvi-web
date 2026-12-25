import { Fragment } from "react";
import { Pencil, Plus } from "lucide-react";
import type { GarageSummary } from "@/types/user";

interface GarageSwitcherProps {
  garages: GarageSummary[];
  selectedId?: string;
  onSelect: (garageId: string) => void;
  /** Owner only. */
  onCreate?: () => void;
  /** Owner only. */
  onRename?: (garage: GarageSummary) => void;
}

const tab =
  "flex h-10 max-w-full items-center gap-2 rounded-md border border-border px-4 text-sm font-bold transition-colors";

/** The garages by name; the pressed one is the garage shown below. */
export function GarageSwitcher({
  garages,
  selectedId,
  onSelect,
  onCreate,
  onRename,
}: GarageSwitcherProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {garages.map((garage) => (
        <Fragment key={garage.id}>
          <button
            type="button"
            onClick={() => onSelect(garage.id)}
            aria-pressed={garage.id === selectedId}
            className={`${tab} text-text-secondary hover:text-text-primary aria-pressed:border-highlight aria-pressed:bg-surface-2 aria-pressed:text-text-primary`}
          >
            <span className="truncate">{garage.name}</span>
            <span className="font-normal text-text-secondary">
              {garage.carCount}
            </span>
          </button>
          {onRename && garage.id === selectedId && (
            <button
              type="button"
              onClick={() => onRename(garage)}
              aria-label="გარაჟის სახელის შეცვლა"
              className={`${tab} text-text-secondary hover:text-text-primary`}
            >
              <Pencil size={16} />
            </button>
          )}
        </Fragment>
      ))}
      {onCreate && (
        <button
          type="button"
          onClick={onCreate}
          className={`${tab} border-dashed text-text-secondary hover:text-text-primary`}
        >
          <Plus size={16} />
          ახალი გარაჟი
        </button>
      )}
    </div>
  );
}
