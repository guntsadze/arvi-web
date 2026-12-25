import { UserPhoto } from "@/components/user/UserPhoto";
import { shortNameOf } from "@/lib/personName";
import type { Conversation } from "@/types/messaging.types";
import { partnerOf } from "./chatText";

interface OnlineChatsProps {
  chats: Conversation[];
  onOpen: (chat: Conversation) => void;
}

/** Photos of the chat partners who are on the site right now. */
export const OnlineChats = ({ chats, onOpen }: OnlineChatsProps) => (
  <ul
    aria-label="ონლაინ"
    className="custom-scrollbar flex shrink-0 gap-2 overflow-x-auto border-b border-border px-2 py-3"
  >
    {chats.map((chat) => {
      const partner = partnerOf(chat);
      return (
        <li key={chat.id} className="shrink-0">
          <button
            type="button"
            onClick={() => onOpen(chat)}
            className="flex w-16 flex-col items-center gap-1 rounded-md py-1 text-xs text-text-primary transition-colors hover:bg-surface-1-hover"
          >
            <UserPhoto avatar={partner.avatar} isOnline />
            <span className="w-full truncate px-1 text-center">
              {shortNameOf(partner)}
            </span>
          </button>
        </li>
      );
    })}
  </ul>
);
