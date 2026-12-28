"use client";

import { AnimatePresence } from "framer-motion";
import { useAppSelector } from "@/store/hooks";
import { selectOpenChats } from "@/store/slices/floatingChatsSlice";
import { FloatingChatWindow } from "./FloatingChatWindow";
import { MinimizedChat } from "./MinimizedChat";

export const FloatingChatsContainer = () => {
  const openChats = useAppSelector(selectOpenChats);

  return (
    // The keys differ, so a folded chat goes down while its tab comes up.
    <AnimatePresence>
      {openChats.map((chat, index) =>
        chat.isMinimized ? (
          <MinimizedChat key={`tab-${chat.id}`} chat={chat} index={index} />
        ) : (
          <FloatingChatWindow key={chat.id} chat={chat} index={index} />
        ),
      )}
    </AnimatePresence>
  );
};
