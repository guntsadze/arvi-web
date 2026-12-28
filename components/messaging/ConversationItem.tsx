import { fullNameOf } from "@/lib/personName";
import { Conversation } from "@/types/messaging.types";
import { ShieldCheck } from "lucide-react";
import { UserAvatarItem } from "../ui/UserAvatarItem";

interface ConversationItemProps {
  conversation: Conversation;
  isActive: boolean;
  onClick: () => void;
}

export const ConversationItem = ({
  conversation,
  isActive,
  onClick,
}: ConversationItemProps) => {
  const partner = conversation.participants[0];
  const user = partner?.user;

  if (!user) return null;

  return (
    <div
      onClick={onClick}
      className={`p-1 border-b border-border/50 cursor-pointer transition-all hover:bg-primary-hover/10 ${
        isActive ? "bg-accent/20 border-r-4 border-r-accent" : ""
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="relative">
          <UserAvatarItem
            key={user?.avatar}
            user={user}
            size="sm"
            showName={false}
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-medium text-text-primary truncate">
              {fullNameOf(user)}
            </span>
            {user.isVerified && (
              <ShieldCheck className="w-4 h-4 text-accent flex-shrink-0" />
            )}
          </div>
          <div className="text-sm text-text-secondary truncate">
            @{user.username}
          </div>
        </div>
        {!!conversation.unreadCount && (
          <div className="bg-accent text-text-primary text-2xs rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0">
            {conversation.unreadCount}
          </div>
        )}
      </div>
    </div>
  );
};
