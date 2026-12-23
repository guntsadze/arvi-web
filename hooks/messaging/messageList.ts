import type { ChatMessage, Conversation } from "@/types/messaging.types";

/**
 * Adds a message or replaces the copy already on screen. The sender's own one
 * comes twice, from the request and from the socket, in either order.
 */
export function withMessage(messages: ChatMessage[], message: ChatMessage) {
  const isSame = (other: ChatMessage) =>
    other.id === message.id ||
    (!!message.clientSideId && other.clientSideId === message.clientSideId);

  return messages.some(isSame)
    ? messages.map((other) => (isSame(other) ? message : other))
    : [...messages, message];
}

/** The conversation moves to the top with its new last message. */
export function withLastMessage(
  conversations: Conversation[],
  message: ChatMessage,
  myId?: string,
) {
  const conversation = conversations.find(
    ({ id }) => id === message.conversationId,
  );
  if (!conversation) return conversations;

  const unreadCount = conversation.unreadCount ?? 0;
  const updated = {
    ...conversation,
    messages: [message],
    lastMessageAt: message.createdAt,
    unreadCount: message.senderId === myId ? unreadCount : unreadCount + 1,
  };
  return [updated, ...conversations.filter((c) => c !== conversation)];
}
