import { useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { FloatingChatsContainer } from "@/components/messaging/floating/FloatingChatsContainer";
import type { InboxTab } from "@/components/right-panel/InboxView";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useNotifications } from "@/hooks/useNotifications";
import { useAppSelector } from "@/store/hooks";
import { selectIsAuthenticated } from "@/store/slices/userSlice";
import { DriftTracks } from "./DriftTracks";
import { isFocusedPage, isMarketPage } from "./isFocusedPage";
import { MainNav } from "./MainNav";
import { RightPanel } from "./RightPanel";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";

/** What surrounds every page: the top bar and the columns on the sides. */
export function AppShell({ children }: { children: ReactNode }) {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const notifications = useNotifications();
  const [columnTab, setColumnTab] = useState<InboxTab>("messages");
  const pathname = usePathname();
  const hasLeftColumn = !isFocusedPage(pathname);
  const hasInbox = hasLeftColumn && !isMarketPage(pathname);
  // The right column appears from Tailwind's `xl`.
  const hasRightColumn = useMediaQuery("(min-width: 80rem)") && hasInbox;

  return (
    // No background here or on the pages: it would hide the tracks.
    <div className="min-h-screen">
      <DriftTracks />
      <TopBar
        columnTab={hasRightColumn ? columnTab : null}
        onColumnTabChange={setColumnTab}
        notifications={notifications}
      />

      <div className="flex">
        <Sidebar hasColumn={hasLeftColumn} notifications={notifications} />

        {/* The top bar of small screens lies over the page. */}
        <main className="min-w-0 flex-1 overflow-x-clip pt-16 lg:pt-0">
          <div className="h-12 lg:hidden">
            <MainNav />
          </div>
          {children}
        </main>

        {isAuthenticated && hasInbox && (
          <RightPanel tab={columnTab} notifications={notifications} />
        )}
      </div>

      {isAuthenticated && <FloatingChatsContainer />}
    </div>
  );
}
