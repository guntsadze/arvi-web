import { OpenCarSkeleton } from "@/components/loaders/CarSkeletons";

export default function ListingLoading() {
  return (
    <div className="fixed inset-0 z-50 bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <OpenCarSkeleton />
      </div>
    </div>
  );
}
