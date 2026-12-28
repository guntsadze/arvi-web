import { useState } from "react";
import { useOpenItem } from "@/hooks/useOpenItem";
import { cn } from "@/lib/utils";
import type { CarEvent } from "@/types/event.types";
import { EventDetails } from "./EventDetails";
import { EventRow } from "./EventRow";
import { groupByWeek } from "./eventText";

/** Events in the order they happen. One at a time unfolds in its place. */
export function EventSchedule({ events }: { events: CarEvent[] }) {
  const { openId, open, close } = useOpenItem("event");
  // What the viewer did here, so the row tells the same as the opened event.
  const [changes, setChanges] = useState<Record<string, Partial<CarEvent>>>({});
  const [removedIds, setRemovedIds] = useState<string[]>([]);

  const shown = events
    .filter(({ id }) => !removedIds.includes(id))
    .map((event) => ({ ...event, ...changes[event.id] }))
    // The organiser may have moved one to another day.
    .toSorted((a, b) => a.startDate.localeCompare(b.startDate));

  const change = (id: string, change: Partial<CarEvent>) =>
    setChanges((all) => ({ ...all, [id]: { ...all[id], ...change } }));

  return (
    <div className="space-y-8">
      {groupByWeek(shown).map((group) => (
        <section key={group.title} className="space-y-3">
          <h2 className="text-sm text-text-secondary">{group.title}</h2>
          {group.events.map((event) => {
            const { id } = event;
            const isOpen = id === openId;
            return (
              <article
                key={id}
                className={cn(
                  "rise-in overflow-hidden rounded-md border bg-card",
                  isOpen ? "border-highlight/60" : "glass border-border",
                )}
              >
                <EventRow
                  event={event}
                  isOpen={isOpen}
                  onToggle={() => (isOpen ? close() : open(id))}
                  onAnswered={(answer) => change(id, answer)}
                />
                {isOpen && (
                  <div className="animate-in fade-in border-t border-border p-4 duration-300">
                    <EventDetails
                      event={event}
                      onChange={(changed) => change(id, changed)}
                      onRemoved={() => {
                        setRemovedIds((ids) => [...ids, id]);
                        close();
                      }}
                    />
                  </div>
                )}
              </article>
            );
          })}
        </section>
      ))}
    </div>
  );
}
