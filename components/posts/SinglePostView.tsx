"use client";

import { useEffect, useState, useCallback } from "react";
import { postsService } from "@/services/posts/posts.service";
import { PostCard } from "./PostCard";
import { AlertCircle } from "lucide-react";
import { PostsSkeleton } from "../loaders/ListSkeletons";

interface SinglePostViewProps {
  postId: string;
}

export const SinglePostView = ({ postId }: SinglePostViewProps) => {
  const [post, setPost] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPost = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await postsService.getPost(postId);

      const postData = response.data || response;
      setPost(postData);
    } catch (err) {
      console.error("Error fetching single post:", err);
      setError("პოსტი ვერ მოიძებნა ან წაშლილია");
    } finally {
      setIsLoading(false);
    }
  }, [postId]);

  useEffect(() => {
    if (postId) {
      fetchPost();
    }
  }, [postId, fetchPost]);

  if (isLoading) {
    return (
      <div className="max-w-2xl mx-auto py-6">
        <PostsSkeleton count={1} />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="flex flex-col items-center justify-center p-20 border-2 border-dashed border-border bg-surface-1/50">
        <AlertCircle className="w-8 h-8 text-error mb-2" />
        <p className="text-text-secondary text-sm">{error}</p>
        <button
          onClick={() => window.history.back()}
          className="mt-4 text-sm text-accent underline font-bold"
        >
          Feed - ზე დაბრუნება
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-6">
      <PostCard post={post} refresh={fetchPost} />
    </div>
  );
};
