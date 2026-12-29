import type { ReactNode } from "react";
import { GarageSkeleton } from "@/components/loaders/GarageSkeleton";
import { LoadFailed } from "@/components/marketplace/search/LoadFailed";
import { GarageFloor } from "@/components/profile/garage/GarageFloor";
import { GarageView } from "@/components/profile/garage/GarageView";
import { useCarsOf } from "@/hooks/useCarsOf";

/** All cars of one person, large, on the floor of their garage. */
export function PersonGarage({ personId }: { personId: string }) {
  const { cars, error, reload } = useCarsOf(personId);

  if (error) {
    return (
      <EmptyFloor>
        <LoadFailed message={error} onRetry={reload} />
      </EmptyFloor>
    );
  }
  if (!cars) return <GarageSkeleton />;
  if (cars.length === 0) return <EmptyFloor>გარაჟი ცარიელია</EmptyFloor>;

  return <GarageView key={personId} cars={cars} onChanged={reload} />;
}

/** As high as a garage with cars, so the people under it stay in place. */
const EmptyFloor = ({ children }: { children: ReactNode }) => (
  <div className="relative isolate flex flex-1 flex-col">
    <GarageFloor />
    <div className="flex aspect-[2/1] items-center justify-center text-text-secondary md:aspect-[3/1]">
      {children}
    </div>
    <div className="mt-3 h-14" />
  </div>
);
