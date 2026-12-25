"use client";

import { UserRow } from "@/components/user/UserRow";
import { usersService } from "@/services/user/user.service";
import type { User } from "@/types/user";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { GlobalLoader } from "@/components/loaders/GlobalLoader";
import CircleLoader from "@/components/loaders/CircleLoader";

export default function Page() {
  const {
    data: users,
    loading,
    error,
  } = useInfiniteScroll<User>(
    (page) => usersService.findAll({ page, limit: 10 }),
    [],
  );

  if (loading && users.length === 0) {
    return <GlobalLoader />;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background py-12 px-4">
        <div className="max-w-7xl mx-auto text-center text-error font-mono py-20">
          ERROR: {error}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background px-4 py-6">
      <h1 className="sr-only">ავტომოყვარულები</h1>
      <div className="mx-auto max-w-4xl">
        <ul className="divide-y divide-border overflow-hidden rounded-md border border-border bg-surface-1">
          {users.map((user) => (
            <UserRow key={user.id} user={user} />
          ))}
        </ul>

        {loading && <CircleLoader />}
      </div>
    </div>
  );
}
