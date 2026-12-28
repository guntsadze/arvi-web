import { useRef, useState } from "react";
import { Check, ChevronDown, Pencil, Plus } from "lucide-react";
import { useCloseOutside } from "@/hooks/useCloseOutside";
import { cn } from "@/lib/utils";
import type { GarageSummary } from "@/types/user";

interface GarageMenuProps {
  garages: GarageSummary[];
  selected?: GarageSummary;
  onSelect: (garageId: string) => void;
  /** Owner only. */
  onCreate?: () => void;
  /** Owner only. */
  onRename?: (garage: GarageSummary) => void;
}

const row =
  "flex min-w-0 items-center gap-2 rounded-md px-3 py-2 text-left text-text-primary transition-colors hover:bg-surface-1-hover";

/** The name of the garage below; a click drops the others down. */
export function GarageMenu(props: GarageMenuProps) {
  const { garages, selected, onSelect, onCreate, onRename } = props;
  const [isOpen, setIsOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  useCloseOutside(menu, isOpen, () => setIsOpen(false));

  const thenClose = (action: () => void) => () => {
    setIsOpen(false);
    action();
  };

  // A visitor has nothing to choose from a single garage.
  if (garages.length < 2 && !onCreate) {
    return (
      <p className="truncate text-center text-lg font-semibold text-text-primary">
        {selected?.name}
      </p>
    );
  }

  return (
    <div ref={menu} className="relative z-40 flex justify-center">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="flex max-w-full items-center gap-2 rounded-md px-3 py-1.5 text-lg font-semibold text-text-primary transition-colors hover:bg-surface-1-hover"
      >
        <span className="truncate">{selected?.name ?? "გარაჟი"}</span>
        <ChevronDown
          size={18}
          className={cn(
            "shrink-0 text-text-secondary transition-transform",
            isOpen && "rotate-180",
          )}
        />
      </button>

      {isOpen && (
        <div className="drop-in glass-over absolute top-full mt-1 w-72 max-w-full rounded-md border border-border bg-surface-1 p-1.5 shadow-lg">
          {garages.map((garage) => (
            <div key={garage.id} className="flex">
              <button
                type="button"
                aria-current={garage.id === selected?.id}
                onClick={thenClose(() => onSelect(garage.id))}
                className={cn(row, "group flex-1")}
              >
                <Check
                  size={16}
                  className="invisible shrink-0 group-aria-[current=true]:visible"
                />
                <span className="truncate">{garage.name}</span>
                <span className="ml-auto text-sm text-text-secondary">
                  {garage.carCount}
                </span>
              </button>
              {onRename && (
                <button
                  type="button"
                  aria-label={`${garage.name}: სახელის შეცვლა`}
                  onClick={thenClose(() => onRename(garage))}
                  className={cn(row, "shrink-0 text-text-secondary")}
                >
                  <Pencil size={15} />
                </button>
              )}
            </div>
          ))}
          {onCreate && (
            <button
              type="button"
              onClick={thenClose(onCreate)}
              className={cn(row, "w-full")}
            >
              <Plus size={16} />
              ახალი გარაჟი
            </button>
          )}
        </div>
      )}
    </div>
  );
}
