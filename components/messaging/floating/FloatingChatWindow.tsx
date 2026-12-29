"use client";

import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import { Minus, X } from "lucide-react";
import { fullNameOf, shortNameOf } from "@/lib/personName";
import { UserAvatarItem } from "@/components/ui/UserAvatarItem";
import { usePresence } from "@/context/PresenceContext";
import { useChat } from "@/hooks/messaging/useChat";
import { fromBottom } from "@/lib/windowMotion";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { closeChat, toggleMinimize } from "@/store/slices/floatingChatsSlice";
import { selectCurrentUser } from "@/store/slices/userSlice";
import type { FloatingChat } from "@/types/chat.types";
import { MessageList } from "../MessageList";
import { TypingIndicator } from "../TypingIndicator";
import { FloatingInput } from "./FloatingInput";

export interface FloatingChatProps {
  chat: FloatingChat;
  /** Its place in the row, counted from the right. */
  index: number;
}

export const FloatingChatWindow = ({ chat, index }: FloatingChatProps) => {
  const dispatch = useAppDispatch();
  const viewer = useAppSelector(selectCurrentUser);
  const { isUserOnline } = usePresence();
  const messaging = useChat(chat.conversationId);

  return (
    <motion.div
      {...fromBottom}
      // A phone has room for one, so there the last one covers the others.
      className="fixed bottom-0 right-0 z-[56] w-full h-[450px] max-h-dvh sm:right-(--right) sm:w-[320px] bg-background flex flex-col transition-[right] duration-300 border-x border-t border-border shadow-[0_0_50px_rgba(0,0,0,0.8)]"
      style={{ "--right": `${24 + index * 340}px` } as CSSProperties}
    >
      <div className="h-1 w-full bg-highlight shadow-[0_0_10px_rgba(217,119,6,0.5)]" />

      <div className="p-3 bg-background border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <UserAvatarItem
            user={chat.user}
            size="sm"
            showName={false}
            isOnline={isUserOnline(chat.user.id)}
          />
          <h3 className="text-base font-bold text-accent leading-none">
            {fullNameOf(chat.user)}
          </h3>
        </div>

        <div className="flex items-center">
          <button
            type="button"
            onClick={() => dispatch(toggleMinimize(chat.id))}
            aria-label="ჩაკეცვა"
            className="p-1.5 hover:bg-surface-1-hover text-text-secondary hover:text-accent transition-colors"
          >
            <Minus size={14} />
          </button>
          <button
            type="button"
            onClick={() => dispatch(closeChat(chat.id))}
            aria-label="დახურვა"
            className="p-1.5 text-text-secondary hover:text-error transition-colors"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      <MessageList
        messages={messaging.messages}
        currentUserId={viewer?.id}
        partnerAvatar={chat.user.avatar}
        loading={messaging.loading}
        isTyping={messaging.isPartnerTyping}
        onLoadOlder={messaging.loadOlder}
      />
      {messaging.isPartnerTyping && (
        <TypingIndicator userName={shortNameOf(chat.user)} />
      )}
      {messaging.error && (
        <p className="px-3 py-1 text-sm text-error">{messaging.error}</p>
      )}
      <FloatingInput
        onSend={messaging.send}
        onTyping={messaging.notifyTyping}
      />
    </motion.div>
  );
};
