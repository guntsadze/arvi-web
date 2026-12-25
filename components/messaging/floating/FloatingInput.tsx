import { useEffect, useRef, useState, type FormEvent } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import type { Theme } from "emoji-picker-react";
import { Send, Smile } from "lucide-react";
import { cn } from "@/lib/utils";

const EmojiPicker = dynamic(() => import("emoji-picker-react"), { ssr: false });

interface FloatingInputProps {
  /** Resolves to false when the message did not go out. */
  onSend: (content: string) => Promise<boolean>;
  onTyping: () => void;
}

export const FloatingInput = ({ onSend, onTyping }: FloatingInputProps) => {
  const [value, setValue] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const closeOutside = (event: MouseEvent) => {
      if (!formRef.current?.contains(event.target as Node)) setShowEmoji(false);
    };
    document.addEventListener("mousedown", closeOutside);
    return () => document.removeEventListener("mousedown", closeOutside);
  }, []);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!value.trim()) return;

    setValue("");
    const wasSent = await onSend(value);
    // Unless the next message is being written already.
    if (!wasSent) setValue((current) => current || value);
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="p-3 bg-background border-t border-border"
    >
      <AnimatePresence>
        {showEmoji && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute bottom-[70px] right-4 z-[100] shadow-2xl border border-border scrollbar-hide"
          >
            <EmojiPicker
              theme={"dark" as Theme}
              onEmojiClick={({ emoji }) => setValue((prev) => prev + emoji)}
              autoFocusSearch={false}
              width={280}
              height={350}
              skinTonesDisabled
              searchDisabled
              previewConfig={{ showPreview: false }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-2 border border-border bg-surface-2 p-1 transition-all focus-within:border-accent/50">
        <button
          type="button"
          onClick={() => setShowEmoji(!showEmoji)}
          aria-label="ემოჯი"
          className={cn(
            "pl-2 transition-colors",
            showEmoji ? "text-accent" : "text-text-muted hover:text-accent",
          )}
        >
          <Smile size={16} />
        </button>
        <input
          type="text"
          value={value}
          autoFocus
          onChange={(event) => {
            setValue(event.target.value);
            onTyping();
          }}
          placeholder="..."
          className="min-w-0 flex-1 bg-transparent py-2 text-[11px] font-mono text-accent focus:outline-none placeholder:text-text-secondary"
        />
        <button
          type="submit"
          disabled={!value.trim()}
          aria-label="გაგზავნა"
          className="p-2 bg-surface-1 text-accent hover:bg-primary-hover hover:text-primary-foreground disabled:opacity-10 transition-all"
        >
          <Send size={12} />
        </button>
      </div>
    </form>
  );
};
