import { X } from "lucide-react";
import type { MediaUploadItem } from "@/hooks/useMediaUpload";

interface CommentFilesProps {
  items: MediaUploadItem[];
  onRemove: (localId: string) => void;
}

/** The files picked for a comment that is not sent yet. */
export function CommentFiles({ items, onRemove }: CommentFilesProps) {
  if (items.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-2 px-3 pt-1 pb-3">
      {items.map(({ localId, kind, previewUrl, status, progress }) => (
        <li
          key={localId}
          className="relative h-16 w-16 overflow-hidden rounded-md border border-border bg-background"
        >
          {kind === "video" ? (
            <video src={previewUrl} className="h-full w-full object-cover" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element -- a local file
            <img
              src={previewUrl}
              alt=""
              className="h-full w-full object-cover"
            />
          )}
          {status !== "done" && (
            <span className="absolute inset-x-0 bottom-0 bg-background/90 text-center text-[11px] text-text-primary">
              {status === "error" ? "ვერ აიტვირთა" : `${progress}%`}
            </span>
          )}
          <button
            type="button"
            onClick={() => onRemove(localId)}
            aria-label="წაშლა"
            className="absolute top-0.5 right-0.5 rounded bg-background/90 p-0.5 text-text-primary"
          >
            <X size={14} />
          </button>
        </li>
      ))}
    </ul>
  );
}
