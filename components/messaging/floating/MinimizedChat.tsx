import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { UserAvatarItem } from "@/components/ui/UserAvatarItem";
import { useMessaging } from "@/context/MessagingContext";
import { usePresence } from "@/context/PresenceContext";
import { shortNameOf } from "@/lib/personName";
import { cn } from "@/lib/utils";
import { fromBottom } from "@/lib/windowMotion";
import { useAppDispatch } from "@/store/hooks";
import { closeChat, toggleMinimize } from "@/store/slices/floatingChatsSlice";
import type { FloatingChatProps } from "./FloatingChatWindow";

/** A chat folded into a tab at the bottom of the screen. */
export const MinimizedChat = ({ chat, index }: FloatingChatProps) => {
  const dispatch = useAppDispatch();
  const online = usePresence().isUserOnline(chat.user.id);
  const unread = useMessaging().conversations.find(
    ({ id }) => id === chat.conversationId,
  )?.unreadCount;

  return (
    <motion.div
      {...fromBottom}
      className="fixed bottom-0 right-(--phone-right) z-[56] sm:right-(--right) transition-[right] duration-300 group"
      style={
        {
          "--right": `${24 + index * 180}px`,
          "--phone-right": `${8 + index * 122}px`,
        } as CSSProperties
      }
    >
      <button
        type="button"
        onClick={() => dispatch(closeChat(chat.id))}
        aria-label="დახურვა"
        className="absolute -top-2 -right-1 z-20 bg-error text-background p-0.5 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity border border-black shadow-lg"
      >
        <X size={10} />
      </button>

      <button
        type="button"
        onClick={() => dispatch(toggleMinimize(chat.id))}
        className="w-[114px] sm:w-[160px] h-10 bg-background border-t-2 border-x border-border border-t-accent flex items-center gap-2 px-2 hover:bg-surface-1-hover transition-all shadow-[0_-4px_10px_rgba(0,0,0,0.5)]"
      >
        <UserAvatarItem
          user={chat.user}
          size="exsm"
          showName={false}
          disableLink
          className="w-7 h-7 scale-75"
          isOnline={online}
        />
        <span className="flex-1 truncate text-left text-sm font-bold text-accent">
          {shortNameOf(chat.user)}
        </span>
        {!!unread && (
          <span className="text-2xs font-bold text-accent">{unread}</span>
        )}
        <span
          className={cn(
            "w-1 h-1 rounded-full",
            online
              ? "bg-success shadow-[0_0_5px_hsl(var(--success))]"
              : "bg-surface-2",
          )}
        />
      </button>
    </motion.div>
  );
};
