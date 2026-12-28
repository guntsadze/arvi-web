import { Fragment } from "react";
import { MessagesSkeleton } from "@/components/loaders/ListSkeletons";
import { Button } from "@/components/ui/Button";
import { useChatScroll } from "@/hooks/messaging/useChatScroll";
import type {
  ChatMessage,
  ConversationParticipant,
} from "@/types/messaging.types";
import { MessageBubbles } from "./MessageBubbles";
import { groupMessages } from "./messageGroups";

interface MessageListProps {
  messages: ChatMessage[];
  currentUserId?: string;
  partnerAvatar?: ConversationParticipant["user"]["avatar"];
  loading: boolean;
  isTyping: boolean;
  /** Missing when there is nothing older. */
  onLoadOlder?: () => void;
}

export const MessageList = ({
  messages,
  currentUserId,
  partnerAvatar,
  loading,
  isTyping,
  onLoadOlder,
}: MessageListProps) => {
  const listRef = useChatScroll(messages, isTyping);
  const lastMine = messages.findLast((m) => m.senderId === currentUserId);

  if (loading) return <MessagesSkeleton />;
  if (messages.length === 0) {
    return (
      <div className="flex flex-1 items-center justify-center text-text-secondary">
        შეტყობინებები ჯერ არ არის
      </div>
    );
  }

  return (
    <div ref={listRef} className="thin-scrollbar flex-1 overflow-y-auto p-3">
      {onLoadOlder && (
        <div className="mb-4 flex justify-center">
          <Button variant="ghost" size="sm" onClick={onLoadOlder}>
            ძველი შეტყობინებები
          </Button>
        </div>
      )}
      {groupMessages(messages).map((group) => (
        <Fragment key={group.key}>
          {group.day && (
            <p className="mb-3 text-center text-2xs text-text-secondary">
              {group.day}
            </p>
          )}
          <MessageBubbles
            group={group}
            isMine={group.senderId === currentUserId}
            isSeen={!!lastMine?.isRead && group.messages.includes(lastMine)}
            partnerAvatar={partnerAvatar}
          />
        </Fragment>
      ))}
    </div>
  );
};
