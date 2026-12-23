"use client";

import { useEffect, useEffectEvent, useState } from "react";
import { useMessaging } from "@/context/MessagingContext";
import { useReconnect, useSocketEvent } from "@/hooks/useSocket";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { MESSAGES_PAGE, messagingService } from "@/services/messaging.service";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/userSlice";
import type { ChatMessage, SeenEvent } from "@/types/messaging.types";
import { withMessage } from "./messageList";
import { useTyping } from "./useTyping";

/**
 * The messages of a conversation that is open on screen, kept up to date. They
 * count as read while the user is on this browser tab.
 */
export function useChat(conversationId: string) {
  const currentUser = useAppSelector(selectCurrentUser);
  const { socket } = useMessaging();
  const typing = useTyping(socket, conversationId);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasOlder, setHasOlder] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    try {
      const latest = await messagingService.getMessages(conversationId);
      setMessages(latest);
      setHasOlder(latest.length === MESSAGES_PAGE);
      setError(null);
    } catch (err) {
      setError(getApiErrorMessage(err, "ჩატი ვერ ჩაიტვირთა"));
    }
    setLoading(false);
  };

  const loadOlder = async () => {
    try {
      const older = await messagingService.getMessages(
        conversationId,
        messages[0]?.id,
      );
      setMessages((prev) => [...older, ...prev]);
      setHasOlder(older.length === MESSAGES_PAGE);
    } catch (err) {
      setError(getApiErrorMessage(err, "ძველი შეტყობინებები ვერ ჩაიტვირთა"));
    }
  };

  const markAsRead = () => {
    if (document.hidden) return;
    messagingService.markAsRead(conversationId).catch(console.error);
  };

  const loadChat = useEffectEvent(load);
  useEffect(() => {
    void loadChat();
  }, [conversationId]);

  const readChat = useEffectEvent(markAsRead);
  useEffect(() => {
    readChat();
    const onReturnToTab = () => readChat();
    document.addEventListener("visibilitychange", onReturnToTab);
    return () =>
      document.removeEventListener("visibilitychange", onReturnToTab);
  }, [conversationId]);

  useReconnect(socket, () => {
    void load();
    markAsRead();
  });

  useSocketEvent<ChatMessage>(socket, "chat:message", (message) => {
    if (message.conversationId !== conversationId) return;
    setMessages((prev) => withMessage(prev, message));
    if (message.senderId === currentUser?.id) return;
    typing.partnerStopped();
    markAsRead();
  });

  useSocketEvent<SeenEvent>(socket, "chat:seen", (seen) => {
    if (seen.conversationId !== conversationId) return;
    setMessages((prev) =>
      prev.map((m) =>
        m.senderId === seen.readerId ? m : { ...m, isRead: true },
      ),
    );
  });

  /** False when it did not go out, so the writer can keep the text. */
  const send = async (text: string) => {
    const content = text.trim();
    if (!content || !currentUser) return false;

    const clientSideId = crypto.randomUUID();
    const draft: ChatMessage = {
      id: clientSideId,
      clientSideId,
      conversationId,
      content,
      senderId: currentUser.id,
      receiverId: null,
      type: "TEXT",
      isRead: false,
      createdAt: new Date().toISOString(),
      isPending: true,
    };
    setError(null);
    setMessages((prev) => [...prev, draft]);

    try {
      const sent = await messagingService.sendMessage(conversationId, {
        content,
        clientSideId,
      });
      setMessages((prev) => withMessage(prev, sent));
      return true;
    } catch (err) {
      setMessages((prev) => prev.filter((m) => m.id !== clientSideId));
      setError(getApiErrorMessage(err, "შეტყობინება ვერ გაიგზავნა"));
      return false;
    }
  };

  return {
    messages,
    loading,
    error,
    send,
    loadOlder: hasOlder ? loadOlder : undefined,
    isPartnerTyping: typing.isPartnerTyping,
    notifyTyping: typing.notifyTyping,
  };
}
