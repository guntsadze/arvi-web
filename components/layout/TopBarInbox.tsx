import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Bell, MessageCircle, type LucideIcon } from "lucide-react";
import { InboxView, type InboxTab } from "@/components/right-panel/InboxView";
import { useMessaging } from "@/context/MessagingContext";
import { useCloseOutside } from "@/hooks/useCloseOutside";
import type { useNotifications } from "@/hooks/useNotifications";
import { cn } from "@/lib/utils";

interface TopBarInboxProps {
  /** What the right column shows; null when the page has no such column. */
  columnTab: InboxTab | null;
  onColumnTabChange: (tab: InboxTab) => void;
  notifications: ReturnType<typeof useNotifications>;
}

/** Notifications and messages. Without the right column they drop down here. */
export function TopBarInbox(props: TopBarInboxProps) {
  const { columnTab, onColumnTabChange, notifications } = props;
  const pathname = usePathname();
  // Going to another page closes the dropdown.
  const [dropped, setDropped] = useState<{ tab: InboxTab; on: string }>();
  const box = useRef<HTMLDivElement>(null);
  const { conversations } = useMessaging();

  const droppedTab =
    !columnTab && dropped?.on === pathname ? dropped.tab : null;
  const activeTab = columnTab ?? droppedTab;
  const close = () => setDropped(undefined);
  useCloseOutside(box, !!droppedTab, close);

  const handleClick = (tab: InboxTab) => {
    // In the column a second click goes back to the messages.
    if (columnTab) onColumnTabChange(columnTab === tab ? "messages" : tab);
    else if (droppedTab === tab) close();
    else setDropped({ tab, on: pathname });
  };

  return (
    <div ref={box} className="relative flex shrink-0 gap-1">
      <InboxButton
        icon={Bell}
        label="შეტყობინებები"
        unread={notifications.unreadCount}
        isActive={activeTab === "notifications"}
        onClick={() => handleClick("notifications")}
      />
      <InboxButton
        icon={MessageCircle}
        label="მესიჯები"
        unread={conversations.reduce(
          (sum, { unreadCount = 0 }) => sum + unreadCount,
          0,
        )}
        isActive={activeTab === "messages"}
        onClick={() => handleClick("messages")}
      />
      {droppedTab && (
        <div className="drop-in glass-over absolute top-full right-0 mt-2 flex max-h-[70vh] w-84 flex-col overflow-hidden rounded-md border border-border bg-surface-1 shadow-lg">
          <InboxView
            tab={droppedTab}
            notifications={notifications}
            onLeave={close}
          />
        </div>
      )}
    </div>
  );
}

interface InboxButtonProps {
  icon: LucideIcon;
  label: string;
  unread: number;
  isActive: boolean;
  onClick: () => void;
}

const InboxButton = (props: InboxButtonProps) => {
  const { icon: Icon, label, unread, isActive, onClick } = props;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isActive}
      aria-label={unread ? `${label}, ${unread} წაუკითხავი` : label}
      className={cn(
        "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-md transition-colors hover:bg-surface-1-hover hover:text-text-primary",
        isActive ? "bg-surface-2 text-text-primary" : "text-text-secondary",
      )}
    >
      <Icon size={20} />
      {unread > 0 && (
        <span className="absolute top-0 right-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-2xs font-semibold text-primary-foreground">
          {unread > 99 ? "99+" : unread}
        </span>
      )}
    </button>
  );
};
