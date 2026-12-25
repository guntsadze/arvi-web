import { useState } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { requireLogin } from "@/lib/requireLogin";
import { eventsService } from "@/services/events.service";
import { useAppSelector } from "@/store/hooks";
import { selectIsAuthenticated } from "@/store/slices/userSlice";
import type { CarEvent, EventAnswer } from "@/types/event.types";

/** Answers an event. The same answer given twice takes it back. */
export function useAnswerEvent(
  event: CarEvent,
  onAnswered: (answer: EventAnswer) => void,
) {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const [isSaving, setIsSaving] = useState(false);

  const answer = async (status: "GOING" | "INTERESTED") => {
    if (!isAuthenticated) return requireLogin();
    setIsSaving(true);
    try {
      const isTakenBack = event.myStatus === status;
      onAnswered(
        await eventsService.answer(
          event.id,
          isTakenBack ? "NOT_GOING" : status,
        ),
      );
    } catch (err) {
      toast.error(getApiErrorMessage(err, "პასუხი ვერ შეინახა"));
    }
    setIsSaving(false);
  };

  return { answer, isSaving };
}
