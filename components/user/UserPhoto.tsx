import Image from "next/image";
import { User as UserIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const SIZES = {
  sm: { box: "h-6 w-6", icon: 14 },
  base: { box: "h-9 w-9", icon: 18 },
  md: { box: "h-11 w-11", icon: 20 },
};

interface UserPhotoProps {
  /** The API sends either the address itself or the media row. */
  avatar?: string | { url: string } | null;
  isOnline?: boolean;
  size?: keyof typeof SIZES;
  isSquare?: boolean;
}

/** A person's photo, round unless asked otherwise, with a green dot while they are online. */
export function UserPhoto({
  avatar,
  isOnline = false,
  size = "md",
  isSquare = false,
}: UserPhotoProps) {
  const url = typeof avatar === "string" ? avatar : avatar?.url;

  return (
    <div className={cn("relative shrink-0", SIZES[size].box)}>
      <div
        className={cn(
          "relative flex h-full w-full items-center justify-center overflow-hidden bg-surface-2 text-text-primary",
          isSquare ? "rounded-md" : "rounded-full",
        )}
      >
        {url ? (
          <Image src={url} alt="" fill sizes="44px" className="object-cover" />
        ) : (
          <UserIcon size={SIZES[size].icon} />
        )}
      </div>
      {isOnline && (
        <span className="absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 border-surface-1 bg-success" />
      )}
    </div>
  );
}
