"use client";

import { Suspense } from "react";
import { Car } from "lucide-react";
import { CarList } from "@/components/cars/CarList";
import { GlobalLoader } from "@/components/loaders/GlobalLoader";
import CircleLoader from "@/components/loaders/CircleLoader";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { carsService, type CarWithOwner } from "@/services/cars/cars.service";

export default function CarsPage() {
  const {
    data: cars,
    loading,
    error,
  } = useInfiniteScroll<CarWithOwner>((page) =>
    carsService.search({ page, limit: 10 }),
  );

  if (loading && cars.length === 0) return <GlobalLoader />;

  return (
    <div className="min-h-screen bg-background px-4 py-6">
      <h1 className="sr-only">ავტომობილები</h1>
      <div className="mx-auto max-w-4xl">
        {error && <p className="py-10 text-center text-error">{error}</p>}

        {!error && cars.length === 0 && (
          <div className="flex flex-col items-center gap-3 py-20 text-text-secondary">
            <Car size={48} />
            <p className="text-sm">მანქანები ჯერ არ არის</p>
          </div>
        )}

        {/* It reads the address, which a prebuilt page doesn't have yet. */}
        <Suspense>
          <CarList cars={cars} loading={loading} />
        </Suspense>

        {loading && <CircleLoader />}
      </div>
    </div>
  );
}
