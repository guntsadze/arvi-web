"use client";

import { Suspense } from "react";
import { FoundCars } from "@/components/cars/FoundCars";
import { CarsMap } from "@/components/cars/map/CarsMap";
import { CarsSkeleton } from "@/components/loaders/MarketSkeleton";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export default function CarsPage() {
  // On a phone the cars of a map would lie on top of each other.
  const hasRoomForMap = useMediaQuery("(min-width: 64rem)");

  return (
    <div className="p-4 text-text-primary">
      <h1 className="sr-only">ავტომობილები</h1>
      {/* Both read the address, which a prebuilt page doesn't have yet. */}
      <Suspense fallback={<CarsSkeleton />}>
        {hasRoomForMap === null ? (
          <CarsSkeleton />
        ) : hasRoomForMap ? (
          <CarsMap />
        ) : (
          <FoundCars />
        )}
      </Suspense>
    </div>
  );
}
