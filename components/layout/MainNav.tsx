import { HoverLink } from "@/components/ui/HoverLink";
import { usePathname } from "next/navigation";
import { Calendar, ShoppingBag, Users, Warehouse } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/marketplace", icon: ShoppingBag, label: "მარკეტი" },
  { href: "/events", icon: Calendar, label: "ივენთები" },
  { href: "/groups", icon: Users, label: "ჯგუფები" },
  { href: "/garage", icon: Warehouse, label: "ჩემი გარაჟი" },
];

/** The site's main sections, in the middle of the top bar. */
export function MainNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="მთავარი"
      className="flex h-full items-stretch justify-center gap-2"
    >
      {LINKS.map(({ href, icon: Icon, label }) => {
        const isActive = pathname.startsWith(href);
        return (
          <HoverLink
            key={href}
            href={href}
            title={label}
            aria-label={label}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "flex w-20 items-center justify-center border-b-2 transition-colors",
              isActive
                ? "border-highlight text-text-primary"
                : "border-transparent text-text-secondary hover:bg-surface-1-hover hover:text-text-primary",
            )}
          >
            <Icon size={20} />
          </HoverLink>
        );
      })}
    </nav>
  );
}
