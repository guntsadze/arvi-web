import { apiClient } from "@/lib/api";
import type { GarageSummary } from "@/types/user";

export const garageService = {
  create(dto: { name: string }) {
    return apiClient.post<GarageSummary>("/garages", dto);
  },

  rename(id: string, dto: { name: string }) {
    return apiClient.patch<Pick<GarageSummary, "id" | "name">>(
      `/garages/${id}`,
      dto,
    );
  },
};
