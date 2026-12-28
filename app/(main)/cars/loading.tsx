import { CarsSkeleton } from "@/components/loaders/MarketSkeleton";

export default function CarsLoading() {
  return (
    <div className="p-4">
      <CarsSkeleton />
    </div>
  );
}
