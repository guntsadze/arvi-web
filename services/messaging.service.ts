import { apiClient } from "@/lib/api";
import { BaseApiService } from "@/services/common/base-api.service";
import type { Conversation, Message } from "@/types/messaging.types";

class MessagingService extends BaseApiService<any> {
  protected endpoint = "/messages";

  async getConversationById(id: string) {
    try {
      // მივმართავთ ახალ ენდპოინტს: /messages/details/ID
      const res = await apiClient.get(`${this.endpoint}/details/${id}`);

      // ვაბრუნებთ პირდაპირ პასუხს (შენი apiClient-ის ლოგიკით)
      return res;
    } catch (error) {
      console.error("Error fetching conversation details:", error);
      throw error;
    }
  }

  // საუბრების სიის წამოღება
  async getConversations() {
    const data = await apiClient.get(`${this.endpoint}/conversations`);
    return data as Conversation[];
  }

  // კონკრეტული საუბრის მესიჯები
  async getMessages(
    conversationId: string,
    page: number = 1,
    limit: number = 20,
  ) {
    const data = await apiClient.get(`${this.endpoint}/${conversationId}`);
    return data as Message[];
  }

  async getOrCreateConversation(userId: string) {
    try {
      const res = await apiClient.get(
        `${this.endpoint}/conversation/${userId}`,
      );

      return res; // დააბრუნე პირდაპირ მიღებული პასუხი
    } catch (error) {
      console.error("სერვისის შეცდომა:", error);
      throw error;
    }
  }

  // 2. კონკრეტულ საუბარში მესიჯის გაგზავნა
  async sendMessage(payload: {
    conversationId: string;
    content: string;
    clientSideId?: string;
  }) {
    const data = await apiClient.post(
      `${this.endpoint}/${payload.conversationId}`,
      { content: payload.content, clientSideId: payload.clientSideId },
    );
    return data;
  }

  // წაკითხულად მონიშვნა
  async markAsRead(conversationId: string) {
    const data = await apiClient.post(
      `${this.endpoint}/${conversationId}/read`,
    );
    return data;
  }
}

export const messagingService = new MessagingService();
