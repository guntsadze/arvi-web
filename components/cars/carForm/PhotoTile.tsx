import Image from "next/image";
import { AlertCircle, Loader2, X } from "lucide-react";
import type { MediaUploadItem } from "@/hooks/useMediaUpload";
import { cn } from "@/lib/utils";

interface PhotoTileProps {
  item: MediaUploadItem;
  isCover?: boolean;
  onRemove: () => void;
}

/** One photo or video of the car, with its upload state. */
export function PhotoTile({ item, isCover, onRemove }: PhotoTileProps) {
  const isLocalVideo =
    item.kind === "video" && item.previewUrl.startsWith("blob:");

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border border-border bg-surface-2",
        isCover ? "col-span-full aspect-[4/3]" : "aspect-square",
      )}
    >
      {isLocalVideo ? (
        <video src={item.previewUrl} muted className="h-full w-full object-cover" />
      ) : (
        <Image
          src={item.previewUrl}
          alt=""
          fill
          sizes={isCover ? "(max-width: 1024px) 100vw, 320px" : "160px"}
          className="object-cover"
        />
      )}

      {item.status === "uploading" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-background/80 text-xs font-semibold text-text-primary">
          <Loader2 size={20} className="animate-spin" />
          {item.progress}%
        </div>
      )}
      {item.status === "error" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-background/90 p-2 text-center text-xs text-error">
          <AlertCircle size={18} />
          ვერ აიტვირთა
        </div>
      )}
      {isCover && item.status === "done" && (
        <span className="absolute bottom-2 left-2 rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground">
          ყდა
        </span>
      )}

      <button
        type="button"
        onClick={onRemove}
        aria-label="ფოტოს წაშლა"
        className="absolute top-1.5 right-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-background/90 text-text-primary transition-colors hover:text-error"
      >
        <X size={15} />
      </button>
    </div>
  );
}
