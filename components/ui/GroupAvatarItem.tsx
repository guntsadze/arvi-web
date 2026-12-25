import Link from "next/link";
import { Activity, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";
import ImageUploader from "./ImageUploader";
import Image from "next/image";

interface GroupAvatarItemProps {
  group: {
    id: string;
    slug: string;
    name: string;
    avatar?: any;
  } | null;
  size?: "sm" | "md" | "lg"; // sm: 16x16, md: 32x32 (შენი ზომა), lg: 40x40
  isOwner?: boolean;
  showName?: boolean;
  className?: string;
}

export const GroupAvatarItem = ({
  group,
  size = "md",
  isOwner = false,
  showName = false,
  className,
}: GroupAvatarItemProps) => {
  if (!group) return null;

  const sizes = {
    sm: "w-16 h-16",
    md: "w-32 h-32",
    lg: "w-40 h-40",
  };

  const avatarUrl =
    typeof group?.avatar === "string" ? group.avatar : group?.avatar?.url;

  return (
    <div className={cn("flex flex-col items-center", className)}>
      <div
        className={cn(
          sizes[size],
          "bg-surface-1 border-2 border-border p-1 relative shadow-2xl group/avatar",
        )}
      >
        {avatarUrl ? (
          <Image
            src={avatarUrl}
            alt={group.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-background flex items-center justify-center font-mono text-text-secondary text-[11px]">
            NO_IMG
          </div>
        )}

        {/* ატვირთვის ღილაკი (მხოლოდ პატრონისთვის) */}
        {isOwner && (
          <div className="dark absolute inset-0 z-10 flex items-center justify-center bg-black/60 opacity-0 group-hover/avatar:opacity-100 transition-opacity duration-200">
            <ImageUploader id={group.id} type="avatar" context="group" />
          </div>
        )}

        {/* სტატუსის ბეიჯი (Activity Icon) */}
        <div className="absolute -bottom-2 -right-2 bg-accent p-1.5 border border-surface-1 z-20 shadow-lg">
          <Activity size={size === "sm" ? 10 : 14} className="text-text-primary" />
        </div>
      </div>

      {/* ჯგუფის სახელი (თუ საჭიროა) */}
      {showName && (
        <p className="mt-3 font-mono text-[11px] text-text-secondary uppercase tracking-widest truncate w-full text-center">
          {group.name}
        </p>
      )}
    </div>
  );
};
