import type { AttachedMedia } from "@/services/media.service";

export interface Posts {
  type?: string;
  content?: string;
  // Pre-uploaded Media ids (from POST /media, via useMediaUpload) to attach.
  mediaIds?: string[];
  carId?: string;
  location?: string;
  latitude?: number;
  longitude?: number;
  commentsEnabled?: boolean;
  isPublic?: boolean;
  isPinned?: boolean;
  // Hashtags: #cars #bmw
  tags?: string[];
  // Mentions: ["userId1", "userId2"]
  mentions?: string[];
}

export interface MediaItem {
  url: string;
  type: "image" | "video";
}

export interface PostUser {
  id: string;
  firstName: string;
  lastName: string;
  username: string;
  avatar?: { url: string };
}

export interface Comment {
  id: string;
  content: string;
  user: PostUser;
  createdAt: string;
  parentId?: string;
  media?: AttachedMedia[];
  isLiked?: boolean;
  likesCount?: number;
  replies?: Comment[];
}

export interface Post {
  id: string;
  content: string;
  media: MediaItem[];
  user: PostUser;
  createdAt: string;
  isLiked: boolean;
  isSaved: boolean;
  /** From the feed: the viewer's own save, when there is one. */
  savedBy?: { id: string }[];
  likesCount: number;
  commentsCount: number;
}
