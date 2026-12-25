import { ArrowLeft, ShieldCheck } from "lucide-react";
import { UserAvatarItem } from "@/components/ui/UserAvatarItem";
import { usePresence } from "@/context/PresenceContext";
import { fullNameOf } from "@/lib/personName";
import type { ConversationParticipant } from "@/types/messaging.types";

interface ChatHeaderProps {
  partner?: ConversationParticipant;
  /** To the conversation list, which a phone shows instead of the chat. */
  onBack: () => void;
}

export const ChatHeader = ({ partner, onBack }: ChatHeaderProps) => {
  const { isUserOnline } = usePresence();
  const user = partner?.user;

  return (
    <div className="flex items-center gap-3 p-4 border-b border-border bg-surface-1">
      <button
        type="button"
        onClick={onBack}
        aria-label="უკან"
        className="md:hidden text-text-secondary hover:text-text-primary"
      >
        <ArrowLeft size={20} />
      </button>
      {user && (
        <>
          <UserAvatarItem user={user} size="sm" showName={false} />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="truncate font-medium text-text-primary">
                {fullNameOf(user)}
              </span>
              {user.isVerified && (
                <ShieldCheck className="w-4 h-4 shrink-0 text-accent" />
              )}
            </div>
            <div className="truncate text-sm text-text-secondary">
              @{user.username}
            </div>
          </div>
          {isUserOnline(user.id) && (
            <div className="flex items-center gap-2 text-success text-sm">
              <div className="w-2 h-2 bg-success rounded-full" />
              ონლაინ
            </div>
          )}
        </>
      )}
    </div>
  );
};
