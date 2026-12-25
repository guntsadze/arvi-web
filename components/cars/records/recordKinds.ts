import { MAINTENANCE_TYPES, MODIFICATIONS_TYPES } from "@/constants/carOptions";
import { maintenanceService } from "@/services/maintenance.service";
import { modificationsService } from "@/services/modifications.service";

/** A modification or a service visit, as the list shows it. */
export interface CarRecord {
  id: string;
  title: string;
  cost?: number | null;
}

export interface NewCarRecord {
  type: string;
  title: string;
  cost?: number;
  serviceDate?: string;
}

export interface RecordKind {
  title: string;
  types: readonly { value: string; label: string }[];
  hasDate: boolean;
  load: (carId: string) => Promise<CarRecord[]>;
  add: (carId: string, record: NewCarRecord) => Promise<CarRecord>;
  remove: (id: string) => Promise<void>;
}

export const MODIFICATIONS: RecordKind = {
  title: "მოდიფიკაციები",
  types: MODIFICATIONS_TYPES,
  hasDate: false,
  load: async (carId) => {
    const items = await modificationsService.getForCar(carId);
    return items.map((item) => ({ ...item, title: item.name }));
  },
  add: async (carId, { type, title, cost }) => {
    const item = await modificationsService.create(carId, { type, name: title, cost });
    return { ...item, title: item.name };
  },
  remove: modificationsService.remove,
};

export const MAINTENANCE: RecordKind = {
  title: "სერვისი",
  types: MAINTENANCE_TYPES,
  hasDate: true,
  load: maintenanceService.getForCar,
  add: maintenanceService.create,
  remove: maintenanceService.remove,
};
