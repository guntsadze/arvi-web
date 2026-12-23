"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
} from "react";
import { useSocket, useSocketEvent } from "@/hooks/useSocket";

interface PresenceContextType {
  onlineUsers: string[];
  isUserOnline: (userId: string) => boolean;
}

const PresenceContext = createContext<PresenceContextType | undefined>(
  undefined,
);

export const PresenceProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [onlineUsers, setOnlineUsers] = useState<string[]>([]);
  const socket = useSocket("/presence");

  useSocketEvent<string[]>(socket, "onlineUsersList", setOnlineUsers);
  useSocketEvent<string>(socket, "userOnline", (userId) =>
    setOnlineUsers((prev) => [...new Set([...prev, userId])]),
  );
  useSocketEvent<string>(socket, "userOffline", (userId) =>
    setOnlineUsers((prev) => prev.filter((id) => id !== userId)),
  );

  const isUserOnline = useCallback(
    (userId: string) => onlineUsers.includes(userId),
    [onlineUsers],
  );

  const value = useMemo(
    () => ({ onlineUsers, isUserOnline }),
    [onlineUsers, isUserOnline],
  );

  return (
    <PresenceContext.Provider value={value}>
      {children}
    </PresenceContext.Provider>
  );
};

export const usePresence = () => {
  const context = useContext(PresenceContext);
  if (!context)
    throw new Error("usePresence must be used within PresenceProvider");
  return context;
};
