import { apiClient } from "@/lib/api";
import type { GarageSummary } from "@/types/user";

export const garageService = {
  create(dto: { name: string }) {
    return apiClient.post<GarageSummary>("/garages", dto);
  },
};
