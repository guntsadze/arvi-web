import Image from "next/image";
import { User as UserIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const SIZES = {
  sm: { box: "h-6 w-6", icon: 14, dot: "h-2.5 w-2.5" },
  base: { box: "h-9 w-9", icon: 18, dot: "h-3 w-3" },
  row: { box: "h-10 w-10", icon: 18, dot: "h-3 w-3" },
  md: { box: "h-11 w-11", icon: 20, dot: "h-3 w-3" },
  /** As large as its parent. */
  fluid: { box: "h-full w-full", icon: 20, dot: "h-1/4 w-1/4" },
  xl: { box: "h-28 w-28", icon: 48, dot: "right-1.5 bottom-1.5 h-5 w-5" },
};

interface UserPhotoProps {
  /** The API sends either the address itself or the media row. */
  avatar?: string | { url: string } | null;
  isOnline?: boolean;
  size?: keyof typeof SIZES;
  isSquare?: boolean;
}

/** A person's photo, round unless asked otherwise, with an amber dot while they are online. */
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
          <Image
            src={url}
            alt=""
            fill
            sizes={size === "xl" ? "112px" : size === "fluid" ? "56px" : "44px"}
            className="object-cover"
          />
        ) : (
          <UserIcon size={SIZES[size].icon} />
        )}
      </div>
      {isOnline && (
        <span
          className={cn(
            "absolute rounded-full border-2 border-surface-1 bg-success",
            // A square corner reaches further out than a round one.
            isSquare ? "-right-0.5 -bottom-0.5" : "right-0 bottom-0",
            SIZES[size].dot,
          )}
        />
      )}
    </div>
  );
}
