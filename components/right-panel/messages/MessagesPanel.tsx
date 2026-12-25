import { useState } from "react";
import { Search } from "lucide-react";
import { useMessaging } from "@/context/MessagingContext";
import { usePresence } from "@/context/PresenceContext";
import { useOpenChat } from "@/hooks/messaging/useOpenChat";
import { matchesSearch, partnerOf } from "./chatText";
import { ChatRow } from "./ChatRow";
import { OnlineChats } from "./OnlineChats";

/** The right column's chats: people online on top, all chats below. */
export function MessagesPanel() {
  const [query, setQuery] = useState("");
  const { conversations } = useMessaging();
  const { isUserOnline } = usePresence();
  const { openConversation } = useOpenChat();

  const chats = conversations.filter((chat) => matchesSearch(chat, query));
  const online = chats.filter((chat) => isUserOnline(partnerOf(chat).id));

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="relative border-b border-border p-4">
        <Search
          size={14}
          className="absolute left-7 top-1/2 -translate-y-1/2 text-text-secondary"
        />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="ძებნა..."
          aria-label="ჩატების ძებნა"
          className="w-full rounded-md border border-border bg-surface-1 py-2 pl-9 pr-3 text-xs text-text-primary transition-colors focus:border-highlight focus:outline-none"
        />
      </div>

      {online.length > 0 && (
        <OnlineChats chats={online} onOpen={openConversation} />
      )}

      {chats.length > 0 ? (
        <ul className="custom-scrollbar flex-1 divide-y divide-border overflow-y-auto">
          {chats.map((chat) => (
            <ChatRow
              key={chat.id}
              chat={chat}
              onOpen={() => openConversation(chat)}
            />
          ))}
        </ul>
      ) : (
        <p className="py-10 text-center text-xs text-text-secondary">
          ინფორმაცია არ არის
        </p>
      )}
    </div>
  );
}
