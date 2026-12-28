import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { UserPhoto } from "@/components/user/UserPhoto";
import { useCloseOutside } from "@/hooks/useCloseOutside";
import { fullNameOf } from "@/lib/personName";
import { cn } from "@/lib/utils";
import { authService } from "@/services/auth/auth.services";
import type { User } from "@/types/user";
import { ProfileDropdown } from "./dropdowns/ProfileDropdown";

/** The viewer's photo and name; a click drops their menu down. */
export function ProfileMenu({ user }: { user: User }) {
  const [isOpen, setIsOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const username = user.username ?? "პროფილი";
  const name = fullNameOf({ ...user, username });

  useCloseOutside(menu, isOpen, () => setIsOpen(false));

  return (
    <div ref={menu} className="relative min-w-0">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className={cn(
          "flex w-full items-center gap-3 rounded-md p-1.5 text-left transition-colors hover:bg-surface-1-hover",
          isOpen && "bg-surface-2",
        )}
      >
        <UserPhoto avatar={user.avatar} size="base" />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold text-text-primary">
            {name}
          </span>
          {name !== username && (
            <span className="block truncate text-xs text-text-secondary">
              @{username}
            </span>
          )}
        </span>
        <ChevronDown
          size={16}
          className={cn(
            "shrink-0 text-text-secondary transition-transform",
            isOpen && "rotate-180",
          )}
        />
      </button>

      {isOpen && (
        <div className="drop-in glass-over absolute top-full right-0 mt-2 w-64 overflow-hidden rounded-md border border-border bg-surface-1 shadow-lg">
          <ProfileDropdown
            user={user}
            onLogout={() => authService.logout()}
            onLeave={() => setIsOpen(false)}
          />
        </div>
      )}
    </div>
  );
}
