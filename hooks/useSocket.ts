import { useEffect, useEffectEvent, useState } from "react";
import { io, type Socket } from "socket.io-client";
import { API_URL } from "@/lib/api-url";
import { authService } from "@/services/auth/auth.services";
import { useAppSelector } from "@/store/hooks";
import { selectIsAuthenticated } from "@/store/slices/userSlice";

const RETRY_MS = 3000;

/** A live connection of the signed-in user; null for a guest. */
export const useSocket = (namespace: `/${string}`) => {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    if (!isAuthenticated) return;

    // Its own connection, because the session cookie is read when one opens.
    const live = io(`${API_URL}${namespace}`, {
      withCredentials: true,
      transports: ["websocket"],
      forceNew: true,
    });
    let closed = false;
    let retry: ReturnType<typeof setTimeout>;

    const renewSession = async () => {
      try {
        await authService.getMe();
      } catch (error) {
        const { status } = error as { status?: number };
        if (status !== 401 && !closed)
          retry = setTimeout(renewSession, RETRY_MS);
        return;
      }
      if (!closed) live.connect();
    };

    // socket.io reconnects by itself, except when the server refuses it. That
    // happens once the short-lived session cookie has expired.
    live.on("disconnect", (reason) => {
      if (reason !== "io server disconnect") return;
      retry = setTimeout(renewSession, RETRY_MS);
    });
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the connection only exists from here on
    setSocket(live);

    return () => {
      closed = true;
      clearTimeout(retry);
      live.disconnect();
      setSocket(null);
    };
  }, [isAuthenticated, namespace]);

  return socket;
};

/** Calls `handler` each time `event` arrives. */
export function useSocketEvent<T>(
  socket: Socket | null,
  event: string,
  handler: (data: T) => void,
) {
  const onEvent = useEffectEvent(handler);
  useEffect(() => {
    if (!socket) return;
    const listener = (data: T) => onEvent(data);
    socket.on(event, listener);
    return () => {
      socket.off(event, listener);
    };
  }, [socket, event]);
}

/** Calls `handler` after a lost connection is back, to fetch what was missed. */
export function useReconnect(socket: Socket | null, handler: () => void) {
  const onReconnect = useEffectEvent(handler);
  useEffect(() => {
    if (!socket) return;
    let connectedBefore = socket.connected;
    const listener = () => {
      if (connectedBefore) onReconnect();
      connectedBefore = true;
    };
    socket.on("connect", listener);
    return () => {
      socket.off("connect", listener);
    };
  }, [socket]);
}
