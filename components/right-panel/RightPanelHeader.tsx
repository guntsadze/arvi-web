import { Bell, MessageCircle, type LucideIcon } from "lucide-react";
import { useMessaging } from "@/context/MessagingContext";
import { cn } from "@/lib/utils";
import type { User } from "@/types/user";
import { ProfileMenu } from "./ProfileMenu";

export type RightPanelView = "notifications" | "messages";

interface RightPanelHeaderProps {
  user: User;
  view: RightPanelView;
  unreadNotifications: number;
  onChange: (view: RightPanelView) => void;
}

/** The viewer on the left, notifications and messages on the right. */
export function RightPanelHeader(props: RightPanelHeaderProps) {
  const { user, view, unreadNotifications, onChange } = props;
  const { conversations } = useMessaging();
  const unreadMessages = conversations.reduce(
    (sum, { unreadCount = 0 }) => sum + unreadCount,
    0,
  );

  const button = (target: RightPanelView) => ({
    isActive: view === target,
    // A second click goes back to the messages.
    onClick: () => onChange(view === target ? "messages" : target),
  });

  return (
    <div className="flex h-16 shrink-0 items-center gap-1 border-b border-border px-3">
      <ProfileMenu user={user} />
      <HeaderButton
        icon={Bell}
        label="შეტყობინებები"
        unread={unreadNotifications}
        {...button("notifications")}
      />
      <HeaderButton
        icon={MessageCircle}
        label="მესიჯები"
        unread={unreadMessages}
        {...button("messages")}
      />
    </div>
  );
}

interface HeaderButtonProps {
  icon: LucideIcon;
  label: string;
  unread: number;
  isActive: boolean;
  onClick: () => void;
}

const HeaderButton = (props: HeaderButtonProps) => {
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
        <span className="absolute top-0 right-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-semibold text-primary-foreground">
          {unread > 99 ? "99+" : unread}
        </span>
      )}
    </button>
  );
};
