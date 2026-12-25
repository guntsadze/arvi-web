"use client";

import Link from "next/link";
import { CarPhoto, coverOf } from "@/components/profile/garage/CarPhoto";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  FUEL_TYPES,
  labelOf,
  TRANSMISSION_TYPES,
} from "@/constants/carOptions";
import { useOpenChat } from "@/hooks/messaging/useOpenChat";
import { requireLogin } from "@/lib/requireLogin";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/userSlice";
import type { ListingDetails } from "@/types/listing.types";
import { formatPrice } from "./listing/formatPrice";
import { SoldBadge } from "./listing/SoldBadge";
import { ListingCardHeader } from "./ListingCardHeader";

export interface ListingActivity {
  type: string;
  createdAt: string;
  user: ListingDetails["user"];
  listing?: ListingDetails | null;
}

/** A listing in the feed. The row opens it on the market. */
export function ListingCard({ activity }: { activity: ListingActivity }) {
  const viewer = useAppSelector(selectCurrentUser);
  const { openChatWith, opening, error } = useOpenChat();
  const { listing, user } = activity;
  if (!listing) return null;

  const { car, location, status } = listing;
  const hasPhoto = !!car && !!coverOf(car);
  const facts = [
    car?.year,
    car?.mileage != null && `${car.mileage.toLocaleString()} კმ`,
    labelOf(TRANSMISSION_TYPES, car?.transmission),
    labelOf(FUEL_TYPES, car?.fuelType),
    location,
  ];

  return (
    <Card hoverable className="relative space-y-3 p-4">
      <ListingCardHeader activity={activity} />

      <div className="flex gap-4">
        {hasPhoto && (
          <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-md sm:h-32 sm:w-48">
            <CarPhoto car={car} sizes="192px" iconSize={32} />
          </div>
        )}

        <div className="flex min-w-0 flex-1 flex-col justify-between gap-1">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h3 className="min-w-0 text-base font-bold break-words text-text-primary">
              {/* The link's ::after covers the card, so a click anywhere opens it. */}
              <Link
                href={`/marketplace?listing=${listing.id}`}
                className="after:absolute after:inset-0"
              >
                {car ? `${car.make} ${car.model}` : listing.title}
              </Link>
            </h3>
            <p className="text-lg font-bold text-text-primary">
              {formatPrice(listing)}
            </p>
          </div>

          <div className="flex flex-1 flex-wrap justify-between gap-x-4 gap-y-2">
            <p className="text-sm text-text-secondary">
              {facts.filter(Boolean).join(" · ")}
            </p>
            {status === "SOLD" && (
              <div className="ml-auto self-end">
                <SoldBadge />
              </div>
            )}
            {status !== "SOLD" && viewer?.id !== user.id && (
              <Button
                type="button"
                size="sm"
                isLoading={opening}
                onClick={() =>
                  viewer ? openChatWith(user.id) : requireLogin()
                }
                className="relative z-10 ml-auto self-end"
              >
                მიწერა
              </Button>
            )}
          </div>
          {error && <p className="text-xs text-error">{error}</p>}
        </div>
      </div>
    </Card>
  );
}
