import { useState } from "react";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { messagingService } from "@/services/messaging.service";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { openChat } from "@/store/slices/floatingChatsSlice";
import { selectCurrentUser } from "@/store/slices/userSlice";
import type { Conversation } from "@/types/messaging.types";

/** Opens chats in the small window at the bottom right, over any page. */
export function useOpenChat() {
  const dispatch = useAppDispatch();
  const myId = useAppSelector(selectCurrentUser)?.id;
  const [opening, setOpening] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openConversation = ({ id, participants }: Conversation) => {
    const partner = participants.find(({ user }) => user.id !== myId)?.user;
    if (!partner) return;
    dispatch(
      openChat({ id, conversationId: id, user: partner, isMinimized: false }),
    );
  };

  /** Starts the conversation if the two have never talked. */
  const openChatWith = async (userId: string) => {
    setOpening(true);
    setError(null);
    try {
      openConversation(await messagingService.getOrCreateConversation(userId));
    } catch (err) {
      setError(getApiErrorMessage(err, "ჩატი ვერ გაიხსნა"));
    }
    setOpening(false);
  };

  return { openConversation, openChatWith, opening, error };
}
