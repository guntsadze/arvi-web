import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { X } from "lucide-react";
import {
  MAINTENANCE,
  MODIFICATIONS,
} from "@/components/cars/records/recordKinds";
import { cn } from "@/lib/utils";
import type { CarWithOwner } from "@/services/cars/cars.service";
import type { Car } from "@/types/car.types";
import { BackFacts } from "./BackFacts";
import { BackPhotos } from "./BackPhotos";
import { BackRecords } from "./BackRecords";

interface CarBackProps {
  /** As the garage has it: enough to start with. */
  car: Car;
  /** With all photos. Null until loaded. */
  details: CarWithOwner | null;
  error: string | null;
  isOpen: boolean;
  onPhoto: (index: number) => void;
  onClose: () => void;
}

type Section = "facts" | "photos" | "modifications" | "service";

/** The back of the card: everything about the car, one section at a time. */
export function CarBack(props: CarBackProps) {
  const { car, details, error, isOpen, onPhoto, onClose } = props;
  const [chosen, setChosen] = useState<Section>("facts");
  const back = useRef<HTMLDivElement>(null);

  // For Escape, and for a keyboard to go on from here.
  useEffect(() => {
    if (isOpen) back.current?.focus({ preventScroll: true });
  }, [isOpen]);

  const counts = (details ?? car)._count;
  const sections = [
    { id: "facts", label: "მონაცემები", count: null },
    { id: "photos", label: "ფოტოები", count: (details ?? car).photos?.length },
    {
      id: "modifications",
      label: "მოდიფიკაციები",
      count: counts?.modifications,
    },
    { id: "service", label: "სერვისი", count: counts?.maintenanceRecords },
  ].filter(({ count }) => count !== 0) as {
    id: Section;
    label: string;
    count?: number | null;
  }[];
  // The last record of a section may have been deleted.
  const section = sections.find(({ id }) => id === chosen) ?? sections[0];

  // Not for a key pressed in a panel that was opened from here.
  const handleKey = (event: KeyboardEvent) => {
    const isInside = event.currentTarget.contains(event.target as Node);
    if (event.key === "Escape" && isInside) onClose();
  };

  return (
    <div
      ref={back}
      tabIndex={-1}
      onKeyDown={handleKey}
      className="@container flex h-full cursor-default flex-col rounded-lg border border-border bg-surface-1 p-4 outline-none"
    >
      <div className="mb-3 flex items-start gap-2">
        <div className="-ml-2 flex min-w-0 flex-1 flex-wrap gap-1">
          {sections.map(({ id, label, count }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === section.id}
              onClick={() => setChosen(id)}
              className={cn(
                "h-8 rounded-md px-2.5 text-sm font-medium transition-colors",
                id === section.id
                  ? "bg-surface-2 text-text-primary"
                  : "text-text-secondary hover:text-text-primary",
              )}
            >
              {/* The garage itself has only one photo of each car. */}
              {label}
              {count && (details || id !== "photos") ? ` · ${count}` : ""}
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label="დახურვა"
          onClick={onClose}
          className="flex h-8 w-8 shrink-0 items-center justify-center text-text-secondary transition-colors hover:text-text-primary"
        >
          <X size={20} />
        </button>
      </div>

      <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto pr-1">
        {error && <p className="mb-3 text-sm text-error">{error}</p>}
        {section.id === "facts" && <BackFacts car={details ?? car} />}
        {section.id === "photos" && (
          <BackPhotos car={details} onPhoto={onPhoto} />
        )}
        {section.id === "modifications" && (
          <BackRecords car={details} kind={MODIFICATIONS} />
        )}
        {section.id === "service" && (
          <BackRecords car={details} kind={MAINTENANCE} />
        )}
      </div>
    </div>
  );
}
