import { useRef } from "react";
import { Users } from "lucide-react";
import { UserPhoto } from "@/components/user/UserPhoto";
import { useDragScroll } from "@/hooks/useDragScroll";
import { shortNameOf } from "@/lib/personName";
import type { Conversation } from "@/types/messaging.types";
import { PanelCard } from "../PanelCard";
import { partnerOf } from "./chatText";

interface OnlineChatsProps {
  chats: Conversation[];
  onOpen: (chat: Conversation) => void;
}

/** Photos of the chat partners who are on the site right now. */
export function OnlineChats({ chats, onOpen }: OnlineChatsProps) {
  const row = useRef<HTMLUListElement>(null);
  useDragScroll(row);

  return (
    <PanelCard icon={Users} title="ონლაინ" className="shrink-0">
      <ul
        ref={row}
        className="scrollbar-hide flex gap-1 overflow-x-auto px-1.5 pt-1 select-none"
      >
        {chats.map((chat) => {
          const partner = partnerOf(chat);
          return (
            <li key={chat.id} className="shrink-0">
              <button
                type="button"
                onClick={() => onOpen(chat)}
                className="group flex w-15 flex-col items-center gap-1.5 pt-0.5"
              >
                <span className="rounded-md ring-1 ring-transparent transition-shadow group-hover:ring-highlight group-focus-visible:ring-highlight">
                  <UserPhoto avatar={partner.avatar} isOnline isSquare />
                </span>
                <span className="w-full truncate text-center text-2xs text-text-secondary group-hover:text-text-primary">
                  {shortNameOf(partner)}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </PanelCard>
  );
}
