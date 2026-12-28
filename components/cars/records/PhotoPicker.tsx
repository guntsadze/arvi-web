import { useRef } from "react";
import { ImagePlus } from "lucide-react";
import { PhotoTile } from "@/components/cars/carForm/PhotoTile";
import type { useMediaUpload } from "@/hooks/useMediaUpload";

interface PhotoPickerProps {
  label: string;
  photos: ReturnType<typeof useMediaUpload>;
  /** Takes one photo, like a receipt. */
  single?: boolean;
}

/** Small photos of a record, with a tile that adds more. */
export function PhotoPicker({ label, photos, single }: PhotoPickerProps) {
  const fileInput = useRef<HTMLInputElement>(null);
  const isFull = single && photos.items.length > 0;

  return (
    <div>
      <p className="mb-1.5 text-sm font-medium text-text-secondary">{label}</p>
      <div className="grid grid-cols-4 gap-2">
        {photos.items.map((item) => (
          <PhotoTile
            className="aspect-square"
            key={item.localId}
            item={item}
            onRemove={() => photos.removeItem(item.localId)}
          />
        ))}
        {!isFull && (
          <button
            type="button"
            onClick={() => fileInput.current?.click()}
            aria-label={`${label}: დამატება`}
            className="flex aspect-square items-center justify-center rounded-lg border-2 border-dashed border-border text-text-secondary transition-colors hover:border-primary hover:text-text-primary"
          >
            <ImagePlus size={20} />
          </button>
        )}
      </div>
      <input
        ref={fileInput}
        type="file"
        accept="image/*"
        multiple={!single}
        className="hidden"
        onChange={(event) => {
          photos.addFiles(Array.from(event.target.files ?? []));
          // Lets the same file be picked again after it was removed.
          event.target.value = "";
        }}
      />
    </div>
  );
}
