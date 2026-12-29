import { Bookmark, MessageCircle } from "lucide-react";
import { LikeHeart } from "@/components/ui/LikeHeart";
import { labelWithCount } from "@/lib/labelWithCount";
import { requireLogin } from "@/lib/requireLogin";
import { cn } from "@/lib/utils";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/userSlice";

interface PostActionsProps {
  likesCount: number;
  isLiked: boolean;
  onLike: () => void;
  commentsCount: number;
  onToggleComments: () => void;
  isSaved?: boolean;
  /** Without it the post cannot be saved. */
  onSave?: () => void;
}

const action =
  "flex h-9 min-w-9 items-center justify-center gap-1.5 rounded-md px-2 text-sm text-text-secondary transition-colors hover:bg-surface-1-hover hover:text-text-primary";

/** Small icons under a post. A count shows once there is something to count. */
export function PostActions(props: PostActionsProps) {
  const { likesCount, isLiked, onLike } = props;
  const { commentsCount, onToggleComments, isSaved = false, onSave } = props;
  const viewer = useAppSelector(selectCurrentUser);

  return (
    <div className="flex items-center gap-1 px-2 py-1.5">
      <button
        type="button"
        onClick={viewer ? onLike : requireLogin}
        aria-label={labelWithCount("მოწონება", likesCount)}
        aria-pressed={isLiked}
        className={action}
      >
        <LikeHeart isLiked={isLiked} size={18} />
        {likesCount > 0 && likesCount}
      </button>
      <button
        type="button"
        onClick={onToggleComments}
        aria-label={labelWithCount("კომენტარები", commentsCount)}
        className={action}
      >
        <MessageCircle size={18} />
        {commentsCount > 0 && commentsCount}
      </button>
      {onSave && (
        <button
          type="button"
          onClick={viewer ? onSave : requireLogin}
          aria-label="შენახვა"
          aria-pressed={isSaved}
          className={cn(action, "ml-auto")}
        >
          <Bookmark
            size={18}
            className={cn(isSaved && "fill-highlight text-highlight")}
          />
        </button>
      )}
    </div>
  );
}
