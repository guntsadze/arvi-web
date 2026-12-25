import { fullNameOf } from "@/lib/personName";
import { cn } from "@/lib/utils";
import type { Conversation } from "@/types/messaging.types";
import {
  lastMessageText,
  lastMessageTime,
  partnerOf,
} from "./chatText";

interface ChatRowProps {
  chat: Conversation;
  onOpen: () => void;
}

/** A chat in the right column: who, the last message, when, how many unread. */
export function ChatRow({ chat, onOpen }: ChatRowProps) {
  const isUnread = !!chat.unreadCount;

  return (
    <li>
      <button
        type="button"
        onClick={onOpen}
        className="w-full px-4 py-3 text-left transition-colors hover:bg-surface-1-hover"
      >
        <span className="flex items-center gap-2">
          <span
            className={cn(
              "min-w-0 flex-1 truncate text-sm text-text-primary",
              isUnread && "font-semibold",
            )}
          >
            {fullNameOf(partnerOf(chat))}
          </span>
          {isUnread && (
            <span
              aria-label={`${chat.unreadCount} წაუკითხავი`}
              className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-semibold text-primary-foreground"
            >
              {chat.unreadCount}
            </span>
          )}
        </span>
        <span className="mt-0.5 flex items-center gap-2 text-xs">
          <span
            className={cn(
              "min-w-0 flex-1 truncate",
              isUnread ? "text-text-primary" : "text-text-secondary",
            )}
          >
            {lastMessageText(chat)}
          </span>
          <span className="shrink-0 text-text-muted">
            {lastMessageTime(chat)}
          </span>
        </span>
      </button>
    </li>
  );
}
