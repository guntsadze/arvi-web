import { apiClient } from "@/lib/api";
import type { AttachedMedia } from "@/services/media.service";

export interface MaintenanceRecord {
  id: string;
  carId: string;
  type: string;
  title: string;
  description?: string | null;
  mileage?: number | null;
  cost?: number | null;
  serviceDate?: string | null;
  servicedBy?: string | null;
  location?: string | null;
  nextServiceDue?: string | null;
  nextServiceMileage?: number | null;
  media: AttachedMedia[];
  /** Comes to the owner only, like the cost. */
  receiptMedia?: AttachedMedia | null;
  createdAt: string;
  updatedAt: string;
}

/** A missing field stays as it is, null empties it. */
export interface CreateMaintenanceInput {
  type: string;
  title: string;
  description?: string | null;
  mileage?: number | null;
  cost?: number | null;
  serviceDate?: string | null;
  servicedBy?: string | null;
  location?: string | null;
  nextServiceDue?: string | null;
  nextServiceMileage?: number | null;
  mediaIds?: string[];
  receiptMediaId?: string | null;
}

export const maintenanceService = {
  getForCar(carId: string) {
    return apiClient.get<MaintenanceRecord[]>(`/maintenance/car/${carId}`);
  },
  create(carId: string, data: CreateMaintenanceInput) {
    return apiClient.post<MaintenanceRecord>(`/maintenance/car/${carId}`, data);
  },
  update(id: string, data: Partial<CreateMaintenanceInput>) {
    return apiClient.put<MaintenanceRecord>(`/maintenance/${id}`, data);
  },
  remove(id: string) {
    return apiClient.delete<void>(`/maintenance/${id}`);
  },
};
