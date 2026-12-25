import { format } from "date-fns";
import { numberOrNull, textOrNull, toText } from "@/lib/formText";
import type {
  CarEvent,
  EventFormValues,
  EventInput,
} from "@/types/event.types";

/** As a datetime-local input wants it, in the visitor's own time zone. */
const toInput = (date: string) => format(new Date(date), "yyyy-MM-dd'T'HH:mm");
const fromInput = (text: string) => new Date(text).toISOString();

/** Everything the form saves must be loaded here, or an edit would erase it. */
export const toEventFormValues = (event?: CarEvent): EventFormValues => ({
  title: toText(event?.title),
  type: event?.type ?? "MEET",
  location: toText(event?.location),
  address: toText(event?.address),
  startDate: event ? toInput(event.startDate) : "",
  endDate: event?.endDate ? toInput(event.endDate) : "",
  maxAttendees: toText(event?.maxAttendees),
  description: toText(event?.description),
});

export const toEventInput = (
  values: EventFormValues,
  mediaIds: string[],
): EventInput => ({
  title: values.title.trim(),
  type: values.type,
  location: values.location,
  address: textOrNull(values.address),
  startDate: fromInput(values.startDate),
  endDate: values.endDate ? fromInput(values.endDate) : null,
  maxAttendees: numberOrNull(values.maxAttendees),
  description: values.description.trim(),
  mediaIds,
});
