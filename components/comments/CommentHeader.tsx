import { formatDistanceToNow } from "date-fns";
import { ka } from "date-fns/locale";

interface CommentHeaderProps {
  user: { firstName: string; lastName: string };
  createdAt: string | Date;
  isReply?: boolean;
}

export const CommentHeader = ({
  user,
  createdAt,
  isReply,
}: CommentHeaderProps) => (
  <div className="flex items-baseline gap-2 mb-1">
    <span
      className={`font-bold uppercase tracking-wider ${isReply ? "text-[11px] text-accent/80" : "text-[11px] text-text-secondary"}`}
    >
      {user.firstName} {user.lastName}
    </span>
    <span className="text-[11px] text-text-muted font-mono">
      {formatDistanceToNow(new Date(createdAt), {
        addSuffix: true,
        locale: ka,
      })}
    </span>
  </div>
);
