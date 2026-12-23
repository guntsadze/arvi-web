"use client";

import { useState } from "react";
import { GarageShowroom } from "@/components/profile/garage/GarageShowroom";
import { ProfileTabs } from "@/components/profile/ProfileTabs";
import { ParkVehicleModal } from "@/components/profile/ParkVehicleModal";
import { SellCarModal } from "@/components/marketplace/sell/SellCarModal";
import { EditCarModal } from "@/components/cars/onboarding/EditCarModal";
import { GarageInductionWizard } from "@/components/cars/onboarding/GarageInductionWizard";
import { useGaragedCars } from "@/hooks/useGaragedCars";
import type { GarageSummary } from "@/types/user";
import type { Car } from "@/types/car.types";

interface Props {
  user: any;
  userId: string;
  online: boolean;
  isOwner: boolean;
}

/** A profile page: the garages first, then posts and followers in tabs. */
export default function ProfileContentWrapper({
  user,
  userId,
  isOwner,
}: Props) {
  const [garages, setGarages] = useState<GarageSummary[]>(user.garages ?? []);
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

  const handleGarageCreated = (garage: GarageSummary) => {
    setGarages((prev) => [...prev, garage]);
  };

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
    <div className="min-h-screen bg-background relative selection:bg-accent/30">
      {/* GLOBAL BACKGROUND GRID */}
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
      <div
        className="fixed inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, #44403c 1px, transparent 1px),
            linear-gradient(to bottom, #44403c 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl space-y-10 px-4 py-10 md:px-10">
        <GarageShowroom
          garages={displayGarages}
          carsByGarage={carsByGarage}
          loadFailed={loadFailed}
          onRetry={refreshCars}
          isOwner={isOwner}
          onAddCar={setAddingCarToGarage}
          onParkVehicle={setParkingIntoGarage}
          onEditCar={setEditingCar}
          onSellCar={setSellingCar}
          onGarageCreated={handleGarageCreated}
        />

        <ProfileTabs
          userId={userId}
          followersCount={user.followersCount}
          followingCount={user.followingCount}
        />
      </div>

      {addingCarToGarage && (
        <GarageInductionWizard
          variant="modal"
          garageId={addingCarToGarage}
          onClose={() => setAddingCarToGarage(null)}
          onSuccess={() => {
            refreshCars();
            setAddingCarToGarage(null);
          }}
        />
      )}

      {parkingIntoGarage && (
        <ParkVehicleModal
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
        <EditCarModal
          key={editingCar.id}
          carId={String(editingCar.id)}
          onClose={() => setEditingCar(null)}
          onSuccess={() => {
            refreshCars();
            setEditingCar(null);
          }}
        />
      )}

      {sellingCar && (
        <SellCarModal car={sellingCar} onClose={() => setSellingCar(null)} />
      )}
    </div>
  );
}
