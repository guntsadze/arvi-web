import { useLayoutEffect, useRef } from "react";
import type { ChatMessage } from "@/types/messaging.types";

/**
 * Keeps the newest message in view, and the reader's place when older ones are
 * added above.
 */
export function useChatScroll(messages: ChatMessage[], isTyping: boolean) {
  const listRef = useRef<HTMLDivElement>(null);
  const previous = useRef({ firstId: "", height: 0 });
  const firstId = messages.at(0)?.id ?? "";
  const lastId = messages.at(-1)?.id ?? "";

  useLayoutEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [lastId, isTyping]);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const { firstId: oldFirstId, height } = previous.current;
    const olderAdded = messages.some(({ id }, i) => i > 0 && id === oldFirstId);
    if (olderAdded) list.scrollTop += list.scrollHeight - height;
    previous.current = { firstId, height: list.scrollHeight };
  }, [firstId, messages]);

  return listRef;
}
