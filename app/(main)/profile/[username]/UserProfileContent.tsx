"use client";

import { useState } from "react";
import { GaragesAlley } from "@/components/profile/GaragesAlley";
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

/**
 * The Virtual Garage Hub layout — GaragesAlley is the hero (~80% of the
 * page), Posts/Followers/Following are demoted to a compact secondary tab
 * strip below it. The old 4-col bio/stats sidebar moved into
 * ProfileDetailsDrawer (reached via ProfileMiniHeader's info button, above
 * this component) rather than living here.
 */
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

  const { carsByGarage, refresh: refreshCars } = useGaragedCars(userId);

  const handleGarageCreated = (garage: GarageSummary) => {
    setGarages((prev) => [...prev, garage]);
  };

  // ParkVehicleModal needs to see every one of the user's cars regardless of
  // which garage they're currently in, so it can offer "move this one over"
  // — carsByGarage is already fetched for the alley, just flattened here
  // instead of triggering a second fetch.
  const allCars = Object.values(carsByGarage).flat();
  const parkingIntoGarageName = garages.find(
    (g) => g.id === parkingIntoGarage,
  )?.name;

  // carCount from the initial profile payload can go stale the moment a car
  // is added client-side (no full profile re-fetch happens) — once
  // carsByGarage has loaded for a garage, its actual length is the source
  // of truth instead.
  const displayGarages = garages.map((g) => ({
    ...g,
    carCount: carsByGarage[g.id]?.length ?? g.carCount,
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
        {/* ── GARAGES ALLEY — the hero ── */}
        <GaragesAlley
          garages={displayGarages}
          carsByGarage={carsByGarage}
          isOwner={isOwner}
          onAddCar={(garageId) => setAddingCarToGarage(garageId)}
          onParkVehicle={(garageId) => setParkingIntoGarage(garageId)}
          onEditCar={(car) => setEditingCar(car)}
          onSellCar={(car) => setSellingCar(car)}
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
