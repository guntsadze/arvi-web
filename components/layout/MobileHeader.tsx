import { useState, type MouseEvent } from "react";
import { usePathname } from "next/navigation";
import { Bell, Menu } from "lucide-react";
import type { useNotifications } from "@/hooks/useNotifications";
import { cn } from "@/lib/utils";
import { authService } from "@/services/auth/auth.services";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/userSlice";
import { DropdownPortal } from "../right-panel/DropdownPortal";
import { InboxView } from "../right-panel/InboxView";
import { ProfileDropdown } from "../right-panel/dropdowns/ProfileDropdown";
import { UserAvatarItem } from "../ui/UserAvatarItem";

interface MobileHeaderProps {
  onMenu: () => void;
  notifications: ReturnType<typeof useNotifications>;
}

type Dropdown = "notifications" | "profile";

/** The top bar of small screens. Larger ones have TopBar. */
export function MobileHeader({ onMenu, notifications }: MobileHeaderProps) {
  const { unreadCount } = notifications;
  const pathname = usePathname();
  const currentUser = useAppSelector(selectCurrentUser);
  // Going to another page closes the dropdown.
  const [opened, setOpened] = useState<{ type: Dropdown; on: string }>();
  const [dropdownPos, setDropdownPos] = useState({ top: 0, right: 0 });
  const activeDropdown = opened?.on === pathname ? opened.type : null;

  const toggleDropdown = (event: MouseEvent, type: Dropdown) => {
    if (activeDropdown === type) return setOpened(undefined);
    const { bottom } = event.currentTarget.getBoundingClientRect();
    setDropdownPos({ top: bottom + 8, right: 16 });
    setOpened({ type, on: pathname });
  };

  return (
    <>
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-bar/75 dark:bg-bar/65 backdrop-blur-xl backdrop-saturate-150 z-50 flex items-center justify-between px-4">
        <button
          onClick={onMenu}
          aria-label="მენიუ"
          className="p-2 bg-surface-1 border border-border text-accent shadow-[2px_2px_0_0_rgba(0,0,0,0.5)] active:translate-y-0.5 active:shadow-none transition-all"
        >
          <Menu size={20} />
        </button>

        <span className="text-accent font-bold text-lg">ARVI</span>

        <div className="flex items-center gap-3">
          <button
            onClick={(e) => toggleDropdown(e, "notifications")}
            className={cn(
              "relative p-2.5 rounded-sm border-2 transition-all",
              activeDropdown === "notifications"
                ? "bg-accent text-text-primary border-accent"
                : "bg-surface-1 border-border text-text-secondary shadow-[2px_2px_0_0_rgba(0,0,0,0.5)]",
            )}
          >
            <Bell size={18} strokeWidth={2.5} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-4 h-4 px-0.5 bg-error text-background text-2xs font-bold rounded-full flex items-center justify-center border-2 border-surface-1">
                {unreadCount}
              </span>
            )}
          </button>

          <button
            onClick={(e) => toggleDropdown(e, "profile")}
            className={cn(
              "w-10 h-10 rounded-sm border-2 overflow-hidden transition-all",
              activeDropdown === "profile"
                ? "border-accent scale-95"
                : "border-border shadow-[2px_2px_0_0_rgba(0,0,0,0.5)]",
            )}
          >
            <UserAvatarItem
              key={currentUser?.id}
              user={currentUser}
              size="sm"
              showName={false}
              disableLink={true}
            />
          </button>
        </div>
      </div>

      {activeDropdown && (
        <DropdownPortal pos={dropdownPos} onClose={() => setOpened(undefined)}>
          {activeDropdown === "notifications" && (
            <div className="flex max-h-[70dvh] flex-col">
              <InboxView
                tab="notifications"
                notifications={notifications}
                onLeave={() => setOpened(undefined)}
              />
            </div>
          )}

          {activeDropdown === "profile" && currentUser && (
            <ProfileDropdown
              user={currentUser}
              onLogout={() => authService.logout()}
            />
          )}
        </DropdownPortal>
      )}
    </>
  );
}
