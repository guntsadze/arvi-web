"use client";

import type { MouseEvent } from "react";
import { formatNumber } from "@/lib/formatNumber";
import { HoverLink } from "@/components/ui/HoverLink";
import { formatDistanceToNowStrict } from "date-fns";
import { ka } from "date-fns/locale";
import { Card } from "@/components/ui/Card";
import { LikeHeart } from "@/components/ui/LikeHeart";
import { UserPhoto } from "@/components/user/UserPhoto";
import {
  FUEL_TYPES,
  labelOf,
  TRANSMISSION_TYPES,
} from "@/constants/carOptions";
import { usePresence } from "@/context/PresenceContext";
import { useLikeAction } from "@/hooks/useLikeAction";
import { useOpenItem } from "@/hooks/useOpenItem";
import { fullNameOf } from "@/lib/personName";
import { labelWithCount } from "@/lib/labelWithCount";
import { requireLogin } from "@/lib/requireLogin";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/userSlice";
import type { PostUser } from "@/types/post.types";
import { CarPhotoStrip, type FeedCar } from "./CarPhotoStrip";

export interface CarActivity {
  type: string;
  createdAt: string;
  user: PostUser;
  car: FeedCar;
}

interface CarAddedCardProps {
  activity: CarActivity;
  isInSight?: boolean;
}

/** A new or changed car in the feed. The card opens it in the side panel. */
export function CarAddedCard({ activity, isInSight }: CarAddedCardProps) {
  const { car, user, type, createdAt } = activity;
  const viewer = useAppSelector(selectCurrentUser);
  const { isUserOnline } = usePresence();
  const { open } = useOpenItem("car");
  const { isLiked, likesCount, handleLike } = useLikeAction({
    id: car.id,
    type: "cars",
    initialIsLiked: !!car.likes?.length,
    initialCount: car.likesCount,
  });
  const facts = [
    car.year,
    car.mileage != null && `${formatNumber(car.mileage)} კმ`,
    labelOf(TRANSMISSION_TYPES, car.transmission),
    labelOf(FUEL_TYPES, car.fuelType),
    formatDistanceToNowStrict(new Date(createdAt), { locale: ka }),
  ];

  // Still a link: it can be copied or opened in a new tab.
  const handleOpen = (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    open(car.id);
  };

  return (
    <Card hoverable className="relative space-y-3 p-4">
      <div className="flex items-center gap-3">
        <UserPhoto
          avatar={user.avatar}
          size="base"
          isSquare
          isOnline={isUserOnline(user.id)}
        />
        <div className="min-w-0 flex-1">
          <p className="text-base break-words text-text-secondary">
            <HoverLink
              href={`/profile/${user.username}`}
              className="relative z-10 font-semibold text-text-primary hover:underline"
            >
              {fullNameOf(user)}
            </HoverLink>{" "}
            {type === "CAR_UPDATED" ? "განაახლა" : "დაამატა"}{" "}
            {/* The link's ::after covers the card, so a click anywhere opens it. */}
            <HoverLink
              href={`/cars/${car.id}`}
              onClick={handleOpen}
              className="font-semibold text-text-primary after:absolute after:inset-0"
            >
              {car.make} {car.model}
            </HoverLink>
          </p>
          {/* The time may differ by a minute from what the server wrote. */}
          <p className="text-sm text-text-secondary" suppressHydrationWarning>
            {facts.filter(Boolean).join(" · ")}
          </p>
        </div>
        <button
          type="button"
          onClick={() => (viewer ? handleLike() : requireLogin())}
          aria-label={labelWithCount("მოწონება", likesCount)}
          aria-pressed={isLiked}
          className="relative z-10 flex h-9 shrink-0 items-center gap-1.5 px-1 text-sm text-text-secondary transition-colors hover:text-text-primary"
        >
          <LikeHeart isLiked={isLiked} size={18} />
          {likesCount > 0 && likesCount}
        </button>
      </div>
      <CarPhotoStrip car={car} isInSight={isInSight} />
    </Card>
  );
}
