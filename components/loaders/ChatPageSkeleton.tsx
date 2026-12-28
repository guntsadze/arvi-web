import { MessagesSkeleton, RowsSkeleton } from "./ListSkeletons";

/** The messages page: the chats, and beside them the open one. */
export const ChatPageSkeleton = () => (
  <div className="flex h-[calc(100dvh-7rem)] bg-background lg:h-[calc(100dvh-4rem)]">
    <div className="w-full shrink-0 border-r border-border bg-surface-1 md:w-80">
      <RowsSkeleton count={7} className="p-3" />
    </div>
    <div className="hidden min-w-0 flex-1 flex-col md:flex">
      <MessagesSkeleton />
    </div>
  </div>
);
