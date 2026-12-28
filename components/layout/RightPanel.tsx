import { InboxView, type InboxTab } from "@/components/right-panel/InboxView";
import type { useNotifications } from "@/hooks/useNotifications";

interface RightPanelProps {
  tab: InboxTab;
  notifications: ReturnType<typeof useNotifications>;
}

/** The signed-in viewer's column: messages or notifications. */
export const RightPanel = (props: RightPanelProps) => (
  <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-84 shrink-0 xl:block">
    <InboxView {...props} />
  </aside>
);
