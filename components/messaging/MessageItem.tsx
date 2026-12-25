import { cn } from "@/lib/utils";
import type { ChatMessage } from "@/types/messaging.types";

interface MessageItemProps {
  message: ChatMessage;
  isMine: boolean;
  isSeen: boolean;
}

export const MessageItem = ({ message, isMine, isSeen }: MessageItemProps) => (
  <div
    className={cn(
      "flex flex-col mb-4 px-4",
      isMine ? "items-end" : "items-start",
    )}
  >
    <div
      className={cn(
        "max-w-[70%] rounded-2xl px-4 py-2",
        isMine
          ? "bg-accent text-text-primary rounded-br-none"
          : "bg-surface-2 text-text-primary rounded-bl-none",
        message.isPending && "opacity-50",
      )}
    >
      <div className="break-words whitespace-pre-wrap">{message.content}</div>
      <div
        className={cn(
          "text-xs mt-1",
          isMine ? "text-text-primary" : "text-text-muted",
        )}
      >
        {formatTime(message.createdAt)}
      </div>
    </div>
    {isSeen && (
      <span className="mt-1 text-xs text-text-secondary">წაიკითხა</span>
    )}
  </div>
);

export const formatTime = (date: string) =>
  new Date(date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
