import type { RecordKind } from "@/components/cars/records/recordKinds";
import { RecordsSection } from "@/components/cars/records/RecordsSection";
import type { CarWithOwner } from "@/services/cars/cars.service";
import { useAppSelector } from "@/store/hooks";
import {
  selectCurrentUser,
  selectIsInitialized,
} from "@/store/slices/userSlice";

interface BackRecordsProps {
  car: CarWithOwner | null;
  kind: RecordKind;
}

/** The car's modifications or its service history. */
export function BackRecords({ car, kind }: BackRecordsProps) {
  const viewer = useAppSelector(selectCurrentUser);
  // Until then the API would answer the owner as a guest: without prices.
  const isInitialized = useAppSelector(selectIsInitialized);
  if (!car || !isInitialized) return null;

  return (
    <RecordsSection
      // Loads anew when one was added elsewhere since the card was last open.
      key={`${kind.title} ${car._count?.modifications} ${car._count?.maintenanceRecords}`}
      carId={car.id}
      carMileage={car.mileage}
      kind={kind}
      canEdit={viewer?.id === car.user.id}
      hasTitle={false}
    />
  );
}
