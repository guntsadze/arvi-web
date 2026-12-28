"use client";

import { useEffect, useState } from "react";
import { GaragePageSkeleton } from "@/components/loaders/GarageSkeleton";
import { GarageRoom } from "@/components/profile/garage/GarageRoom";
import { UserGarages } from "@/components/profile/garage/UserGarages";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { usersService } from "@/services/user/user.service";
import type { User } from "@/types/user";

/** The viewer's own garages, whoever they are. */
export default function MyGaragePage() {
  const [me, setMe] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    usersService
      .getMyProfile()
      .then(setMe)
      .catch((err) =>
        setError(getApiErrorMessage(err, "გარაჟი ვერ ჩაიტვირთა")),
      );
  }, []);

  return (
    <GarageRoom>
      <h1 className="sr-only">ჩემი გარაჟი</h1>
      {error && <p className="py-20 text-center text-error">{error}</p>}
      {!me && !error && <GaragePageSkeleton />}
      {me && (
        <UserGarages userId={me.id} initialGarages={me.garages ?? []} isOwner />
      )}
    </GarageRoom>
  );
}
