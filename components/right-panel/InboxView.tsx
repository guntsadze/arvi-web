import type { useNotifications } from "@/hooks/useNotifications";
import { MessagesPanel } from "./messages/MessagesPanel";
import { NotificationsPanel } from "./notifications/NotificationsPanel";

export type InboxTab = "notifications" | "messages";

interface InboxViewProps {
  tab: InboxTab;
  notifications: ReturnType<typeof useNotifications>;
  /** A chat or a notification was opened. */
  onLeave?: () => void;
}

/** The viewer's chats or notifications, in the right column or under the top bar. */
export const InboxView = ({ tab, notifications, onLeave }: InboxViewProps) => (
  <div className="flex max-h-full min-h-0 flex-col gap-2 p-2">
    {tab === "messages" ? (
      <MessagesPanel onLeave={onLeave} />
    ) : (
      <NotificationsPanel source={notifications} onLeave={onLeave} />
    )}
  </div>
);
