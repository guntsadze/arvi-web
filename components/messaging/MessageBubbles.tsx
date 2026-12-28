import { format } from "date-fns";
import { CheckCheck } from "lucide-react";
import { UserPhoto } from "@/components/user/UserPhoto";
import { cn } from "@/lib/utils";
import type { ConversationParticipant } from "@/types/messaging.types";
import type { MessageGroup } from "./messageGroups";

interface MessageBubblesProps {
  group: MessageGroup;
  isMine: boolean;
  /** The other person has read the last of them. */
  isSeen: boolean;
  partnerAvatar?: ConversationParticipant["user"]["avatar"];
}

/** One person's messages: the viewer's light on the right, the other's dark on the left. */
export function MessageBubbles(props: MessageBubblesProps) {
  const { group, isMine, isSeen, partnerAvatar } = props;
  const last = group.messages[group.messages.length - 1];

  return (
    <div className={cn("mb-3 flex gap-2", isMine && "justify-end")}>
      {!isMine && (
        // Beside the last bubble, above the line with the time.
        <div className="mb-5 self-end">
          <UserPhoto avatar={partnerAvatar} size="sm" isSquare />
        </div>
      )}
      <div
        className={cn(
          "flex max-w-4/5 min-w-0 flex-col gap-1",
          isMine ? "items-end" : "items-start",
        )}
      >
        {group.messages.map(({ id, clientSideId, content, isPending }) => (
          <p
            key={clientSideId ?? id}
            className={cn(
              "max-w-full rounded-md px-3 py-1.5 text-base break-words whitespace-pre-wrap",
              isMine
                ? "bg-highlight text-background"
                : "bg-surface-2 text-text-primary",
              isPending && "opacity-50",
            )}
          >
            {content}
          </p>
        ))}
        <div className="flex h-4 items-center gap-1 text-2xs text-text-secondary">
          {last.isPending ? "იგზავნება" : format(last.createdAt, "HH:mm")}
          {isSeen && (
            <>
              <CheckCheck size={14} />
              ნანახია
            </>
          )}
        </div>
      </div>
    </div>
  );
}
