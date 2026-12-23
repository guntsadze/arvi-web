"use client";

import {
  createContext,
  useContext,
  useEffect,
  useEffectEvent,
  useState,
  type ReactNode,
} from "react";
import type { Socket } from "socket.io-client";
import { withLastMessage } from "@/hooks/messaging/messageList";
import { useReconnect, useSocket, useSocketEvent } from "@/hooks/useSocket";
import { messagingService } from "@/services/messaging.service";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/userSlice";
import type {
  ChatMessage,
  Conversation,
  SeenEvent,
} from "@/types/messaging.types";

interface MessagingContextType {
  socket: Socket | null;
  conversations: Conversation[];
  loading: boolean;
  addConversation: (conversation: Conversation) => void;
}

const MessagingContext = createContext<MessagingContextType | undefined>(
  undefined,
);

/** One chat connection and one conversation list for the whole site. */
export function MessagingProvider({ children }: { children: ReactNode }) {
  const myId = useAppSelector(selectCurrentUser)?.id;
  const socket = useSocket("/messages");
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      setConversations(await messagingService.getConversations());
    } catch (error) {
      console.error("ჩატების ჩატვირთვა ვერ მოხერხდა", error);
    }
    setLoading(false);
  };

  const loadForUser = useEffectEvent(load);
  useEffect(() => {
    if (myId) void loadForUser();
  }, [myId]);
  useReconnect(socket, load);

  useSocketEvent<ChatMessage>(socket, "chat:message", (message) => {
    const isListed = conversations.some((c) => c.id === message.conversationId);
    if (isListed) {
      setConversations((prev) => withLastMessage(prev, message, myId));
    } else {
      void load();
    }
  });

  useSocketEvent<SeenEvent>(socket, "chat:seen", (seen) => {
    if (seen.readerId !== myId) return;
    setConversations((prev) =>
      prev.map((c) =>
        c.id === seen.conversationId ? { ...c, unreadCount: 0 } : c,
      ),
    );
  });

  const addConversation = (conversation: Conversation) =>
    setConversations((prev) => [
      conversation,
      ...prev.filter((c) => c.id !== conversation.id),
    ]);

  return (
    <MessagingContext.Provider
      value={{ socket, conversations, loading, addConversation }}
    >
      {children}
    </MessagingContext.Provider>
  );
}

export function useMessaging() {
  const context = useContext(MessagingContext);
  if (!context) {
    throw new Error("useMessaging must be used within MessagingProvider");
  }
  return context;
}
