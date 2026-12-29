import { HoverLink } from "@/components/ui/HoverLink";
import { Star, User as UserIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface UserAvatarItemProps {
  user: {
    id: string;
    username: string | null;
    firstName?: string | null;
    lastName?: string | null;
    avatar?: string | { url: string } | null;
    role?: string;
    headline?: string | null;
  } | null;
  isOnline?: boolean;
  size?: "sm" | "md" | "lg" | "xl" | "exsm";
  showName?: boolean;
  variant?: "default" | "card" | "profile";
  className?: string;
  onClick?: () => void;
  disableLink?: boolean;
}

/** How wide the photo is drawn, for `next/image`: it reads no class names. */
const PHOTO_WIDTHS = {
  exsm: "24px",
  sm: "40px",
  md: "64px",
  lg: "80px",
  xl: "176px",
};

export const UserAvatarItem = ({
  user,
  isOnline = false,
  size = "md",
  showName = true,
  variant = "default",
  className,
  onClick,
  disableLink = false,
}: UserAvatarItemProps) => {
  if (!user) return null;

  const sizes = {
    exsm: "w-6 h-6",
    sm: "w-10 h-10",
    md: "w-16 h-16",
    lg: "w-20 h-20",
    xl: "w-full h-full",
  };

  // The photo of a profile is larger than its size says.
  const photoWidth = variant === "profile" ? "176px" : PHOTO_WIDTHS[size];

  const avatarUrl =
    typeof user?.avatar === "string" ? user.avatar : user?.avatar?.url;

  const fullName =
    user.firstName || user.lastName
      ? `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim()
      : null;

  const avatarImage = (
    <>
      {avatarUrl ? (
        <Image
          src={avatarUrl}
          alt={user.username || "User"}
          fill
          sizes={photoWidth}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-text-primary bg-surface-2">
          <UserIcon size={variant === "profile" ? 40 : 24} />
        </div>
      )}
    </>
  );

  // ── PROFILE  ──────────────────────────────────
  if (variant === "profile") {
    return (
      <div className={cn("relative group shrink-0", className)}>
        {/* Neon Background Effect */}
        <div className="absolute inset-0 bg-accent rotate-3 rounded-2xl blur-sm opacity-20 group-hover:opacity-40 transition-opacity" />

        <button
          onClick={onClick}
          className="relative w-32 h-32 md:w-44 md:h-44 rounded-xl border-2 border-accent overflow-hidden bg-surface-1 shadow-xl cursor-zoom-in"
        >
          {avatarImage}

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
            <UserIcon size={30} className="text-white drop-shadow-lg" />
          </div>
        </button>

        {/* Online Status for Profile */}
        {isOnline && (
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-success border-2 border-background rounded-full shadow-[0_0_10px_hsl(var(--success)/0.5)] z-2" />
        )}
      </div>
    );
  }

  // ── CARD VARIANT ──────────────────────────────────────────────
  if (variant === "card") {
    return (
      <HoverLink
        href={`/profile/${user.username || user.id}`}
        className={cn(
          "flex items-center gap-4 p-6 rounded-2xl bg-surface-1/50 border border-border/50 backdrop-blur-md group hover:border-accent/50 transition-all",
          className,
        )}
      >
        <div className="relative shrink-0">
          <div className="w-12 h-12 rounded-full bg-surface-2 overflow-hidden flex items-center justify-center border border-border group-hover:border-accent transition-all">
            {avatarImage}
          </div>
          {isOnline && <OnlineIndicator />}
        </div>
        <div>
          {fullName && (
            <h4 className="text-text-primary font-bold">{fullName}</h4>
          )}
          <p className="text-text-secondary text-xs">
            @{user.username || "anonymous"}
          </p>
        </div>

        {/* HEADLINE ჩამატება */}
        {user.headline && (
          <p className="text-text-secondary text-sm line-clamp-1 mt-0.5 border-l border-accent/30 pl-2">
            {user.headline}
          </p>
        )}
      </HoverLink>
    );
  }

  // ── DEFAULT VARIANT ───────────────────────────────────────────
  const content = (
    <>
      <div className="relative">
        <div
          className={cn(
            sizes[size],
            "rounded-sm border-2 border-border overflow-hidden group-hover:border-accent transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]",
          )}
        >
          {avatarImage}
        </div>
        {isOnline && <OnlineIndicator />}
        {user.role === "ADMIN" && <AdminBadge size={size} />}
      </div>
      {showName && (
        <div className="mt-1.5 text-center w-full">
          <p className="text-2xs text-text-secondary truncate">
            {user.username || "Anonymous"}
          </p>
          {/* აქაც შეიძლება პატარა headline-ის ჩამატება თუ საჭიროა */}
          {user.headline && size === "lg" && (
            <p className="text-xs text-text-muted truncate">{user.headline}</p>
          )}
        </div>
      )}
    </>
  );

  return disableLink ? (
    <div
      className={cn(
        "flex flex-col items-center group shrink-0 cursor-default",
        className,
      )}
      onClick={onClick}
    >
      {content}
    </div>
  ) : (
    <HoverLink
      href={`/profile/${user.username || user.id}`}
      className={cn("flex flex-col items-center group shrink-0", className)}
      onClick={onClick}
    >
      {content}
    </HoverLink>
  );
};

const OnlineIndicator = () => (
  <div className="absolute -bottom-0.5 -right-0.5 z-20 flex items-center justify-center">
    <div className="absolute w-3 h-3 bg-success/60 blur-[3px] animate-pulse rounded-full" />
    <div className="relative w-2 h-2 bg-success rounded-full shadow-[0_0_8px_hsl(var(--success)/0.8)]" />
  </div>
);

const AdminBadge = ({ size }: { size: string }) => (
  <div className="absolute -top-1 -right-1 bg-error text-background p-0.5 rounded-sm border border-border shadow-md">
    <Star size={size === "sm" ? 6 : 8} fill="currentColor" />
  </div>
);
