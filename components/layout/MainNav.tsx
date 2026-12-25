import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calendar, ShoppingBag, Users, Warehouse } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/marketplace", icon: ShoppingBag, label: "მარკეტი" },
  { href: "/events", icon: Calendar, label: "ივენთები" },
  { href: "/groups", icon: Users, label: "ჯგუფები" },
  { href: "/garage", icon: Warehouse, label: "ჩემი გარაჟი" },
];

/** The site's main sections, on top of the middle column. */
export function MainNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="მთავარი"
      className="z-40 flex h-12 items-stretch justify-center gap-2 bg-surface-1 lg:sticky lg:top-0"
    >
      {LINKS.map(({ href, icon: Icon, label }) => {
        const isActive = pathname.startsWith(href);
        return (
          <Link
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
          </Link>
        );
      })}
    </nav>
  );
}
