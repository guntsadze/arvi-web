import { HoverLink } from "@/components/ui/HoverLink";
import { formatDistanceToNowStrict } from "date-fns";
import { ka } from "date-fns/locale";
import { fullNameOf } from "@/lib/personName";
import type { Comment } from "@/types/post.types";
import { ActivityMenu } from "../shared/ActivityMenu";

interface CommentHeaderProps {
  comment: Comment;
  isPostAuthor: boolean;
  /** Only their own comments can be changed. */
  isMine: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

/** Who wrote the comment and when. */
export function CommentHeader(props: CommentHeaderProps) {
  const { comment, isPostAuthor, isMine, onEdit, onDelete } = props;

  return (
    <div className="flex min-h-7 items-center gap-2">
      <HoverLink
        href={`/profile/${comment.user.username}`}
        className="truncate text-base font-semibold text-text-primary hover:underline"
      >
        {fullNameOf(comment.user)}
      </HoverLink>
      {isPostAuthor && (
        <span className="shrink-0 rounded border border-border px-1.5 text-xs text-text-primary">
          ავტორი
        </span>
      )}
      <time className="shrink-0 text-xs text-text-secondary">
        {formatDistanceToNowStrict(new Date(comment.createdAt), { locale: ka })}
      </time>
      {isMine && (
        <div className="ml-auto">
          <ActivityMenu isOwner onEdit={onEdit} onDelete={onDelete} />
        </div>
      )}
    </div>
  );
}
