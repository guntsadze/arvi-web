import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface UnfoldedProps {
  title: string;
  className?: string;
  onClose: () => void;
  children: ReactNode;
}

/** An item of a list or a map opened on the same page, at full width. */
export function Unfolded(props: UnfoldedProps) {
  const { title, className, onClose, children } = props;
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    section.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <section
      ref={section}
      aria-label={title}
      className={cn(
        "animate-in fade-in @container relative col-span-full scroll-mt-20 rounded-md bg-surface-2/40 p-4",
        className,
      )}
    >
      {/* Beside the title. On a narrow list the photo is there instead. */}
      <button
        type="button"
        onClick={onClose}
        aria-label="დახურვა"
        className="mb-2 ml-auto block p-1 text-text-secondary transition-colors hover:text-text-primary @xl:absolute @xl:top-4 @xl:right-4 @xl:mb-0"
      >
        <X size={22} />
      </button>
      {children}
    </section>
  );
}
