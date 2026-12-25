import { useState } from "react";
import Image from "next/image";
import { ReceiptText } from "lucide-react";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import type { CarRecord } from "@/types/carRecord.types";

/** The record's photos, then its receipt. A click opens one in full size. */
export function RecordPhotos({ record }: { record: CarRecord }) {
  const [openUrl, setOpenUrl] = useState<string | null>(null);
  const { media, receipt } = record;
  if (!media.length && !receipt) return null;

  return (
    <div className="mt-3 flex flex-wrap items-center gap-2">
      {media.map((photo) => (
        <button
          key={photo.id}
          type="button"
          onClick={() => setOpenUrl(photo.url)}
          className="relative h-16 w-16 overflow-hidden rounded-md border border-border"
        >
          <Image
            src={photo.thumbnailUrl ?? photo.url}
            alt={record.title}
            fill
            sizes="64px"
            className="object-cover"
          />
        </button>
      ))}
      {receipt && (
        <button
          type="button"
          onClick={() => setOpenUrl(receipt.url)}
          className="flex h-16 flex-col items-center justify-center gap-1 rounded-md border border-border px-3 text-xs text-text-secondary transition-colors hover:text-text-primary"
        >
          <ReceiptText size={18} />
          ქვითარი
        </button>
      )}
      <ImageLightbox
        src={openUrl}
        alt={record.title}
        isOpen={openUrl !== null}
        onClose={() => setOpenUrl(null)}
      />
    </div>
  );
}
