import { useState, type MouseEvent } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { SideMenuSkeleton } from "@/components/loaders/SideMenuSkeleton";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import type { useNotifications } from "@/hooks/useNotifications";
import { cn } from "@/lib/utils";
import { GlobalSearchBar } from "./GlobalSearchBar";
import { isMarketPage } from "./isFocusedPage";
import { MobileHeader } from "./MobileHeader";
import { SideMenu } from "./side-menu/SideMenu";
import { SiteLogo } from "./SiteLogo";

interface SidebarProps {
  /** False leaves only the top bar and the menu of small screens. */
  hasColumn: boolean;
  notifications: ReturnType<typeof useNotifications>;
}

/** The side menu: a column on large screens, a drawer on small ones. */
export function Sidebar({ hasColumn, notifications }: SidebarProps) {
  const isMarket = isMarketPage(usePathname());
  // Tailwind's `lg`. Only one of the two is made, or both would load the lists.
  const isLarge = useMediaQuery("(min-width: 64rem)");

  return (
    // Until the size is known both are here, and CSS shows the right one.
    <>
      {!isLarge && <Drawer notifications={notifications} />}
      {isLarge !== false && (
        // Hidden, not removed: the lists stay as they were for the next page.
        <aside
          className={cn(
            "sticky top-16 hidden h-[calc(100dvh-4rem)] w-84 shrink-0 flex-col",
            hasColumn && "lg:flex",
          )}
        >
          {isLarge ? <SideMenu isMarket={isMarket} /> : <SideMenuSkeleton />}
        </aside>
      )}
    </>
  );
}

function Drawer({ notifications }: Pick<SidebarProps, "notifications">) {
  const pathname = usePathname();
  // Going to another page closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const isOpen = openOn === pathname;
  // Its lists load when it is first opened, and stay for the next time.
  const [wasOpened, setWasOpened] = useState(false);
  const close = () => setOpenOn(null);

  // A link may lead to an item on the same page.
  const closeAfterLink = (event: MouseEvent) => {
    if ((event.target as Element).closest("a")) close();
  };

  return (
    <>
      <MobileHeader
        onMenu={() => {
          setOpenOn(pathname);
          setWasOpened(true);
        }}
        notifications={notifications}
      />

      <div
        className={cn(
          "fixed inset-0 z-[60] behind-window transition-opacity duration-300",
          isOpen ? "visible opacity-100" : "invisible opacity-0",
        )}
        onClick={close}
      />
      <aside
        onClick={closeAfterLink}
        inert={!isOpen}
        className={cn(
          "fixed inset-y-0 left-0 z-[70] flex w-84 max-w-[90vw] flex-col window-glass shadow-2xl transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex shrink-0 items-center gap-3 px-4 pt-4 pb-1">
          <SiteLogo />
          <GlobalSearchBar onLeave={close} />
          <button
            type="button"
            onClick={close}
            aria-label="დახურვა"
            className="shrink-0 p-2 text-text-secondary transition-colors hover:text-text-primary"
          >
            <X size={22} />
          </button>
        </div>
        {wasOpened && <SideMenu />}
      </aside>
    </>
  );
}
