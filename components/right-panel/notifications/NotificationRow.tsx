import {
  Bell,
  Heart,
  MessageSquare,
  Trash2,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import { UserPhoto } from "@/components/user/UserPhoto";
import { fullNameOf } from "@/lib/personName";
import { shortTime } from "@/lib/shortTime";
import { cn } from "@/lib/utils";
import type { NotificationItem } from "@/types/notification.types";
import { PanelButton } from "../PanelButton";

const TYPE_ICONS: Record<string, { icon: LucideIcon; color: string }> = {
  FOLLOW: { icon: UserPlus, color: "text-info" },
  LIKE: { icon: Heart, color: "text-error" },
  COMMENT: { icon: MessageSquare, color: "text-success" },
};
const OTHER = { icon: Bell, color: "text-text-primary" };

interface NotificationRowProps {
  notification: NotificationItem;
  onOpen: () => void;
  onRemove: () => void;
}

/** Who did what, and when. */
export function NotificationRow(props: NotificationRowProps) {
  const { notification, onOpen, onRemove } = props;
  const { sender, title, message, isRead, createdAt, type } = notification;
  const { icon: Icon, color } = TYPE_ICONS[type] ?? OTHER;

  return (
    <li className="group relative">
      <button
        type="button"
        onClick={onOpen}
        className="flex w-full items-center gap-2.5 px-3 py-1.5 text-left"
      >
        <span className="relative shrink-0 rounded-md ring-1 ring-transparent transition-shadow group-hover:ring-highlight">
          <UserPhoto avatar={sender?.avatar} size="row" isSquare />
          <span className="absolute -right-1.5 -bottom-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-surface-1">
            <Icon size={12} className={color} />
          </span>
        </span>
        <span className="min-w-0 flex-1 pr-8">
          <span className="flex items-center gap-2">
            <span
              className={cn(
                "truncate text-sm text-text-primary",
                isRead ? "font-medium" : "font-semibold",
              )}
            >
              {sender ? fullNameOf(sender) : "ARVI"}
            </span>
            {!isRead && (
              <span
                role="img"
                aria-label="წაუკითხავი"
                className="h-2 w-2 shrink-0 rounded-full bg-primary"
              />
            )}
          </span>
          <span
            className={cn(
              "block text-xs",
              isRead ? "text-text-secondary" : "text-text-primary",
            )}
          >
            {title}
          </span>
          {message && (
            <span className="block truncate text-xs text-text-secondary">
              {message}
            </span>
          )}
        </span>
      </button>
      {/* The bin takes the place of the time. A touch screen shows both. */}
      <span className="pointer-events-none absolute top-2 right-3 text-2xs text-text-secondary lg:group-focus-within:opacity-0 lg:group-hover:opacity-0">
        {shortTime(createdAt)}
      </span>
      <PanelButton
        icon={Trash2}
        label="წაშლა"
        onClick={onRemove}
        className="absolute right-1.5 bottom-0.5 hover:text-error lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2 lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100"
      />
    </li>
  );
}
