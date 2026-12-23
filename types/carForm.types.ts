import { MediaDto } from "@/services/media.service";

export interface CarFormProps {
  onClose: () => void;
  initialData?: any;
  onSuccess: () => void;
  /** Which garage a newly created car lands in — ignored when editing. */
  garageId?: string;
}

export interface MaintenanceRecord {
  type?: string;
  title?: string;
  location?: string;
  serviceDate?: string;
  cost?: string | number;
  nextServiceMileage?: string | number;
  nextServiceDue?: string;
  description?: string;
}

export interface ModificationRecord {
  type?: string;
  name?: string;
  brand?: string;
  installedBy?: string;
  hpGain?: string | number;
  weightChange?: string | number;
  cost?: string | number;
  installDate?: string;
  description?: string;
}

export type CarFormData = {
  make: string;
  model: string;
  year: string | number;
  nickname?: string;
  vin?: string;
  licensePlate?: string;
  engine?: string;
  horsepower?: string | number;
  torque?: string | number;
  fuelType: string;
  transmission: string;
  driveType?: string;
  color?: string;
  paintCode?: string;
  bodyType?: string;
  mileage?: string | number;
  description?: string;
  isProject: boolean;
  characterTag?: string;
  isPublic: boolean;
  // Uploaded via useMediaUpload (POST /media on select, not on submit) —
  // by the time the form is submitted this only ever holds finished Media
  // objects, never in-flight Files. See useCarForm.onSubmit.
  photos?: MediaDto[];
  maintenanceRecords?: MaintenanceRecord[];
  modifications?: ModificationRecord[];
};
