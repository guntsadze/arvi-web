import { MessageCircle } from "lucide-react";
import { LikeHeart } from "@/components/ui/LikeHeart";
import { labelWithCount } from "@/lib/labelWithCount";
import { cn } from "@/lib/utils";
import type { Comment } from "@/types/post.types";

interface CommentFooterActionsProps {
  comment: Comment;
  onReplyClick: () => void;
  /** Without it the comment cannot be liked here. */
  onLikeClick?: () => void;
}

const action =
  "flex h-7 items-center gap-1.5 text-xs text-text-secondary transition-colors hover:text-text-primary";

export function CommentFooterActions(props: CommentFooterActionsProps) {
  const { comment, onReplyClick, onLikeClick } = props;

  return (
    <div className="mt-1 flex items-center gap-4">
      {onLikeClick && (
        <button
          type="button"
          onClick={onLikeClick}
          aria-label={labelWithCount("მოწონება", comment.likesCount)}
          aria-pressed={!!comment.isLiked}
          className={cn(action, comment.isLiked && "text-text-primary")}
        >
          <LikeHeart isLiked={!!comment.isLiked} size={15} />
          {!!comment.likesCount && comment.likesCount}
        </button>
      )}
      <button type="button" onClick={onReplyClick} className={action}>
        <MessageCircle size={15} />
        პასუხი
      </button>
    </div>
  );
}
