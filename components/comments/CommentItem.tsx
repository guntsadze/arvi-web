import type { UseFormReturn } from "react-hook-form";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/userSlice";
import type { Comment } from "@/types/post.types";
import { UserPhoto } from "../user/UserPhoto";
import { CommentBody } from "./CommentBody";
import { CommentFooterActions } from "./CommentFooterActions";
import { CommentForm, type CommentFormValues } from "./CommentForm";
import { CommentHeader } from "./CommentHeader";
import { InlineEditForm } from "./InlineEditForm";

/** What a post's hook lets its comments do. */
export interface CommentActions {
  replyTo: string | null;
  setReplyTo: (id: string | null) => void;
  editingCommentId: string | null;
  setEditingCommentId: (id: string | null) => void;
  editCommentForm: UseFormReturn<{ content: string }>;
  handleAddComment: (data: CommentFormValues, parentId?: string) => void;
  handleEditComment: (
    id: string,
    data: { content: string },
    isReply?: boolean,
    parentId?: string,
  ) => void;
  handleDeleteComment: (
    id: string,
    isReply?: boolean,
    parentId?: string,
  ) => void;
  handleLikeComment?: (id: string) => void;
}

interface CommentItemProps {
  comment: Comment;
  actions: CommentActions;
  postAuthorId?: string;
  depth?: number;
}

/** Replies stop moving to the right here, or a phone runs out of room. */
const MAX_INDENT = 2;

/** One comment; a line leads from its photo down to the replies. */
export function CommentItem(props: CommentItemProps) {
  const { comment, actions, postAuthorId, depth = 0 } = props;
  const viewer = useAppSelector(selectCurrentUser);
  const { id, parentId, user } = comment;
  const isReply = !!parentId;
  const isEditing = actions.editingCommentId === id;
  const isIndented = depth < MAX_INDENT;

  const replies = !!comment.replies?.length && (
    <div className="mt-3 space-y-4">
      {comment.replies.map((reply) => (
        <CommentItem
          {...props}
          key={reply.id}
          comment={reply}
          depth={depth + 1}
        />
      ))}
    </div>
  );

  return (
    <article>
      <div className="flex gap-3">
        <div className="flex shrink-0 flex-col items-center">
          <UserPhoto
            avatar={user.avatar}
            size={isReply ? "sm" : "base"}
            isSquare
          />
          {replies && isIndented && (
            <div data-thread className="mt-2 w-0.5 flex-1 bg-border" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <CommentHeader
            comment={comment}
            isPostAuthor={user.id === postAuthorId}
            isMine={viewer?.id === user.id}
            onEdit={() => {
              actions.editCommentForm.setValue("content", comment.content);
              actions.setEditingCommentId(id);
            }}
            onDelete={() => actions.handleDeleteComment(id, isReply, parentId)}
          />
          {isEditing ? (
            <InlineEditForm
              form={actions.editCommentForm}
              onSubmit={(data) =>
                actions.handleEditComment(id, data, isReply, parentId)
              }
              onCancel={() => actions.setEditingCommentId(null)}
            />
          ) : (
            <>
              <CommentBody comment={comment} />
              <CommentFooterActions
                comment={comment}
                onReplyClick={() =>
                  actions.setReplyTo(actions.replyTo === id ? null : id)
                }
                onLikeClick={
                  actions.handleLikeComment &&
                  (() => actions.handleLikeComment?.(id))
                }
              />
            </>
          )}
          {actions.replyTo === id && (
            <div className="mt-2">
              <CommentForm
                onSubmit={(data) => actions.handleAddComment(data, id)}
                autoFocus
              />
            </div>
          )}
          {isIndented && replies}
        </div>
      </div>
      {!isIndented && replies}
    </article>
  );
}
