import { useChatScroll } from "@/hooks/messaging/useChatScroll";
import { cn } from "@/lib/utils";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/userSlice";
import type { ChatMessage } from "@/types/messaging.types";
import { formatTime } from "../MessageItem";

const GRID_BACKGROUND = {
  backgroundImage:
    "linear-gradient(hsl(var(--border) / 0.4) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--border) / 0.4) 1px, transparent 1px)",
  backgroundSize: "20px 20px",
};

interface FloatingMessagesProps {
  messages: ChatMessage[];
  partnerName: string;
  isTyping: boolean;
  /** Missing when there is nothing older. */
  onLoadOlder?: () => void;
}

export const FloatingMessages = ({
  messages,
  partnerName,
  isTyping,
  onLoadOlder,
}: FloatingMessagesProps) => {
  const myId = useAppSelector(selectCurrentUser)?.id;
  const listRef = useChatScroll(messages, isTyping);
  const lastMine = messages.findLast((m) => m.senderId === myId);

  return (
    <div
      ref={listRef}
      className="flex-1 overflow-y-auto scrollbar-hide p-4 space-y-4 bg-background custom-scrollbar"
      style={GRID_BACKGROUND}
    >
      {onLoadOlder && (
        <button
          type="button"
          onClick={onLoadOlder}
          className="block w-full text-center text-[11px] text-text-secondary hover:text-accent"
        >
          ძველი შეტყობინებები
        </button>
      )}

      {messages.map((message) => {
        const isMine = message.senderId === myId;
        return (
          <div
            key={message.clientSideId ?? message.id}
            className={cn(
              "flex flex-col",
              isMine ? "items-end" : "items-start",
            )}
          >
            <span className="text-[11px] font-mono text-text-primary mb-1 uppercase tracking-tighter">
              {isMine ? "შენ" : partnerName} -{" "}
              {message.isPending ? "..." : formatTime(message.createdAt)}
            </span>
            <div
              className={cn(
                "relative max-w-[85%] break-words px-3 py-2 text-[11px] font-mono border",
                isMine
                  ? "bg-accent/10 border-accent/30 text-accent"
                  : "bg-surface-1 border-border text-text-secondary",
                message.isPending && "opacity-50",
              )}
            >
              {message.content}
              {isMine && (
                <div className="absolute top-0 right-0 w-1 h-1 bg-highlight" />
              )}
            </div>
            {message === lastMine && message.isRead && (
              <span className="text-[11px] font-mono text-accent mt-1 uppercase tracking-widest">
                წაიკითხა
              </span>
            )}
          </div>
        );
      })}

      {isTyping && (
        <div className="text-[11px] font-mono text-accent animate-pulse">
          {partnerName} წერს...
        </div>
      )}
    </div>
  );
};
