import Image from "next/image";
import { CalendarDays } from "lucide-react";
import type { CarEvent, EventAnswer } from "@/types/event.types";
import { AnswerButton } from "./AnswerButton";
import { dayOf, goingText, monthOf, timeOf, typeText } from "./eventText";

interface EventRowProps {
  event: CarEvent;
  isOpen: boolean;
  onToggle: () => void;
  onAnswered: (answer: EventAnswer) => void;
}

/** One event of the schedule. A click anywhere but on the answer unfolds it. */
export function EventRow(props: EventRowProps) {
  const { event, isOpen, onToggle, onAnswered } = props;
  const cover = event.media[0];

  return (
    <div className="relative flex flex-wrap items-center gap-3 p-3 transition-colors hover:bg-surface-1-hover sm:flex-nowrap sm:gap-4">
      <div className="w-11 shrink-0 text-center">
        <p className="text-2xl leading-tight font-bold">{dayOf(event)}</p>
        <p className="text-xs text-text-secondary">{monthOf(event)}</p>
      </div>
      <div className="relative flex h-16 w-20 shrink-0 items-center justify-center overflow-hidden rounded-md bg-surface-2 text-text-muted sm:w-28">
        {cover ? (
          <Image
            src={cover.thumbnailUrl ?? cover.url}
            alt=""
            fill
            sizes="112px"
            className="object-cover"
          />
        ) : (
          <CalendarDays size={22} />
        )}
      </div>
      <div className="min-w-0 flex-1 text-sm text-text-secondary">
        <h3 className="text-base font-semibold break-words text-text-primary">
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            // Stretched over the whole row.
            className="text-left after:absolute after:inset-0"
          >
            {event.title}
          </button>
        </h3>
        <p className="break-words">
          {[timeOf(event), event.location, typeText(event)].join(" · ")}
        </p>
        <p>{goingText(event)}</p>
      </div>
      {/* The opened event has both answers inside. */}
      {!isOpen && (
        <AnswerButton
          event={event}
          status="GOING"
          onAnswered={onAnswered}
          className="relative w-full sm:w-auto"
        />
      )}
    </div>
  );
}
