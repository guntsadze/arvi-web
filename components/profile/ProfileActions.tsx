import { UserCheck, UserPlus } from "lucide-react";
import { MessageButton } from "@/components/messaging/MessageButton";
import { Button } from "@/components/ui/Button";
import { useOpenChat } from "@/hooks/messaging/useOpenChat";

interface ProfileActionsProps {
  userId: string;
  isFollowing: boolean;
  isChanging: boolean;
  onToggleFollow: () => void;
}

/** What a signed-in visitor can do with somebody else's profile. */
export function ProfileActions({
  userId,
  isFollowing,
  isChanging,
  onToggleFollow,
}: ProfileActionsProps) {
  const { openChatWith, opening, error } = useOpenChat();

  const FollowIcon = isFollowing ? UserCheck : UserPlus;

  return (
    <div className="mt-4">
      <div className="flex justify-center gap-2">
        <Button
          variant={isFollowing ? "secondary" : "primary"}
          aria-pressed={isFollowing}
          isLoading={isChanging}
          onClick={onToggleFollow}
        >
          {!isChanging && <FollowIcon size={16} />}
          {isFollowing ? "გამოწერილია" : "გამოწერა"}
        </Button>
        <MessageButton
          variant="secondary"
          isLoading={opening}
          onClick={() => void openChatWith(userId)}
        />
      </div>
      {error && <p className="mt-2 text-sm text-error">{error}</p>}
    </div>
  );
}
