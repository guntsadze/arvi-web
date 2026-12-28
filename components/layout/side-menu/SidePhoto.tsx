import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface SidePhotoProps {
  /** The API sends either the address itself or the media row. */
  url?: string | { url: string } | null;
  /** Shown while there is no photo. */
  icon: LucideIcon;
  isLarge?: boolean;
}

/** A square photo of the side menu. */
export function SidePhoto({ url, icon: Icon, isLarge }: SidePhotoProps) {
  const src = typeof url === "string" ? url : url?.url;

  return (
    <span
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden rounded-md bg-surface-2 text-text-secondary",
        isLarge ? "h-16 w-16" : "h-10 w-10",
      )}
    >
      {src ? (
        <Image
          src={src}
          alt=""
          fill
          sizes={isLarge ? "64px" : "40px"}
          className="object-cover"
        />
      ) : (
        <Icon size={isLarge ? 24 : 18} />
      )}
    </span>
  );
}
