import { UserPhoto } from "@/components/user/UserPhoto";
import { usePresence } from "@/context/PresenceContext";
import { fullNameOf } from "@/lib/personName";
import { cn } from "@/lib/utils";
import type { Conversation } from "@/types/messaging.types";
import { lastMessageText, lastMessageTime, partnerOf } from "./chatText";

interface ChatRowProps {
  chat: Conversation;
  onOpen: () => void;
}

/** A chat in the right column: who, the last message, when, how many unread. */
export function ChatRow({ chat, onOpen }: ChatRowProps) {
  const { isUserOnline } = usePresence();
  const partner = partnerOf(chat);
  const isUnread = !!chat.unreadCount;

  return (
    <li>
      <button
        type="button"
        onClick={onOpen}
        className="group flex w-full items-center gap-2.5 px-3 py-1.5 text-left"
      >
        <span className="shrink-0 rounded-md ring-1 ring-transparent transition-shadow group-hover:ring-highlight group-focus-visible:ring-highlight">
          <UserPhoto
            avatar={partner.avatar}
            isOnline={isUserOnline(partner.id)}
            size="row"
            isSquare
          />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline gap-2">
            <span
              className={cn(
                "min-w-0 flex-1 truncate text-sm text-text-primary",
                isUnread ? "font-semibold" : "font-medium",
              )}
            >
              {fullNameOf(partner)}
            </span>
            <span className="shrink-0 text-2xs text-text-secondary">
              {lastMessageTime(chat)}
            </span>
          </span>
          <span className="flex items-center gap-2 text-xs">
            <span
              className={cn(
                "min-w-0 flex-1 truncate",
                isUnread ? "text-text-primary" : "text-text-secondary",
              )}
            >
              {lastMessageText(chat)}
            </span>
            {isUnread && (
              <span
                aria-label={`${chat.unreadCount} წაუკითხავი`}
                className="flex h-4 min-w-4 shrink-0 items-center justify-center rounded-full bg-primary px-1 text-2xs font-semibold text-primary-foreground"
              >
                {chat.unreadCount}
              </span>
            )}
          </span>
        </span>
      </button>
    </li>
  );
}
