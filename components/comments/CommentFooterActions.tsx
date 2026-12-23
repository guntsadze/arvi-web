import { cn } from "@/lib/utils";
import { Heart } from "lucide-react";

export function CommentFooterActions({
  comment,
  onReplyClick,
  onLikeClick,
}: any) {
  return (
    <div className="flex items-center gap-3 mt-1 ml-1">
      <button
        className="group flex items-center transition-all active:scale-125"
        onClick={onLikeClick}
      >
        <Heart
          size={14}
          className={cn(
            "transition-all duration-200",
            comment.isLiked
              ? "fill-accent text-accent filter drop-shadow-[0_0_3px_rgba(245,158,11,0.6)]"
              : "text-text-muted group-hover:text-text-secondary",
          )}
        />
      </button>

      <div className="w-[1px] h-2.5 bg-surface-2" />

      <button
        onClick={onReplyClick}
        className="text-[11px] font-bold text-text-muted hover:text-text-secondary transition-colors uppercase tracking-tighter"
      >
        პასუხი
      </button>

      {comment.likesCount > 0 && (
        <div className="ml-auto flex items-center gap-1 bg-surface-1/80 px-2 py-0.5 rounded border border-border shadow-sm">
          {/* პატარა ვარსკვლავი ან წერტილი */}
          <div
            className={cn(
              "w-1 h-1 rounded-full",
              comment.isLiked ? "bg-highlight animate-pulse" : "bg-text-muted",
            )}
          />
          <span className="text-[11px] font-mono text-text-secondary">
            {comment.likesCount}
          </span>
        </div>
      )}
    </div>
  );
}
