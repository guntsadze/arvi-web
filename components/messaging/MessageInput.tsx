import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";

interface MessageInputProps {
  /** Resolves to false when the message did not go out. */
  onSend: (content: string) => Promise<boolean>;
  onTyping: () => void;
}

export const MessageInput = ({ onSend, onTyping }: MessageInputProps) => {
  const [value, setValue] = useState("");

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
      onSubmit={handleSubmit}
      className="p-4 border-t border-border bg-surface-1"
    >
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            onTyping();
          }}
          placeholder="დაწერეთ შეტყობინება..."
          className="min-w-0 flex-1 bg-surface-2 text-text-primary rounded-full px-4 py-2 outline-none focus:ring-2 focus:ring-accent"
        />
        <button
          type="submit"
          disabled={!value.trim()}
          aria-label="გაგზავნა"
          className="bg-primary text-primary-foreground p-2 rounded-full hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </form>
  );
};
