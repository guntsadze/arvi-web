import { apiClient } from "@/lib/api";
import type { FoundPlace, MapPoint } from "@/types/place.types";

/** Addresses in Georgia. */
export const placesService = {
  search: (text: string) =>
    apiClient.get<FoundPlace[]>(
      `/places/search?${new URLSearchParams({ q: text })}`,
    ),

  /** The address closest to a point. */
  at: async ({ latitude, longitude }: MapPoint) => {
    const { place } = await apiClient.get<{ place: FoundPlace | null }>(
      `/places/at?latitude=${latitude}&longitude=${longitude}`,
    );
    return place;
  },
};
