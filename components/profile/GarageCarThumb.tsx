"use client";

import type { SyntheticEvent } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { Car as CarIcon, Pencil } from "lucide-react";
import type { Car } from "@/types/car.types";

export const carItemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 220, damping: 22 },
  },
};

interface GarageCarThumbProps {
  car: Car;
  isOwner: boolean;
  onEdit?: (car: Car) => void;
  onSell?: (car: Car) => void;
}

/** The garage around this thumb closes on a click or Enter; its controls must not trigger that. */
const keepGarageOpen = (event: SyntheticEvent) => event.stopPropagation();

// The label is small, so an invisible margin makes it easier to tap.
const saleLabel =
  "relative rounded-sm px-1.5 text-[11px] font-bold after:absolute after:-inset-1.5";

/** One car inside an open garage: its name, its sale state and the owner's controls. */
export function GarageCarThumb({
  car,
  isOwner,
  onEdit,
  onSell,
}: GarageCarThumbProps) {
  const title = car.nickname || `${car.make} ${car.model}`;
  const listingId = car.listings?.[0]?.id;

  return (
    <motion.div
      variants={carItemVariants}
      onKeyDown={keepGarageOpen}
      className="group relative flex min-w-0 items-center gap-1.5 rounded border border-border/60 bg-black/30 px-1.5 py-1"
    >
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-border/50 bg-surface-2">
        <CarIcon size={12} className="text-text-secondary" />
      </div>
      <div className="min-w-0">
        <p className="truncate text-[11px] font-bold text-text-primary">
          {title}
        </p>
        <div className="flex flex-wrap items-center gap-x-1.5">
          <span className="font-mono text-[11px] text-text-secondary">
            {car.year}
          </span>
          {listingId ? (
            <Link
              href={`/listings/${listingId}`}
              onClick={keepGarageOpen}
              className={`${saleLabel} bg-highlight text-background`}
            >
              იყიდება
            </Link>
          ) : (
            isOwner &&
            onSell && (
              <button
                type="button"
                onClick={(event) => {
                  keepGarageOpen(event);
                  onSell(car);
                }}
                className={`${saleLabel} bg-primary text-primary-foreground transition-colors hover:bg-primary-hover`}
              >
                გაყიდვა
              </button>
            )
          )}
        </div>
      </div>

      {isOwner && onEdit && (
        <button
          type="button"
          onClick={(event) => {
            keepGarageOpen(event);
            onEdit(car);
          }}
          className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-border bg-surface-2 text-text-secondary opacity-0 shadow-md transition-opacity duration-200 hover:border-primary/60 hover:text-primary group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100"
          aria-label="რედაქტირება"
        >
          <Pencil size={10} />
        </button>
      )}
    </motion.div>
  );
}
