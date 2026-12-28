import { useState } from "react";
import { MessageCircle, Search, X } from "lucide-react";
import { RowsSkeleton } from "@/components/loaders/ListSkeletons";
import { useMessaging } from "@/context/MessagingContext";
import { usePresence } from "@/context/PresenceContext";
import { useOpenChat } from "@/hooks/messaging/useOpenChat";
import type { Conversation } from "@/types/messaging.types";
import { PanelButton } from "../PanelButton";
import { PanelCard } from "../PanelCard";
import { matchesSearch, partnerOf } from "./chatText";
import { ChatRow } from "./ChatRow";
import { OnlineChats } from "./OnlineChats";

interface MessagesPanelProps {
  /** A chat was opened. */
  onLeave?: () => void;
}

/** The viewer's chats: people online on top, all chats below. */
export function MessagesPanel({ onLeave }: MessagesPanelProps) {
  // Null while the search is closed.
  const [query, setQuery] = useState<string | null>(null);
  const isSearching = query !== null;
  const { conversations, loading } = useMessaging();
  const { isUserOnline } = usePresence();
  const { openConversation } = useOpenChat();

  const open = (chat: Conversation) => {
    openConversation(chat);
    onLeave?.();
  };

  const chats = conversations.filter((chat) =>
    matchesSearch(chat, query ?? ""),
  );
  const online = conversations.filter((chat) => {
    const partner = partnerOf(chat);
    return partner && isUserOnline(partner.id);
  });

  return (
    <>
      {online.length > 0 && <OnlineChats chats={online} onOpen={open} />}

      <PanelCard
        icon={MessageCircle}
        title="მესიჯები"
        className="min-h-0"
        action={
          <PanelButton
            icon={isSearching ? X : Search}
            label={isSearching ? "ძებნის დახურვა" : "ჩატების ძებნა"}
            onClick={() => setQuery(isSearching ? null : "")}
          />
        }
      >
        {isSearching && (
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key !== "Escape") return;
              // Keeps the dropdown around it open.
              event.preventDefault();
              setQuery(null);
            }}
            placeholder="ძებნა..."
            aria-label="ჩატების ძებნა"
            className="mx-3 mb-2 h-9 rounded-md bg-surface-2 px-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none"
          />
        )}

        {chats.length > 0 ? (
          <ul className="thin-scrollbar min-h-0 overflow-y-auto">
            {chats.map((chat) => (
              <ChatRow key={chat.id} chat={chat} onOpen={() => open(chat)} />
            ))}
          </ul>
        ) : loading ? (
          <RowsSkeleton count={5} isSquare className="px-3" />
        ) : (
          <p className="px-3 py-2 text-sm text-text-secondary">
            {query ? "ვერ მოიძებნა" : "მესიჯი ჯერ არ არის"}
          </p>
        )}
      </PanelCard>
    </>
  );
}
