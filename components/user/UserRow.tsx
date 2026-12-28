"use client";

import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { UserPhoto } from "@/components/user/UserPhoto";
import { usePresence } from "@/context/PresenceContext";
import { useToggleFollow } from "@/hooks/useToggleFollow";
import { requireLogin } from "@/lib/requireLogin";
import { cn } from "@/lib/utils";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/userSlice";
import type { User } from "@/types/user";

/** A person in the people list. The whole row opens the profile. */
export function UserRow({ user }: { user: User }) {
  const currentUser = useAppSelector(selectCurrentUser);
  const { isUserOnline } = usePresence();
  const { toggleFollow, isLoading, error, isFollowing, followersCount } =
    useToggleFollow(user.id, user.isFollowing, user.followersCount);

  if (currentUser?.id === user.id) return null;

  const handle = user.username || user.id;
  const fullName = [user.firstName, user.lastName].filter(Boolean).join(" ");

  return (
    <li className="relative flex items-center gap-3 px-4 py-3 transition-colors hover:bg-surface-1-hover">
      <UserPhoto avatar={user.avatar} isOnline={isUserOnline(user.id)} />

      <div className="min-w-0 flex-1 sm:flex sm:items-center sm:gap-4">
        <div className="min-w-0 sm:flex-1">
          <h2 className="flex items-center gap-1 text-base font-semibold text-text-primary">
            {/* The link's ::after covers the row, so a click anywhere opens it. */}
            <Link
              href={`/profile/${handle}`}
              className="truncate after:absolute after:inset-0"
            >
              {fullName || handle}
            </Link>
            {user.isVerified && (
              <ShieldCheck size={14} className="shrink-0 text-info" />
            )}
          </h2>
          <p className="truncate text-xs text-text-secondary">@{handle}</p>
        </div>

        <div className="min-w-0 text-sm text-text-secondary sm:flex-1">
          <p className="truncate">
            {followersCount} გამომწერი · {user.postsCount} პოსტი
          </p>
          {user.location && <p className="truncate">{user.location}</p>}
          {error && <p className="text-error">{error}</p>}
        </div>
      </div>

      <Button
        size="sm"
        variant={isFollowing ? "secondary" : "primary"}
        onClick={currentUser ? toggleFollow : requireLogin}
        disabled={isLoading}
        className={cn(
          "relative z-10 w-28 shrink-0",
          !isFollowing &&
            "bg-highlight text-background hover:bg-highlight/90",
        )}
      >
        {isFollowing ? "გამოწერილი" : "გამოწერა"}
      </Button>
    </li>
  );
}
