import { Button } from "@/components/ui/Button";
import { useChatScroll } from "@/hooks/messaging/useChatScroll";
import type { ChatMessage } from "@/types/messaging.types";
import { MessageItem } from "./MessageItem";

interface MessageListProps {
  messages: ChatMessage[];
  currentUserId?: string;
  loading: boolean;
  isTyping: boolean;
  /** Missing when there is nothing older. */
  onLoadOlder?: () => void;
}

export const MessageList = ({
  messages,
  currentUserId,
  loading,
  isTyping,
  onLoadOlder,
}: MessageListProps) => {
  const listRef = useChatScroll(messages, isTyping);
  const lastMine = messages.findLast((m) => m.senderId === currentUserId);

  if (loading || messages.length === 0) {
    return (
      <div className="flex flex-1 items-center justify-center text-text-secondary">
        {loading ? "იტვირთება..." : "შეტყობინებები ჯერ არ არის"}
      </div>
    );
  }

  return (
    <div ref={listRef} className="flex-1 overflow-y-auto py-4">
      {onLoadOlder && (
        <div className="mb-4 flex justify-center">
          <Button variant="ghost" size="sm" onClick={onLoadOlder}>
            ძველი შეტყობინებები
          </Button>
        </div>
      )}
      {messages.map((message) => (
        <MessageItem
          key={message.clientSideId ?? message.id}
          message={message}
          isMine={message.senderId === currentUserId}
          isSeen={message === lastMine && message.isRead}
        />
      ))}
    </div>
  );
};
