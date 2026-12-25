import { Heart, MessageCircle } from "lucide-react";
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
          aria-label="მოწონება"
          aria-pressed={!!comment.isLiked}
          className={cn(action, comment.isLiked && "text-text-primary")}
        >
          <Heart
            size={15}
            className={cn(comment.isLiked && "fill-highlight text-highlight")}
          />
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
