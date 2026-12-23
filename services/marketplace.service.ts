import { apiClient } from "@/lib/api";
import { BaseApiService } from "@/services/common/base-api.service";
import { Marketplace, MarketplaceInput } from "@/types/groups.types";
import type { ListingFilters, SellCarInput } from "@/types/listing.types";

class MarketplaceService extends BaseApiService<Marketplace> {
  protected endpoint = "/marketplace";

  createListing(data: SellCarInput) {
    return apiClient.post<{ id: string }>(this.endpoint, data);
  }

  getFeatured() {
    return apiClient.get(`${this.endpoint}/featured`);
  }

  searchListings(page: number, filters: Partial<ListingFilters>, limit = 10) {
    const chosen = Object.entries(filters).filter(([, value]) => value.trim());
    const query = new URLSearchParams([
      ["page", String(page)],
      ["limit", String(limit)],
      ...chosen,
    ]);
    return apiClient.get(`${this.endpoint}/search?${query}`);
  }

  getListingById(id: string) {
    return apiClient.get(`${this.endpoint}/${id}`);
  }

  updateListing(id: string, data: MarketplaceInput) {
    return apiClient.put(`${this.endpoint}/${id}`, data);
  }

  markAsSold(id: string) {
    return apiClient.post(`${this.endpoint}/${id}/mark-sold`);
  }

  deleteListing(id: string) {
    return apiClient.delete(`${this.endpoint}/${id}`);
  }
}

export const marketplaceService = new MarketplaceService();
