import Image from "next/image";
import { AlertCircle, Loader2, X } from "lucide-react";
import type { MediaUploadItem } from "@/hooks/useMediaUpload";
import { cn } from "@/lib/utils";

interface PhotoTileProps {
  item: MediaUploadItem;
  isCover?: boolean;
  onRemove: () => void;
  /** Sets the size. */
  className: string;
}

/** One photo or video of the car, with its upload state. */
export function PhotoTile({
  item,
  isCover,
  onRemove,
  className,
}: PhotoTileProps) {
  const isLocalVideo =
    item.kind === "video" && item.previewUrl.startsWith("blob:");

  return (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden rounded-lg bg-surface-2",
        className,
      )}
    >
      {isLocalVideo ? (
        <video
          src={item.previewUrl}
          muted
          className="h-full w-full object-cover"
        />
      ) : (
        <Image
          src={item.previewUrl}
          alt=""
          fill
          sizes="160px"
          className="object-cover"
        />
      )}

      {item.status === "uploading" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-background/80 text-sm font-semibold text-text-primary">
          <Loader2 size={20} className="animate-spin" />
          {item.progress}%
        </div>
      )}
      {item.status === "error" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-background/90 p-2 text-center text-sm text-error">
          <AlertCircle size={18} />
          ვერ აიტვირთა
        </div>
      )}
      {isCover && item.status === "done" && (
        <span className="absolute bottom-2 left-2 rounded-md bg-primary px-2 py-0.5 text-2xs font-semibold text-primary-foreground">
          ყდა
        </span>
      )}

      <button
        type="button"
        onClick={onRemove}
        aria-label="ფოტოს წაშლა"
        className="absolute top-1.5 right-1.5 flex h-7 w-7 items-center justify-center rounded-md bg-background/90 text-text-primary transition-colors hover:text-error"
      >
        <X size={15} />
      </button>
    </div>
  );
}
