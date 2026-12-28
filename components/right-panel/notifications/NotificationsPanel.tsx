import { Bell, CheckCheck } from "lucide-react";
import type { useNotifications } from "@/hooks/useNotifications";
import type { NotificationItem } from "@/types/notification.types";
import { PanelButton } from "../PanelButton";
import { PanelCard } from "../PanelCard";
import { NotificationRow } from "./NotificationRow";

interface NotificationsPanelProps {
  source: ReturnType<typeof useNotifications>;
  /** A notification was opened. */
  onLeave?: () => void;
}

/** What happened around the viewer, the newest first. */
export function NotificationsPanel({
  source,
  onLeave,
}: NotificationsPanelProps) {
  const notifications: NotificationItem[] = source.notifications;

  return (
    <PanelCard
      icon={Bell}
      title="შეტყობინებები"
      className="min-h-0"
      action={
        source.unreadCount > 0 && (
          <PanelButton
            icon={CheckCheck}
            label="წაკითხულად მონიშვნა"
            onClick={source.markAllAsRead}
          />
        )
      }
    >
      {source.error && (
        <p className="px-3 py-2 text-sm text-error">{source.error}</p>
      )}
      {!source.error && notifications.length === 0 && (
        <p className="px-3 py-2 text-sm text-text-secondary">
          {source.isLoading ? "იტვირთება" : "შეტყობინება ჯერ არ არის"}
        </p>
      )}
      <ul className="thin-scrollbar min-h-0 overflow-y-auto">
        {notifications.map((notification) => (
          <NotificationRow
            key={notification.id}
            notification={notification}
            onOpen={() => {
              source.handleNotificationClick(notification);
              onLeave?.();
            }}
            onRemove={() => source.removeNotification(notification.id)}
          />
        ))}
      </ul>
    </PanelCard>
  );
}
