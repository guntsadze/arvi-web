import { MarketSkeleton } from "@/components/loaders/MarketSkeleton";

export default function MarketLoading() {
  return (
    // The space on top is where the switch above the map will be.
    <div className="px-4 py-10 lg:pt-18 lg:pb-4">
      <MarketSkeleton />
    </div>
  );
}
