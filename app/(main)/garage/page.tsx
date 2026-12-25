"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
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
    <div className="mx-auto min-h-screen max-w-3xl px-4 py-10 text-text-primary">
      <h1 className="sr-only">ჩემი გარაჟი</h1>
      {error && <p className="py-20 text-center text-error">{error}</p>}
      {!me && !error && (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin" aria-label="იტვირთება" />
        </div>
      )}
      {me && (
        <UserGarages userId={me.id} initialGarages={me.garages ?? []} isOwner />
      )}
    </div>
  );
}
