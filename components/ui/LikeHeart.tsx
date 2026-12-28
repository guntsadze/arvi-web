import { useState } from "react";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

/** Jumps when it is liked, not when a liked post only appears. */
export function LikeHeart({
  isLiked,
  size,
}: {
  isLiked: boolean;
  size: number;
}) {
  const [wasLiked, setWasLiked] = useState(isLiked);
  const [isJumping, setIsJumping] = useState(false);

  if (wasLiked !== isLiked) {
    setWasLiked(isLiked);
    setIsJumping(isLiked);
  }

  return (
    <Heart
      size={size}
      className={cn(
        isLiked && "fill-highlight text-highlight",
        isJumping && "pop-in",
      )}
    />
  );
}
