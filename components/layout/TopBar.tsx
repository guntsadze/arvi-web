import type { ComponentProps } from "react";
import { ProfileMenu } from "@/components/right-panel/ProfileMenu";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/userSlice";
import { GlobalSearchBar } from "./GlobalSearchBar";
import { MainNav } from "./MainNav";
import { SiteLogo } from "./SiteLogo";
import { TopBarInbox } from "./TopBarInbox";

/** The same bar over every page. Small screens have their own, in Sidebar. */
export function TopBar(props: ComponentProps<typeof TopBarInbox>) {
  const viewer = useAppSelector(selectCurrentUser);

  return (
    // Equal sides keep the sections in the middle of the window. The page
    // scrolls under it, blurred. The blur is a layer of its own: on the bar
    // itself it would switch off the blur of the menus inside.
    <header className="sticky top-0 z-40 hidden h-16 grid-cols-[1fr_auto_1fr] items-stretch gap-4 px-6 before:absolute before:inset-0 before:-z-10 before:bg-bar/75 before:backdrop-blur-xl before:backdrop-saturate-150 dark:before:bg-bar/65 lg:grid">
      <div className="flex min-w-0 items-center gap-3">
        <SiteLogo />
        <div className="w-full max-w-64">
          <GlobalSearchBar />
        </div>
      </div>
      <MainNav />
      {viewer && (
        <div className="flex min-w-0 items-center justify-end gap-2">
          <TopBarInbox {...props} />
          <ProfileMenu user={viewer} />
        </div>
      )}
    </header>
  );
}
