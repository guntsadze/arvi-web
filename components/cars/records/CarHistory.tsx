"use client";

import { useAppSelector } from "@/store/hooks";
import {
  selectCurrentUser,
  selectIsInitialized,
} from "@/store/slices/userSlice";
import { MAINTENANCE, MODIFICATIONS } from "./recordKinds";
import { RecordsSection } from "./RecordsSection";

interface CarHistoryProps {
  carId: string;
  carMileage?: number | null;
  ownerId: string;
}

/** Service history and modifications on the car's own page. */
export function CarHistory({ carId, carMileage, ownerId }: CarHistoryProps) {
  const viewer = useAppSelector(selectCurrentUser);
  // Until then the session may be out of date, and the API would answer the
  // owner as a guest: without prices and receipts.
  const isInitialized = useAppSelector(selectIsInitialized);
  if (!isInitialized) return null;

  return (
    // The place it is shown in, not the window, decides the columns.
    <div
      key={viewer?.id ?? "guest"}
      // Takes no space when a buyer finds no records at all.
      className="mt-10 grid empty:hidden items-start gap-8 @2xl:grid-cols-2"
    >
      {[MAINTENANCE, MODIFICATIONS].map((kind) => (
        <RecordsSection
          key={kind.title}
          carId={carId}
          carMileage={carMileage}
          kind={kind}
          canEdit={viewer?.id === ownerId}
        />
      ))}
    </div>
  );
}
