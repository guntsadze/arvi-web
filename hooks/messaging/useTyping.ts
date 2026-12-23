import { useEffect, useRef, useState } from "react";
import type { Socket } from "socket.io-client";
import { useSocketEvent } from "@/hooks/useSocket";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/userSlice";
import type { TypingEvent } from "@/types/messaging.types";

const NOTIFY_EVERY_MS = 2000;
/** Longer than the gap between two signals of someone who keeps typing. */
const STOPPED_AFTER_MS = 3500;

export function useTyping(socket: Socket | null, conversationId: string) {
  const myId = useAppSelector(selectCurrentUser)?.id;
  const [signal, setSignal] = useState(0);
  const lastNotified = useRef(0);

  useEffect(() => {
    if (!signal) return;
    const timer = setTimeout(() => setSignal(0), STOPPED_AFTER_MS);
    return () => clearTimeout(timer);
  }, [signal]);

  useSocketEvent<TypingEvent>(socket, "chat:typing", (typing) => {
    if (typing.conversationId !== conversationId) return;
    if (typing.userId !== myId) setSignal(Date.now());
  });

  const notifyTyping = () => {
    if (Date.now() - lastNotified.current < NOTIFY_EVERY_MS) return;
    lastNotified.current = Date.now();
    socket?.volatile.emit("typing", { conversationId });
  };

  return {
    isPartnerTyping: signal > 0,
    partnerStopped: () => setSignal(0),
    notifyTyping,
  };
}
