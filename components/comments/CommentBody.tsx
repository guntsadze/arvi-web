import { useState } from "react";
import Image from "next/image";
import { AnimatePresence } from "framer-motion";
import { Play } from "lucide-react";
import { PhotoViewer } from "@/components/ui/gallery/PhotoViewer";
import type { AttachedMedia } from "@/services/media.service";
import { fullNameOf } from "@/lib/personName";
import type { Comment } from "@/types/post.types";

/** What the comment says: its text and small photos that open in full size. */
export function CommentBody({ comment }: { comment: Comment }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const media = comment.media ?? [];

  return (
    <>
      {comment.content && (
        <p className="text-base break-words whitespace-pre-wrap text-text-primary">
          {comment.content}
        </p>
      )}

      {media.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {media.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`ფოტო ${index + 1}`}
              className="relative h-28 w-28 overflow-hidden rounded-md border border-border bg-surface-2"
            >
              <Thumbnail item={item} />
            </button>
          ))}
        </div>
      )}

      <AnimatePresence>
        {openIndex !== null && (
          <PhotoViewer
            photos={media}
            index={openIndex}
            onChange={setOpenIndex}
            onClose={() => setOpenIndex(null)}
            alt={fullNameOf(comment.user)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

function Thumbnail({ item }: { item: AttachedMedia }) {
  const isVideo = item.mediaType === "VIDEO";
  const src = item.thumbnailUrl ?? (isVideo ? null : item.url);

  return (
    <>
      {src && (
        <Image src={src} alt="" fill sizes="112px" className="object-cover" />
      )}
      {isVideo && (
        <Play size={28} className="absolute inset-0 m-auto text-text-primary" />
      )}
    </>
  );
}
