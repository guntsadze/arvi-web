import { useMemo } from "react";
import { buildCommentTree } from "@/lib/utils";
import type { Comment } from "@/types/post.types";
import { CommentItem, type CommentActions } from "./CommentItem";

interface CommentTreeProps {
  /** Replies and all, in one flat list. */
  comments: Comment[];
  actions: CommentActions;
  postAuthorId?: string;
}

export function CommentTree(props: CommentTreeProps) {
  const { comments, actions, postAuthorId } = props;
  const tree: Comment[] = useMemo(() => buildCommentTree(comments), [comments]);

  return (
    <div className="space-y-5">
      {tree.map((comment) => (
        <CommentItem
          key={comment.id}
          comment={comment}
          actions={actions}
          postAuthorId={postAuthorId}
        />
      ))}
    </div>
  );
}
