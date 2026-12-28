import Link from "next/link";
import { Pencil } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Car } from "@/types/car.types";
import { AddRecordButtons } from "./AddRecordButtons";
import { carAction } from "./carAction";

export interface CarOwnerActions {
  onEditCar: (car: Car) => void;
  onSellCar: (car: Car) => void;
}

interface CarActionsProps {
  car: Car;
  /** Left out for a visitor. */
  owner?: CarOwnerActions;
}

/**
 * One strip at the bottom of the photo: the sale state for everyone, the
 * controls for the owner. Dark in both themes, because it lies on a photo.
 */
export function CarActions({ car, owner }: CarActionsProps) {
  const listingId = car.listings?.[0]?.id;
  if (!listingId && !owner) return null;

  return (
    <div className="dark absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-0.5 rounded-lg bg-background/80 p-1 text-text-primary">
      {listingId ? (
        <Link
          href={`/listings/${listingId}`}
          className={cn(
            carAction,
            "bg-highlight text-background hover:bg-highlight/90",
          )}
        >
          იყიდება
        </Link>
      ) : (
        <button
          type="button"
          onClick={() => owner?.onSellCar(car)}
          className={cn(
            carAction,
            "bg-primary text-primary-foreground hover:bg-primary-hover",
          )}
        >
          გაყიდვა
        </button>
      )}
      {owner && (
        <>
          <AddRecordButtons car={car} />
          <button
            type="button"
            aria-label="რედაქტირება"
            title="რედაქტირება"
            onClick={() => owner.onEditCar(car)}
            className={carAction}
          >
            <Pencil size={16} />
          </button>
        </>
      )}
    </div>
  );
}
