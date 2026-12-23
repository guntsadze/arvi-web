"use client";

import { useState } from "react";
import { Activity, Users, UserPlus, type LucideIcon } from "lucide-react";
import { UserPosts } from "@/components/profile/UserPosts";
import { UserFollowers } from "@/components/profile/UserFollowers";
import { UserFollowing } from "@/components/profile/UserFollowing";

type TabType = "posts" | "followers" | "following";

interface ProfileTabsProps {
  userId: string;
  followersCount?: number;
  followingCount?: number;
}

/** Posts, followers and following, under the garages. */
export function ProfileTabs({
  userId,
  followersCount,
  followingCount,
}: ProfileTabsProps) {
  const [activeTab, setActiveTab] = useState<TabType>("posts");

  const tab = (type: TabType) => ({
    isActive: activeTab === type,
    onClick: () => setActiveTab(type),
  });

  return (
    <div className="border border-border bg-surface-1">
      <div className="flex border-b border-border font-mono text-[11px] tracking-widest">
        <TabButton icon={Activity} label="სიახლეები" {...tab("posts")} />
        <TabButton
          icon={Users}
          label="გამომწერები"
          count={followersCount}
          {...tab("followers")}
        />
        <TabButton
          icon={UserPlus}
          label="გამოწერილი"
          count={followingCount}
          {...tab("following")}
        />
      </div>
      <div className="p-4">
        {activeTab === "posts" && <UserPosts userId={userId} />}
        {activeTab === "followers" && <UserFollowers userId={userId} />}
        {activeTab === "following" && <UserFollowing userId={userId} />}
      </div>
    </div>
  );
}

interface TabButtonProps {
  icon: LucideIcon;
  label: string;
  count?: number;
  isActive: boolean;
  onClick: () => void;
}

function TabButton({
  icon: Icon,
  label,
  count,
  isActive,
  onClick,
}: TabButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`relative flex flex-1 items-center justify-center gap-1.5 border-r border-border/50 px-4 py-3 uppercase transition-all last:border-r-0 ${
        isActive
          ? "bg-accent/5 text-accent"
          : "text-text-secondary hover:bg-surface-1-hover/30"
      }`}
    >
      {isActive && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-highlight shadow-[0_0_10px_rgba(249,115,22,0.5)]" />
      )}
      <Icon size={12} />
      <span className="hidden sm:inline">{label}</span>
      {count !== undefined && (
        <span className="text-[11px] opacity-80">[{count}]</span>
      )}
    </button>
  );
}
