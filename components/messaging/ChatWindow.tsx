import { useChat } from "@/hooks/messaging/useChat";
import { shortNameOf } from "@/lib/personName";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/userSlice";
import type { Conversation } from "@/types/messaging.types";
import { ChatHeader } from "./ChatHeader";
import { MessageInput } from "./MessageInput";
import { MessageList } from "./MessageList";
import { TypingIndicator } from "./TypingIndicator";

interface ChatWindowProps {
  conversation: Conversation;
  onBack: () => void;
}

/** Give it the conversation id as `key`: each chat starts afresh. */
export const ChatWindow = ({ conversation, onBack }: ChatWindowProps) => {
  const currentUser = useAppSelector(selectCurrentUser);
  const partner = conversation.participants[0];
  const chat = useChat(conversation.id);

  return (
    <div className="flex flex-col h-full">
      <ChatHeader partner={partner} onBack={onBack} />
      <MessageList
        messages={chat.messages}
        currentUserId={currentUser?.id}
        partnerAvatar={partner?.user.avatar}
        loading={chat.loading}
        isTyping={chat.isPartnerTyping}
        onLoadOlder={chat.loadOlder}
      />
      {chat.isPartnerTyping && partner && (
        <TypingIndicator userName={shortNameOf(partner.user)} />
      )}
      {chat.error && (
        <p className="px-4 py-2 text-sm text-error">{chat.error}</p>
      )}
      <MessageInput onSend={chat.send} onTyping={chat.notifyTyping} />
    </div>
  );
};
