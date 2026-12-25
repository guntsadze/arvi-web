import Link from "next/link";
import { Pencil } from "lucide-react";
import type { Car } from "@/types/car.types";

interface CarStageActionsProps {
  car: Car;
  isOwner: boolean;
  onEdit: (car: Car) => void;
  onSell: (car: Car) => void;
}

const action =
  "flex h-9 items-center rounded-md px-3 text-sm font-bold transition-colors";

/** Top corner of the stage: the sale state for everyone, the controls for the owner. */
export function CarStageActions({
  car,
  isOwner,
  onEdit,
  onSell,
}: CarStageActionsProps) {
  const listingId = car.listings?.[0]?.id;

  return (
    <div className="absolute top-3 right-3 flex gap-2">
      {listingId && (
        <Link
          href={`/listings/${listingId}`}
          className={`${action} bg-highlight text-background hover:bg-highlight/90`}
        >
          იყიდება
        </Link>
      )}
      {isOwner && !listingId && (
        <button
          type="button"
          onClick={() => onSell(car)}
          className={`${action} bg-primary text-primary-foreground hover:bg-primary-hover`}
        >
          გაყიდვა
        </button>
      )}
      {isOwner && (
        <button
          type="button"
          onClick={() => onEdit(car)}
          aria-label="რედაქტირება"
          className={`${action} bg-background/90 text-text-primary hover:bg-surface-2`}
        >
          <Pencil size={16} />
        </button>
      )}
    </div>
  );
}
