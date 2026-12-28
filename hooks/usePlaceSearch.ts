import { useEffect, useState } from "react";
import { placesService } from "@/services/places.service";
import type { FoundPlace } from "@/types/place.types";
import { useDebounce } from "./useDebounce";

const PAUSE_MS = 400;
const SHORTEST = 3;

interface Answer {
  text: string;
  found: FoundPlace[];
  hasFailed: boolean;
}

/** Addresses for what is typed, asked for once the typing pauses. */
export function usePlaceSearch(typed: string) {
  const [answer, setAnswer] = useState<Answer | null>(null);
  const text = typed.trim();
  const settled = useDebounce(text, PAUSE_MS);

  useEffect(() => {
    if (settled.length < SHORTEST) return;
    let isCurrent = true;
    const show = (found: FoundPlace[], hasFailed: boolean) =>
      isCurrent && setAnswer({ text: settled, found, hasFailed });
    placesService.search(settled).then(
      (found) => show(found, false),
      () => show([], true),
    );
    return () => {
      isCurrent = false;
    };
  }, [settled]);

  const isAsked = text.length >= SHORTEST;
  const isAnswered = isAsked && answer?.text === text;
  return {
    found: isAnswered ? answer.found : [],
    hasFailed: isAnswered && answer.hasFailed,
    hasFoundNothing:
      isAnswered && !answer.hasFailed && answer.found.length === 0,
    isLoading: isAsked && !isAnswered,
  };
}
