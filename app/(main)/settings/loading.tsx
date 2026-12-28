import { SettingsSkeleton } from "@/components/loaders/ProfileSkeletons";
import { Skeleton } from "@/components/ui/Skeleton";

export default function SettingsLoading() {
  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-[260px_1fr] lg:items-start">
      <SettingsSkeleton />
      <Skeleton className="h-22 lg:order-first" />
    </div>
  );
}
