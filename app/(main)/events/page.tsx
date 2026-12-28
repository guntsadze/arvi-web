"use client";

import { Suspense, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { CalendarDays, Plus } from "lucide-react";
import { EventFilterBar } from "@/components/events/EventFilterBar";
import { EventForm } from "@/components/events/EventForm";
import { EventSchedule } from "@/components/events/EventSchedule";
import { EventRowsSkeleton } from "@/components/loaders/EventSkeletons";
import { Button } from "@/components/ui/Button";
import { SidePanel } from "@/components/ui/SidePanel";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { requireLogin } from "@/lib/requireLogin";
import { cn } from "@/lib/utils";
import { eventsService } from "@/services/events.service";
import { useAppSelector } from "@/store/hooks";
import { selectIsAuthenticated } from "@/store/slices/userSlice";
import type { CarEvent } from "@/types/event.types";

export default function EventsPage() {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const [filters, setFilters] = useState({ scope: "", type: "", location: "" });
  const [isAdding, setIsAdding] = useState(false);
  const {
    data: events,
    loading,
    error,
    refresh,
  } = useInfiniteScroll<CarEvent>(
    (page) => eventsService.list(page, filters),
    [filters],
  );

  return (
    <div className="min-h-screen bg-background text-text-primary">
      <div className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="sr-only">ივენთები</h1>
        <div className="mb-8 flex flex-wrap gap-2">
          <EventFilterBar filters={filters} onChange={setFilters} />
          <Button
            onClick={() =>
              isAuthenticated ? setIsAdding(true) : requireLogin()
            }
            className="w-full sm:w-auto"
          >
            <Plus size={16} />
            ივენთი
          </Button>
        </div>

        {/* It reads the address, which a prebuilt page doesn't have yet. */}
        <Suspense>
          <EventSchedule events={events} />
        </Suspense>

        {!loading && !error && events.length === 0 && (
          <div className="flex flex-col items-center gap-4 rounded-md border border-dashed border-border py-20 text-text-secondary">
            <CalendarDays size={40} />
            ივენთი ჯერ არ არის
          </div>
        )}
        {error && (
          <div className="flex flex-col items-center gap-4 py-12">
            <p className="text-sm text-error">{error}</p>
            <Button variant="secondary" onClick={refresh}>
              თავიდან ცდა
            </Button>
          </div>
        )}
        {loading && (
          <div className={cn(events.length > 0 && "mt-3")}>
            <EventRowsSkeleton count={events.length > 0 ? 1 : 5} />
          </div>
        )}
      </div>

      <AnimatePresence>
        {isAdding && (
          <SidePanel title="ახალი ივენთი" onClose={() => setIsAdding(false)}>
            <EventForm
              onSaved={() => {
                setIsAdding(false);
                refresh();
              }}
            />
          </SidePanel>
        )}
      </AnimatePresence>
    </div>
  );
}
