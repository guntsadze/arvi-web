import Image from "next/image";
import Link from "next/link";
import { CarSilhouette } from "@/components/cars/carForm/CarSilhouette";
import { DetailItem } from "@/components/marketplace/listing/DetailItem";
import { Button } from "@/components/ui/Button";
import {
  DRIVE_TYPES,
  FUEL_TYPES,
  labelOf,
  TRANSMISSION_TYPES,
} from "@/constants/carOptions";
import { useOpenChat } from "@/hooks/messaging/useOpenChat";
import { cn } from "@/lib/utils";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/userSlice";
import type { ListingSummary } from "@/types/listing.types";

/** The main facts of an unfolded listing. The rest of it is in the market. */
export function ListingDetails({ listing }: { listing: ListingSummary }) {
  const { car, title, userId } = listing;
  const { openChatWith, opening, error } = useOpenChat();
  const isOwner = useAppSelector(selectCurrentUser)?.id === userId;
  const photo = car?.coverPhoto ?? car?.photos?.[0];

  return (
    <div className="space-y-3 px-3 pb-3">
      <div className="relative flex aspect-[2/1] items-center justify-center overflow-hidden rounded-md bg-surface-2">
        {photo ? (
          <Image
            src={photo.url}
            alt={title}
            fill
            sizes="320px"
            className="object-cover"
          />
        ) : (
          <CarSilhouette bodyType={car?.bodyType ?? ""} />
        )}
      </div>

      <dl className="flex flex-wrap gap-x-4 gap-y-1">
        <DetailItem
          label="გარბენი"
          value={car?.mileage && `${car.mileage.toLocaleString()} კმ`}
        />
        <DetailItem
          label="საწვავი"
          value={labelOf(FUEL_TYPES, car?.fuelType)}
        />
        <DetailItem
          label="კოლოფი"
          value={labelOf(TRANSMISSION_TYPES, car?.transmission)}
        />
        <DetailItem
          label="წამყვანი"
          value={labelOf(DRIVE_TYPES, car?.driveType)}
        />
      </dl>

      <div className="flex gap-2">
        {!isOwner && (
          <Button
            className="flex-1"
            isLoading={opening}
            onClick={() => openChatWith(userId)}
          >
            მიწერე გამყიდველს
          </Button>
        )}
        <Link
          href={`/marketplace?listing=${listing.id}`}
          className={cn(
            "flex h-10 items-center justify-center border border-border px-4 text-sm font-medium transition-colors hover:bg-surface-1-hover",
            isOwner && "flex-1",
          )}
        >
          სრულად
        </Link>
      </div>
      {error && <p className="text-sm text-error">{error}</p>}
    </div>
  );
}
