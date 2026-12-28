import { Calendar, ShoppingBag, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const LISTS = [
  { name: "events", title: "ივენთები", icon: Calendar },
  { name: "market", title: "მარკეტი", icon: ShoppingBag },
  { name: "groups", title: "ჯგუფები", icon: Users },
] as const;

export type ListName = (typeof LISTS)[number]["name"];

interface FoldedListsProps {
  unfolded: ListName | null;
  onChange: (unfolded: ListName | null) => void;
}

/** The three lists as icons. One unfolds at a time. */
export const FoldedLists = ({ unfolded, onChange }: FoldedListsProps) => (
  <div className="flex shrink-0 gap-1 rounded-md glass bg-surface-2/40 dark:bg-white/8 p-1">
    {LISTS.map(({ name, title, icon: Icon }) => {
      const isUnfolded = name === unfolded;
      return (
        <button
          key={name}
          type="button"
          title={title}
          aria-label={title}
          aria-expanded={isUnfolded}
          onClick={() => onChange(isUnfolded ? null : name)}
          className={cn(
            "flex h-10 flex-1 items-center justify-center rounded-md transition-colors",
            isUnfolded
              ? "bg-surface-2 text-text-primary"
              : "text-text-secondary hover:bg-surface-2/60 hover:text-text-primary",
          )}
        >
          <Icon size={19} />
        </button>
      );
    })}
  </div>
);
