"use client";

import { useEffect, useEffectEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ChatWindow } from "@/components/messaging/ChatWindow";
import { ConversationList } from "@/components/messaging/ConversationList";
import { EmptyState } from "@/components/messaging/EmptyState";
import { useMessaging } from "@/context/MessagingContext";
import { cn } from "@/lib/utils";
import { messagingService } from "@/services/messaging.service";

/**
 * The open chat is in the address, so the phone's back button closes it. Next
 * follows pushState; router.push ignores leaving `?id` when the page was first
 * opened with one.
 */
const showChat = (id?: string) =>
  window.history.pushState(null, "", id ? `/messages?id=${id}` : "/messages");

export default function MessagesClient() {
  const activeId = useSearchParams().get("id") ?? undefined;
  const { conversations, loading, addConversation } = useMessaging();
  const active = conversations.find(({ id }) => id === activeId);

  // A chat started a moment ago is not in the list yet.
  const missingId = loading || active ? undefined : activeId;
  const addMissing = useEffectEvent(async (id: string) => {
    try {
      addConversation(await messagingService.getConversation(id));
    } catch (error) {
      console.error("ჩატი ვერ ჩაიტვირთა", error);
    }
  });
  useEffect(() => {
    if (missingId) void addMissing(missingId);
  }, [missingId]);

  return (
    // Below `lg` the fixed site header takes the top 4rem.
    <div className="flex h-[calc(100dvh-7rem)] lg:h-[calc(100dvh-3rem)] bg-background">
      {/* A phone has room for one of the two. */}
      <div
        className={cn(
          "w-full md:w-80 shrink-0 border-r border-border bg-surface-1",
          active && "hidden md:block",
        )}
      >
        <ConversationList
          conversations={conversations}
          activeId={activeId}
          onSelectConversation={showChat}
          loading={loading}
        />
      </div>

      <div className={cn("min-w-0 flex-1", !active && "hidden md:block")}>
        {active ? (
          <ChatWindow
            key={active.id}
            conversation={active}
            onBack={() => showChat()}
          />
        ) : (
          <EmptyState />
        )}
      </div>
    </div>
  );
}
