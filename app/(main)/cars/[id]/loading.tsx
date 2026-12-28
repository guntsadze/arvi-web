import { OpenCarSkeleton } from "@/components/loaders/CarSkeletons";

export default function CarLoading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <OpenCarSkeleton />
    </div>
  );
}
