"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { useAppSelector } from "@/store/hooks";
import {
  selectCurrentUser,
  selectIsInitialized,
} from "@/store/slices/userSlice";
import { MAINTENANCE, MODIFICATIONS } from "./recordKinds";
import { RecordsPanel } from "./RecordsPanel";
import { useCarRecords } from "./useCarRecords";

interface CarRecordTabsProps {
  carId: string;
  carMileage?: number | null;
  ownerId: string;
}

/** Service history and modifications in one place, one of them at a time. */
export function CarRecordTabs({ ownerId, ...car }: CarRecordTabsProps) {
  const viewer = useAppSelector(selectCurrentUser);
  // Until then the API would answer the owner as a guest: without prices.
  const isInitialized = useAppSelector(selectIsInitialized);
  if (!isInitialized) return null;

  return (
    <Tabs
      key={viewer?.id ?? "guest"}
      {...car}
      canEdit={viewer?.id === ownerId}
    />
  );
}

interface TabsProps extends Omit<CarRecordTabsProps, "ownerId"> {
  canEdit: boolean;
}

function Tabs({ carId, carMileage, canEdit }: TabsProps) {
  const [chosen, setChosen] = useState(MAINTENANCE);
  const service = useCarRecords(carId, MAINTENANCE);
  const modifications = useCarRecords(carId, MODIFICATIONS);

  // A buyer has nothing to do in an empty one.
  const tabs = [
    { kind: MAINTENANCE, history: service },
    { kind: MODIFICATIONS, history: modifications },
  ].filter(({ history }) => canEdit || history.records?.length);
  if (!tabs.length) return null;
  const open = tabs.find(({ kind }) => kind === chosen) ?? tabs[0];

  return (
    <div className="min-w-0 self-start rounded-md bg-surface-2/60 p-4">
      <RecordsPanel
        key={open.kind.title}
        history={open.history}
        carMileage={carMileage}
        kind={open.kind}
        canEdit={canEdit}
        isCompact
        heading={
          <div className="-ml-2 flex min-w-0 flex-wrap gap-1">
            {tabs.map(({ kind, history }) => (
              <button
                key={kind.title}
                type="button"
                aria-pressed={kind === open.kind}
                onClick={() => setChosen(kind)}
                className={cn(
                  "h-9 cursor-pointer rounded-md px-2.5 text-sm font-medium transition-colors",
                  kind === open.kind
                    ? "bg-surface-2 text-text-primary"
                    : "text-text-secondary hover:text-text-primary",
                )}
              >
                {kind.title}
                {history.records?.length ? ` · ${history.records.length}` : ""}
              </button>
            ))}
          </div>
        }
      />
    </div>
  );
}
