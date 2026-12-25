import { useRef, type DragEvent } from "react";
import { ImagePlus } from "lucide-react";
import type { useMediaUpload } from "@/hooks/useMediaUpload";
import { CarSilhouette } from "./CarSilhouette";
import { PhotoTile } from "./PhotoTile";

interface CarPhotosProps {
  photos: ReturnType<typeof useMediaUpload>;
  bodyType: string;
}

const isPhotoOrVideo = (file: File) => /^(image|video)\//.test(file.type);

/** The car's gallery. The first photo is the cover; files can also be dropped here. */
export function CarPhotos({ photos, bodyType }: CarPhotosProps) {
  const fileInput = useRef<HTMLInputElement>(null);

  const addFiles = (files: FileList | null) =>
    photos.addFiles(Array.from(files ?? []).filter(isPhotoOrVideo));

  const handleDrop = (event: DragEvent) => {
    event.preventDefault();
    addFiles(event.dataTransfer.files);
  };

  return (
    <div
      onDragOver={(event) => event.preventDefault()}
      onDrop={handleDrop}
      className="grid grid-cols-3 gap-2 lg:grid-cols-2"
    >
      {photos.items.length === 0 && (
        <div className="col-span-full flex aspect-[2/1] items-center justify-center rounded-lg bg-surface-2 lg:aspect-[4/3]">
          <CarSilhouette bodyType={bodyType} />
        </div>
      )}

      {photos.items.map((item, index) => (
        <PhotoTile
          key={item.localId}
          item={item}
          isCover={index === 0}
          onRemove={() => photos.removeItem(item.localId)}
        />
      ))}

      <button
        type="button"
        onClick={() => fileInput.current?.click()}
        className="col-span-full flex h-14 items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border text-sm font-medium text-text-secondary transition-colors hover:border-primary hover:text-text-primary"
      >
        <ImagePlus size={18} />
        ფოტოს დამატება
      </button>
      <input
        ref={fileInput}
        type="file"
        multiple
        accept="image/*,video/*"
        className="hidden"
        onChange={(event) => {
          addFiles(event.target.files);
          // Lets the same file be picked again after it was removed.
          event.target.value = "";
        }}
      />
    </div>
  );
}
