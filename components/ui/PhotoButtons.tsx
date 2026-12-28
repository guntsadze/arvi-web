import { useRef, useState } from "react";
import type { ComponentProps } from "react";
import { Camera, Loader2, Trash2 } from "lucide-react";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { cn } from "@/lib/utils";
import { mediaService } from "@/services/media.service";

interface PhotoButtonsProps {
  /** What the photo is, as in "ყდის შეცვლა". */
  name: string;
  hasPhoto: boolean;
  folder: "profiles" | "groups";
  /** Puts the uploaded photo in its place. */
  onUploaded: (mediaId: string) => Promise<void>;
  onRemove: () => Promise<void>;
  className?: string;
}

/** Changes or removes a photo they lie on. */
export function PhotoButtons({
  name,
  hasPhoto,
  folder,
  onUploaded,
  onRemove,
  className,
}: PhotoButtonsProps) {
  const [isBusy, setIsBusy] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  const run = async (change: () => Promise<void>) => {
    setIsBusy(true);
    try {
      await change();
    } catch (error) {
      alert(getApiErrorMessage(error, "ფოტოს შეცვლა ვერ მოხერხდა"));
    }
    setIsBusy(false);
  };

  const upload = (file: File) =>
    run(async () => onUploaded((await mediaService.upload(file, folder)).id));

  const remove = () => {
    if (confirm("წავშალოთ ფოტო?")) void run(onRemove);
  };

  return (
    <div className={cn("absolute flex gap-1", className)}>
      <input
        ref={fileInput}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={({ target }) => {
          if (target.files?.[0]) void upload(target.files[0]);
          // Lets the same file be chosen again.
          target.value = "";
        }}
      />
      <PhotoButton
        aria-label={`${name} შეცვლა`}
        disabled={isBusy}
        onClick={() => fileInput.current?.click()}
      >
        {isBusy ? (
          <Loader2 size={15} className="animate-spin" />
        ) : (
          <Camera size={15} />
        )}
      </PhotoButton>
      {hasPhoto && (
        <PhotoButton
          aria-label={`${name} წაშლა`}
          disabled={isBusy}
          onClick={remove}
        >
          <Trash2 size={15} />
        </PhotoButton>
      )}
    </div>
  );
}

/** Dark in both themes, because it lies on a photo. */
function PhotoButton(props: ComponentProps<"button">) {
  return (
    <button
      type="button"
      className="dark flex h-8 w-8 items-center justify-center rounded-md bg-background/70 text-text-primary transition-colors hover:bg-background disabled:opacity-50"
      {...props}
    />
  );
}
