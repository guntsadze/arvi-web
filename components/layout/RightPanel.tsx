"use client";

import { useState } from "react";
import { NotificationsDropdown } from "@/components/right-panel/dropdowns/NotificationsDropdown";
import { MessagesPanel } from "@/components/right-panel/messages/MessagesPanel";
import {
  RightPanelHeader,
  type RightPanelView,
} from "@/components/right-panel/RightPanelHeader";
import { useNotifications } from "@/hooks/useNotifications";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/userSlice";

/** The signed-in viewer's column: the profile menu, messages and notifications. */
export const RightPanel = () => {
  const [view, setView] = useState<RightPanelView>("messages");
  const currentUser = useAppSelector(selectCurrentUser);
  const {
    notifications,
    unreadCount,
    markAllAsRead,
    removeNotification,
    handleNotificationClick,
  } = useNotifications();

  return (
    <aside className="hidden xl:flex flex-col w-84 shrink-0 h-screen sticky top-0 bg-surface-1">
      {currentUser && (
        <RightPanelHeader
          user={currentUser}
          view={view}
          unreadNotifications={unreadCount}
          onChange={setView}
        />
      )}

      {/* Without min-h-0 the list would grow instead of scrolling. */}
      <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto">
        {view === "messages" && <MessagesPanel />}
        {view === "notifications" && (
          <div className="flex h-full flex-col">
            <NotificationsDropdown
              notifications={notifications}
              unreadCount={unreadCount}
              onRead={handleNotificationClick}
              onReadAll={markAllAsRead}
              onRemove={removeNotification}
            />
          </div>
        )}
      </div>
    </aside>
  );
};
