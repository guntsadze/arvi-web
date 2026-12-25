import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { UserPhoto } from "@/components/user/UserPhoto";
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

  // A click anywhere else or Escape closes it.
  useEffect(() => {
    if (!isOpen) return;
    const closeOutside = (event: PointerEvent) => {
      if (!menu.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  return (
    <div ref={menu} className="relative min-w-0 flex-1">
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
        <div className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-md border border-border bg-surface-1 shadow-lg">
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
