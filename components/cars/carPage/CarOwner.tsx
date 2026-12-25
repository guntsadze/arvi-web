import Image from "next/image";
import Link from "next/link";
import { User } from "lucide-react";
import { getProfileHref } from "@/lib/utils";
import type { CarWithOwner } from "@/services/cars/cars.service";

/** Who the car belongs to, with a link to their profile. */
export function CarOwner({ owner }: { owner: CarWithOwner["user"] }) {
  return (
    <Link
      href={getProfileHref(owner.username)}
      className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-surface-1-hover"
    >
      <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-surface-2">
        {owner.avatar ? (
          <Image
            src={owner.avatar.url}
            alt={owner.username}
            width={48}
            height={48}
            className="object-cover"
          />
        ) : (
          <User size={24} className="text-accent" />
        )}
      </div>
      <div>
        <p className="text-sm text-text-secondary">მფლობელი</p>
        <p className="font-medium">
          {owner.firstName} {owner.lastName} (@{owner.username})
        </p>
      </div>
    </Link>
  );
}
