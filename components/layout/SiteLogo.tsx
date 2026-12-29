import Image from "next/image";
import { HoverLink } from "@/components/ui/HoverLink";

/** The logo; a click goes to the feed. */
export function SiteLogo() {
  return (
    <HoverLink href="/" aria-label="მთავარი გვერდი" className="group shrink-0">
      <div className="relative">
        <div className="w-8 h-8 bg-accent rounded-sm flex items-center justify-center transform rotate-3 group-hover:rotate-0 transition-transform duration-300">
          <Image
            src="/logo.webp"
            alt=""
            fill
            sizes="32px"
            className="-rotate-12"
          />
        </div>

        <div className="absolute inset-0 bg-accent/20 blur-lg -z-10" />
      </div>
    </HoverLink>
  );
}
