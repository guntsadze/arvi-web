import { apiClient } from "@/lib/api";
import type { ChatMessage, Conversation } from "@/types/messaging.types";

/** How many messages one request brings. */
export const MESSAGES_PAGE = 50;

class MessagingService {
  getConversations() {
    return apiClient.get<Conversation[]>("/messages/conversations");
  }

  getConversation(id: string) {
    return apiClient.get<Conversation>(`/messages/details/${id}`);
  }

  /** The conversation with this person, started if there is none yet. */
  getOrCreateConversation(userId: string) {
    return apiClient.get<Conversation>(`/messages/conversation/${userId}`);
  }

  /** The newest messages, or the ones just older than `before`. */
  getMessages(conversationId: string, before?: string) {
    return apiClient.get<ChatMessage[]>(`/messages/${conversationId}`, {
      limit: MESSAGES_PAGE,
      ...(before && { before }),
    });
  }

  sendMessage(
    conversationId: string,
    message: { content: string; clientSideId: string },
  ) {
    return apiClient.post<ChatMessage>(`/messages/${conversationId}`, message);
  }

  markAsRead(conversationId: string) {
    return apiClient.post(`/messages/${conversationId}/read`);
  }
}

export const messagingService = new MessagingService();
