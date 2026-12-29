import { useState } from "react";
import { HoverLink } from "@/components/ui/HoverLink";
import { Car as CarIcon, User as UserIcon } from "lucide-react";
import { usePresence } from "@/context/PresenceContext";
import { useCars } from "@/hooks/useCars";
import { useUsers } from "@/hooks/useUsers";
import { cn, getProfileHref } from "@/lib/utils";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/userSlice";
import { BoxedArrow } from "./BoxedArrow";
import { PhotoRow, type PhotoRowItem } from "./PhotoRow";

const TABS = [
  { title: "ავტომოყვარულები", href: "/user", allText: "ყველა ავტომოყვარული" },
  { title: "ავტომობილები", href: "/cars", allText: "ყველა ავტომობილი" },
];

/** People or cars in one row of photos, with the choice below it. */
export function PeopleAndCars() {
  const [tab, setTab] = useState(TABS[0]);
  const people = usePeople();
  // The cars load when they are first opened, and stay for the next time.
  const [wereCarsOpened, setWereCarsOpened] = useState(false);
  const cars = useCarPhotos(wereCarsOpened);

  return (
    <section
      aria-label={tab.title}
      className="glass mx-2 mt-2 shrink-0 rounded-md bg-surface-2/40 pt-3 pb-1.5 dark:bg-white/8"
    >
      {/* The key puts the row back to its beginning. */}
      <PhotoRow key={tab.href} {...(tab === TABS[0] ? people : cars)} />

      <div className="flex h-9 items-center gap-2 px-3">
        <div className="flex flex-1 gap-1.5">
          {TABS.map((option) => (
            <button
              key={option.href}
              type="button"
              onClick={() => {
                setTab(option);
                if (option === TABS[1]) setWereCarsOpened(true);
              }}
              aria-pressed={option === tab}
              className={cn(
                "flex-auto border px-1.5 py-0.5 text-2xs font-bold transition-all",
                option === tab
                  ? "border-transparent bg-accent text-text-primary shadow-[2px_2px_0px_0px_#78350f]"
                  : "border-border bg-surface-2 text-text-secondary hover:text-accent",
              )}
            >
              {option.title}
            </button>
          ))}
        </div>
        <HoverLink
          href={tab.href}
          aria-label={tab.allText}
          title={tab.allText}
          // A larger place to click than the arrow itself.
          className="group -m-2.5 p-2.5"
        >
          <BoxedArrow />
        </HoverLink>
      </div>
    </section>
  );
}

/** Everyone but the viewer, people online first. */
function usePeople() {
  const viewer = useAppSelector(selectCurrentUser);
  const { isUserOnline } = usePresence();
  const { users, loading } = useUsers();

  const items: PhotoRowItem[] = users
    .filter(({ id }) => id !== viewer?.id)
    .map(({ id, username, avatar }) => ({
      id,
      href: getProfileHref(username),
      name: username ?? "",
      photo: avatar,
      icon: UserIcon,
      isOnline: isUserOnline(id),
    }))
    .sort((a, b) => Number(b.isOnline) - Number(a.isOnline));
  return { items, loading };
}

function useCarPhotos(isWanted: boolean) {
  const { cars, isLoading } = useCars(isWanted);

  const items = cars.map(
    ({ id, make, model, coverPhoto, photos }): PhotoRowItem => ({
      id,
      href: `/cars?car=${id}`,
      name: `${make} ${model}`,
      photo: coverPhoto ?? photos?.[0],
      icon: CarIcon,
    }),
  );
  return { items, loading: isLoading };
}
