import type { AxiosRequestConfig } from "axios";
import { apiClient } from "@/lib/api";
import { BaseApiService } from "@/services/common/base-api.service";
import { PaginationParams } from "@/types/pagination.types";
import { MediaDto } from "@/services/media.service";
import type { MapCar } from "@/types/carMap.types";

export interface Car {
  id: string;

  make: string;
  model: string;
  year: number;

  vin?: string;
  licensePlate?: string;

  engine?: string;
  horsepower?: number;
  torque?: number;

  fuelType:
    | "PETROL"
    | "DIESEL"
    | "ELECTRIC"
    | "HYBRID"
    | "PLUGIN_HYBRID"
    | "LPG"
    | "CNG"
    | "HYDROGEN";

  transmission: "MANUAL" | "AUTOMATIC" | "SEMI_AUTOMATIC" | "CVT" | "DCT";
  driveType?: "FWD" | "RWD" | "AWD" | "FOURWD";

  color?: string;
  paintCode?: string;
  mileage?: number;
  bodyType?: string;

  photos?: MediaDto[];
  coverPhotoId?: string | null;
  coverPhoto?: MediaDto | null;

  description?: string;
  nickname?: string;

  isProject?: boolean;
  characterTag?: string | null;
  isPublic?: boolean;
  garageId?: string | null;
  /** The open listing, if the car is for sale. Only the garage endpoint sends it. */
  listings?: CarListing[];
  _count?: { modifications: number; maintenanceRecords: number };

  createdAt: string;
  updatedAt: string;
}

/** What the garage knows about a car's open listing. */
export interface CarListing {
  id: string;
  price: number;
  currency: string;
}

/** A car as the public pages get it, with its owner. */
export interface CarWithOwner extends Car {
  user: {
    id: string;
    username: string;
    firstName: string;
    lastName: string;
    avatar?: { url: string } | null;
  };
}

/** What a save sends. A missing field stays as it is, null empties it. */
export interface CarInput {
  make?: string;
  model?: string;
  year?: number;
  fuelType?: string;
  transmission?: string;
  bodyType?: string | null;
  driveType?: string | null;
  engine?: string | null;
  horsepower?: number | null;
  torque?: number | null;
  mileage?: number | null;
  color?: string | null;
  paintCode?: string | null;
  vin?: string | null;
  licensePlate?: string | null;
  nickname?: string | null;
  characterTag?: string | null;
  description?: string | null;
  isPublic?: boolean;
  isProject?: boolean;
  garageId?: string | null;
  mediaIds?: string[];
  coverMediaId?: string;
  removedMediaIds?: string[];
}

class CarsService extends BaseApiService<Car, CarInput> {
  protected endpoint = "/cars";

  getTrending(limit = 20) {
    return apiClient.get(`/trending?limit=${limit}`);
  }

  search(params: PaginationParams = {}) {
    return apiClient.get(`${this.endpoint}/search`, params);
  }

  getMap() {
    return apiClient.get<MapCar[]>(`${this.endpoint}/map`);
  }

  getUserGarage(userId: string, params: PaginationParams) {
    return apiClient.get(`${this.endpoint}/garage/${userId}`, params);
  }

  like(id: string) {
    return apiClient.post(`${this.endpoint}/${id}/like`);
  }

  getCarDetails(
    carId: string,
    options?: { headers?: AxiosRequestConfig["headers"] },
  ) {
    return apiClient.get<CarWithOwner>(`/cars/${carId}`, undefined, options);
  }

  delete(carId: string) {
    return apiClient.delete(`/cars/${carId}`);
  }
}

export const carsService = new CarsService();
