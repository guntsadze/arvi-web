import { Conversation } from "@/types/messaging.types";
import { RowsSkeleton } from "@/components/loaders/ListSkeletons";
import { ConversationItem } from "./ConversationItem";
import { Hash } from "lucide-react";

interface ConversationListProps {
  conversations: Conversation[];
  activeId?: string;
  onSelectConversation: (id: string) => void;
  loading?: boolean;
}

export const ConversationList = ({
  conversations,
  activeId,
  onSelectConversation,
  loading = false,
}: ConversationListProps) => {
  if (loading) {
    return <RowsSkeleton count={7} className="p-3" />;
  }

  if (conversations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <Hash className="w-12 h-12 text-text-muted mb-4" />
        <p className="text-text-secondary">საუბრები არ მოიძებნა</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2 text-text-secondary">
          <Hash className="w-5 h-5" />
          <span className="text-sm font-medium">საუბრები</span>
        </div>
      </div>
      <div className="overflow-y-auto flex-1">
        {conversations.map((conv) => (
          <ConversationItem
            key={conv.id}
            conversation={conv}
            isActive={activeId === conv.id}
            onClick={() => onSelectConversation(conv.id)}
          />
        ))}
      </div>
    </div>
  );
};
