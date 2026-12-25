"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { EventDetails } from "@/components/events/EventDetails";
import { PageHeader } from "@/components/ui/PageHeader";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { eventsService } from "@/services/events.service";
import type { CarEvent } from "@/types/event.types";

/** An event opened from the search, a notification or a link. */
export default function EventPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [event, setEvent] = useState<CarEvent | null>(null);
  const [error, setError] = useState<string | null>(null);
  const goToSchedule = () => router.push("/events");

  useEffect(() => {
    let isCurrent = true;
    eventsService
      .getOne(id)
      .then((loaded) => isCurrent && setEvent(loaded))
      .catch(
        (err) =>
          isCurrent &&
          setError(getApiErrorMessage(err, "ივენთი ვერ ჩაიტვირთა")),
      );
    return () => {
      isCurrent = false;
    };
  }, [id]);

  return (
    <div className="min-h-screen bg-background text-text-primary">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <PageHeader title={event?.title ?? "ივენთი"} onBack={goToSchedule} />
        {error && <p className="py-20 text-center text-error">{error}</p>}
        {!event && !error && (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin" aria-label="იტვირთება" />
          </div>
        )}
        {event && (
          <EventDetails
            event={event}
            onChange={(changes) => setEvent({ ...event, ...changes })}
            onRemoved={goToSchedule}
          />
        )}
      </div>
    </div>
  );
}
