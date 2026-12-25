import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { CarEvent, EventAnswer } from "@/types/event.types";
import { isFull } from "./eventText";
import { useAnswerEvent } from "./useAnswerEvent";

const LABELS = { GOING: "მივდივარ", INTERESTED: "მაინტერესებს" };

interface AnswerButtonProps {
  event: CarEvent;
  status: keyof typeof LABELS;
  onAnswered: (answer: EventAnswer) => void;
  className?: string;
}

/** One possible answer to an event. The given one is green and has a tick. */
export function AnswerButton(props: AnswerButtonProps) {
  const { event, status, onAnswered, className } = props;
  const { answer, isSaving } = useAnswerEvent(event, onAnswered);
  const isGiven = event.myStatus === status;
  const noPlaces = status === "GOING" && !isGiven && isFull(event);

  return (
    <Button
      variant={isGiven ? "primary" : "secondary"}
      aria-pressed={isGiven}
      disabled={noPlaces}
      isLoading={isSaving}
      onClick={() => answer(status)}
      className={className}
    >
      {isGiven && !isSaving && <Check size={16} />}
      {noPlaces ? "სავსეა" : LABELS[status]}
    </Button>
  );
}
