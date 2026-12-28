import { useState, type FormEvent } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import type { Theme } from "emoji-picker-react";
import { Image as ImageIcon, SendHorizontal, Smile, Video } from "lucide-react";
import { useMediaUpload } from "@/hooks/useMediaUpload";
import { CommentFiles } from "./CommentFiles";
import { FileButton, iconButton } from "./FileButton";

const EmojiPicker = dynamic(() => import("emoji-picker-react"), { ssr: false });

export interface CommentFormValues {
  content: string;
  mediaIds: string[];
}

interface CommentFormProps {
  onSubmit: (data: CommentFormValues) => Promise<void> | void;
  autoFocus?: boolean;
}

/** One line that grows with the text, with photos, videos and emoji. */
export function CommentForm({ onSubmit, autoFocus = false }: CommentFormProps) {
  const [content, setContent] = useState("");
  const [isEmojiOpen, setIsEmojiOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const { resolvedTheme } = useTheme();
  // Files upload as soon as they are picked; the comment only sends their ids.
  const { items, addFiles, removeItem, mediaIds, isUploading, reset } =
    useMediaUpload("comments");
  const isEmpty = !content.trim() && mediaIds.length === 0;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isEmpty || isUploading || isSending) return;
    setIsSending(true);
    await onSubmit({ content: content.trim(), mediaIds });
    setContent("");
    setIsEmojiOpen(false);
    reset([]);
    setIsSending(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-md border border-border bg-surface-2 transition-colors focus-within:border-text-muted"
    >
      <div className="flex items-end gap-1 p-1">
        <textarea
          rows={1}
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="დაწერე კომენტარი..."
          aria-label="კომენტარი"
          autoFocus={autoFocus}
          className="field-sizing-content max-h-52 min-h-9 min-w-0 flex-1 resize-none bg-transparent px-2 py-2 text-base text-text-primary placeholder:text-text-secondary focus:outline-none"
        />
        <FileButton
          label="ფოტო"
          accept="image/*"
          icon={ImageIcon}
          onPick={addFiles}
        />
        <FileButton
          label="ვიდეო"
          accept="video/*"
          icon={Video}
          onPick={addFiles}
        />
        <button
          type="button"
          onClick={() => setIsEmojiOpen(!isEmojiOpen)}
          aria-label="ემოჯი"
          aria-expanded={isEmojiOpen}
          className={iconButton}
        >
          <Smile size={18} />
        </button>
        {(!isEmpty || isUploading) && (
          <button
            type="submit"
            disabled={isSending || isUploading}
            aria-label="გაგზავნა"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground transition-colors hover:bg-primary-hover disabled:opacity-50"
          >
            <SendHorizontal size={18} />
          </button>
        )}
      </div>

      <CommentFiles items={items} onRemove={removeItem} />

      {/* Inside the form: the post's card would cut off a floating one. */}
      {isEmojiOpen && (
        <EmojiPicker
          theme={(resolvedTheme === "light" ? "light" : "dark") as Theme}
          onEmojiClick={({ emoji }) => setContent((text) => text + emoji)}
          autoFocusSearch={false}
          width="100%"
          height={280}
          skinTonesDisabled
          searchDisabled
          previewConfig={{ showPreview: false }}
        />
      )}
    </form>
  );
}
