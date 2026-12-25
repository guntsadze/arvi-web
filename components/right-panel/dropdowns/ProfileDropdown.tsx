import Link from "next/link";
import {
  LogOut,
  PersonStanding,
  Settings,
  UserCircle,
  type LucideIcon,
} from "lucide-react";
import { cn, getProfileHref, getSettingsHref } from "@/lib/utils";
import type { User } from "@/types/user";

interface ProfileDropdownProps {
  user: User;
  onLogout: () => void;
  /** A link was opened. */
  onLeave?: () => void;
}

const ITEM =
  "flex w-full items-center gap-3 px-4 py-2.5 text-sm text-text-secondary transition-colors hover:bg-surface-1-hover";

/** The viewer's own pages and logging out. */
export function ProfileDropdown(props: ProfileDropdownProps) {
  const { user, onLogout, onLeave } = props;
  const links: { href: string; icon: LucideIcon; label: string }[] = [
    {
      href: getProfileHref(user.username),
      icon: UserCircle,
      label: "პირადი გვერდი",
    },
    {
      href: getSettingsHref(user.username, "profile"),
      icon: PersonStanding,
      label: "პროფილის ინფორმაცია",
    },
    {
      href: getSettingsHref(user.username, "account"),
      icon: Settings,
      label: "პარამეტრები",
    },
  ];

  return (
    <>
      {/* From `xl` the name is on the button that opens the menu. */}
      <div className="border-b border-border p-4 xl:hidden">
        <h4 className="text-sm font-semibold text-text-primary">
          {user.firstName} {user.lastName}
        </h4>
        {user.username && (
          <p className="text-xs text-text-secondary">@{user.username}</p>
        )}
      </div>

      <div className="py-1">
        {links.map(({ href, icon: Icon, label }) => (
          <Link
            key={href}
            href={href}
            onClick={onLeave}
            className={cn(ITEM, "hover:text-text-primary")}
          >
            <Icon size={16} />
            {label}
          </Link>
        ))}
        <button
          type="button"
          onClick={onLogout}
          className={cn(ITEM, "border-t border-border hover:text-error")}
        >
          <LogOut size={16} />
          გასვლა
        </button>
      </div>
    </>
  );
}
