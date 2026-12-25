"use client";
import { Loader2, MessageSquare } from "lucide-react";
import { useOpenChat } from "@/hooks/messaging/useOpenChat";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/userSlice";

export default function MessageButton({ userId }: { userId: string }) {
  const currentUser = useAppSelector(selectCurrentUser);
  const { openChatWith, opening, error } = useOpenChat();

  if (!currentUser || currentUser?.id === userId) return null;

  const handleMessageClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    void openChatWith(userId);
  };

  return (
    <>
      <button
        onClick={handleMessageClick}
        disabled={opening}
        aria-label="მიწერა"
        className="
        w-[34px] h-[34px] flex items-center justify-center flex-shrink-0
        bg-transparent border border-border rounded
        text-text-secondary hover:border-border hover:text-text-primary
        transition-all duration-150
        disabled:opacity-40 disabled:cursor-not-allowed
      "
      >
        {opening ? (
          <Loader2 size={13} className="animate-spin" />
        ) : (
          <MessageSquare size={13} />
        )}
      </button>
      {error && <p className="text-xs text-error">{error}</p>}
    </>
  );
}
