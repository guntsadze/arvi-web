import { useRef, type DragEvent } from "react";
import { ImagePlus } from "lucide-react";
import type { useMediaUpload } from "@/hooks/useMediaUpload";
import { PhotoTile } from "./PhotoTile";

interface CarPhotosProps {
  photos: ReturnType<typeof useMediaUpload>;
}

const isPhotoOrVideo = (file: File) => /^(image|video)\//.test(file.type);

/** The car's gallery in one row. The first photo is the cover; files can also be dropped here. */
export function CarPhotos({ photos }: CarPhotosProps) {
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
      className="thin-scrollbar flex gap-2 overflow-x-auto"
    >
      {photos.items.map((item, index) => (
        <PhotoTile
          key={item.localId}
          item={item}
          isCover={index === 0}
          className={index === 0 ? "h-20 w-32" : "h-20 w-24"}
          onRemove={() => photos.removeItem(item.localId)}
        />
      ))}

      <button
        type="button"
        onClick={() => fileInput.current?.click()}
        className="flex h-20 min-w-28 flex-1 flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-dashed border-border text-sm font-medium text-text-secondary transition-colors hover:border-primary hover:text-text-primary"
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
