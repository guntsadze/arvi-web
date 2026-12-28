import { GaragePageSkeleton } from "@/components/loaders/GarageSkeleton";
import { GarageRoom } from "@/components/profile/garage/GarageRoom";

export default function GarageLoading() {
  return (
    <GarageRoom>
      <GaragePageSkeleton />
    </GarageRoom>
  );
}
