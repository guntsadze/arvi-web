import { Suspense } from "react";
import { PeopleSkeleton } from "@/components/loaders/PeopleSkeleton";
import { PeopleGarages } from "@/components/user/garages/PeopleGarages";

export default function PeoplePage() {
  return (
    <>
      <h1 className="sr-only">ავტომოყვარულები</h1>
      {/* Reads the address, which a prebuilt page doesn't have yet. */}
      <Suspense fallback={<PeopleSkeleton />}>
        <PeopleGarages />
      </Suspense>
    </>
  );
}
