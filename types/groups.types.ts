export enum GroupPrivacy {
  PUBLIC = "PUBLIC",
  PRIVATE = "PRIVATE",
  SECRET = "SECRET",
}

export const PRIVACY_NAMES: Record<GroupPrivacy, string> = {
  PUBLIC: "საჯარო",
  PRIVATE: "დახურული",
  SECRET: "საიდუმლო",
};

export enum GroupMemberRole {
  OWNER = "OWNER",
  ADMIN = "ADMIN",
  MODERATOR = "MODERATOR",
  MEMBER = "MEMBER",
}

export interface Group {
  id: string;
  ownerId: string;
  name: string;
  slug: string;
  description?: string;
  avatar?: { url: string } | null;
  coverPhoto?: { url: string } | null;
  privacy: GroupPrivacy;
  rules?: string;
  membersCount: number;
  postsCount: number;
  createdAt: Date;
  updatedAt: Date;
  isMember?: boolean;
  // Relations
  isJoined?: boolean; // UI-სთვის დამხმარე ველი
  memberRole?: GroupMemberRole;
  // Only on a single group, not in lists
  _count?: { members: number; posts: number };
  owner?: GroupPerson;
}

export interface GroupPerson {
  id: string;
  firstName?: string | null;
  lastName?: string | null;
  username: string;
  avatar?: { url: string } | null;
}

/** A group as the list of groups has it. */
export interface ListedGroup extends Group {
  /** The newest few. */
  members: GroupPerson[];
}

export type GroupPhotos = Pick<Group, "avatar" | "coverPhoto">;

/** What an administrator writes about the group. */
export type GroupInfoInput = Pick<Group, "description" | "rules">;

export interface Marketplace {}

export interface GroupPost {
  id: string;
  groupId: string;
  userId: string;
  content: string;
  images: string[];
  likesCount: number;
  commentsCount: number;
  isPinned: boolean;
  createdAt: Date;
  updatedAt: Date;
  user?: {
    name: string;
    image: string;
  };
}

export interface CreateGroupInput {
  name: string;
  slug: string;
  description?: string;
  privacy: GroupPrivacy;
}

export interface MarketplaceInput {}
