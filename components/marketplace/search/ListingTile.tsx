import Image from "next/image";
import Link from "next/link";
import { Calendar, Gauge, MapPin, Tag, type LucideIcon } from "lucide-react";
import type { ListingSummary } from "@/types/listing.types";

/** One listing in the marketplace grid. */
export function ListingTile({ listing }: { listing: ListingSummary }) {
  const { car } = listing;
  const photo = car?.coverPhoto ?? car?.photos?.[0];

  return (
    <Link
      href={`/listings/${listing.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border/50 bg-surface-1/40 transition-colors hover:border-border"
    >
      <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden bg-surface-2">
        {photo ? (
          <Image
            src={photo.url}
            alt={listing.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <Tag className="text-text-primary" size={40} />
        )}
      </div>

      <div className="flex flex-grow flex-col p-4">
        <h3 className="mb-2 truncate text-lg font-bold text-text-primary">
          {listing.title}
        </h3>
        <p className="mt-auto text-xl font-bold text-accent">
          {listing.price.toLocaleString()} {listing.currency}
        </p>
        <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm text-text-secondary">
          <Fact icon={MapPin} text={listing.location} />
          <Fact icon={Calendar} text={car?.year} />
          <Fact
            icon={Gauge}
            text={car?.mileage && `${car.mileage.toLocaleString()} კმ`}
          />
        </div>
      </div>
    </Link>
  );
}

interface FactProps {
  icon: LucideIcon;
  text?: string | number | null;
}

function Fact({ icon: Icon, text }: FactProps) {
  if (!text) return null;
  return (
    <span className="flex items-center gap-1">
      <Icon size={14} />
      {text}
    </span>
  );
}
