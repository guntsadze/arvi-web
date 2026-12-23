"use client";

import { useAppSelector } from "@/store/hooks";
import { selectOpenChats } from "@/store/slices/floatingChatsSlice";
import { FloatingChatWindow } from "./FloatingChatWindow";
import { MinimizedChat } from "./MinimizedChat";

export const FloatingChatsContainer = () => {
  const openChats = useAppSelector(selectOpenChats);

  return openChats.map((chat, index) =>
    chat.isMinimized ? (
      <MinimizedChat key={chat.id} chat={chat} index={index} />
    ) : (
      <FloatingChatWindow key={chat.id} chat={chat} index={index} />
    ),
  );
};
