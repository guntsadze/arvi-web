import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { GarageShowroom } from "@/components/profile/garage/GarageShowroom";
import { ParkVehicleModal } from "@/components/profile/ParkVehicleModal";
import { SellCarModal } from "@/components/marketplace/sell/SellCarModal";
import { CarForm } from "@/components/cars/carForm/CarForm";
import { EditCarForm } from "@/components/cars/carForm/EditCarForm";
import { useGaragedCars } from "@/hooks/useGaragedCars";
import type { GarageSummary } from "@/types/user";
import type { Car } from "@/types/car.types";

interface UserGaragesProps {
  userId: string;
  initialGarages: GarageSummary[];
  isOwner: boolean;
}

/** A person's garages and, for the owner, everything done with the cars. */
export function UserGarages(props: UserGaragesProps) {
  const { userId, initialGarages, isOwner } = props;
  const [garages, setGarages] = useState(initialGarages);
  const [addingCarToGarage, setAddingCarToGarage] = useState<string | null>(
    null,
  );
  const [parkingIntoGarage, setParkingIntoGarage] = useState<string | null>(
    null,
  );
  const [editingCar, setEditingCar] = useState<Car | null>(null);
  const [sellingCar, setSellingCar] = useState<Car | null>(null);

  const {
    carsByGarage,
    loadFailed,
    refresh: refreshCars,
  } = useGaragedCars(userId);

  const handleGarageSaved = (saved: GarageSummary) =>
    setGarages((all) =>
      all.some(({ id }) => id === saved.id)
        ? all.map((garage) => (garage.id === saved.id ? saved : garage))
        : [...all, saved],
    );

  const allCars = Object.values(carsByGarage ?? {}).flat();
  const parkingIntoGarageName = garages.find(
    (g) => g.id === parkingIntoGarage,
  )?.name;

  // The profile's own count goes stale when a car is added or moved here.
  const displayGarages = garages.map((g) => ({
    ...g,
    carCount: carsByGarage ? (carsByGarage[g.id]?.length ?? 0) : g.carCount,
  }));

  return (
    <>
      <GarageShowroom
        garages={displayGarages}
        carsByGarage={carsByGarage}
        loadFailed={loadFailed}
        onReload={refreshCars}
        isOwner={isOwner}
        onAddCar={setAddingCarToGarage}
        onParkVehicle={setParkingIntoGarage}
        onEditCar={setEditingCar}
        onSellCar={setSellingCar}
        onGarageSaved={handleGarageSaved}
      />

      <AnimatePresence>
        {addingCarToGarage && (
          <CarForm
            key="add"
            garageId={addingCarToGarage}
            onClose={() => setAddingCarToGarage(null)}
            onSaved={() => {
              refreshCars();
              setAddingCarToGarage(null);
            }}
          />
        )}

        {parkingIntoGarage && (
          <ParkVehicleModal
            key="park"
            isOpen
            onClose={() => setParkingIntoGarage(null)}
            targetGarageId={parkingIntoGarage}
            targetGarageName={parkingIntoGarageName ?? ""}
            cars={allCars}
            garages={garages}
            onParked={() => refreshCars()}
          />
        )}

        {editingCar && (
          <EditCarForm
            key={`edit-${editingCar.id}`}
            carId={String(editingCar.id)}
            onClose={() => setEditingCar(null)}
            onSaved={() => {
              refreshCars();
              setEditingCar(null);
            }}
          />
        )}

        {sellingCar && (
          <SellCarModal
            key="sell"
            car={sellingCar}
            onClose={() => setSellingCar(null)}
            // The price is on the car by the time the window closes.
            onPublished={async () => {
              await refreshCars();
              setSellingCar(null);
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}
