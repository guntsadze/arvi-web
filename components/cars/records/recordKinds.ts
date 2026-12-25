import { MAINTENANCE_TYPES, MODIFICATIONS_TYPES } from "@/constants/carOptions";
import { numberOrNull, textOrNull } from "@/lib/formText";
import {
  maintenanceService,
  type MaintenanceRecord,
} from "@/services/maintenance.service";
import {
  modificationsService,
  type Modification,
} from "@/services/modifications.service";
import type {
  CarRecord,
  RecordFiles,
  RecordFormValues,
} from "@/types/carRecord.types";

export interface RecordKind {
  title: string;
  /** One of them, for the button that adds it. */
  single: string;
  types: readonly { value: string; label: string }[];
  load: (carId: string) => Promise<CarRecord[]>;
  /** Changes the record with this id, or adds a new one without it. */
  save: (
    carId: string,
    values: RecordFormValues,
    files: RecordFiles,
    id?: string,
  ) => Promise<CarRecord>;
  remove: (id: string) => Promise<void>;
}

const fromModification = (item: Modification): CarRecord => ({
  ...item,
  title: item.name,
  date: item.installDate,
  doneBy: item.installedBy,
});

const fromMaintenance = (item: MaintenanceRecord): CarRecord => ({
  ...item,
  date: item.serviceDate,
  doneBy: item.servicedBy,
  nextDate: item.nextServiceDue,
  nextMileage: item.nextServiceMileage,
  receipt: item.receiptMedia,
});

export const MODIFICATIONS: RecordKind = {
  title: "მოდიფიკაციები",
  single: "მოდიფიკაცია",
  types: MODIFICATIONS_TYPES,
  load: async (carId) =>
    (await modificationsService.getForCar(carId)).map(fromModification),
  save: async (carId, values, { mediaIds }, id) => {
    const input = {
      type: values.type,
      name: values.title,
      brand: textOrNull(values.brand),
      description: textOrNull(values.description),
      installDate: textOrNull(values.date),
      installedBy: textOrNull(values.doneBy),
      cost: numberOrNull(values.cost),
      hpGain: numberOrNull(values.hpGain),
      mediaIds,
    };
    return fromModification(
      id
        ? await modificationsService.update(id, input)
        : await modificationsService.create(carId, input),
    );
  },
  remove: modificationsService.remove,
};

export const MAINTENANCE: RecordKind = {
  title: "სერვისის ისტორია",
  single: "სერვისი",
  types: MAINTENANCE_TYPES,
  load: async (carId) =>
    (await maintenanceService.getForCar(carId)).map(fromMaintenance),
  save: async (carId, values, files, id) => {
    const input = {
      type: values.type,
      title: values.title,
      description: textOrNull(values.description),
      serviceDate: textOrNull(values.date),
      servicedBy: textOrNull(values.doneBy),
      location: textOrNull(values.location),
      mileage: numberOrNull(values.mileage),
      cost: numberOrNull(values.cost),
      nextServiceDue: textOrNull(values.nextDate),
      nextServiceMileage: numberOrNull(values.nextMileage),
      ...files,
    };
    return fromMaintenance(
      id
        ? await maintenanceService.update(id, input)
        : await maintenanceService.create(carId, input),
    );
  },
  remove: maintenanceService.remove,
};

export const typeLabel = (kind: RecordKind, type: string) =>
  kind.types.find((option) => option.value === type)?.label ?? type;
