import { apiClient } from "@/lib/api";
import type {
  AttendanceStatus,
  CarEvent,
  EventAnswer,
  EventFilters,
  EventInput,
  EventPerson,
} from "@/types/event.types";

const URL = "/events";

export const eventsService = {
  list(page: number, filters: EventFilters, limit = 20) {
    const chosen = Object.entries(filters).filter(([, value]) => value);
    const query = new URLSearchParams([
      ["page", String(page)],
      ["limit", String(limit)],
      ...chosen,
    ]);
    return apiClient.get(`${URL}/search?${query}`);
  },
  getOne: (id: string) => apiClient.get<CarEvent>(`${URL}/${id}`),
  getGoing: (id: string) =>
    apiClient.get<EventPerson[]>(`${URL}/${id}/attendees`),
  add: (event: EventInput) => apiClient.post<CarEvent>(URL, event),
  change: (id: string, event: EventInput) =>
    apiClient.put<CarEvent>(`${URL}/${id}`, event),
  remove: (id: string) => apiClient.delete(`${URL}/${id}`),
  answer: (id: string, status: AttendanceStatus) =>
    apiClient.post<EventAnswer>(`${URL}/${id}/rsvp`, { status }),
};
