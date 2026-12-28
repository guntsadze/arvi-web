import type { LucideIcon } from "lucide-react";

interface IconButtonProps {
  icon: LucideIcon;
  /** Read out and shown on hover: the button itself has no words. */
  label: string;
  onClick: () => void;
}

/** A quiet button for what is rarely needed. */
export const IconButton = ({ icon: Icon, label, onClick }: IconButtonProps) => (
  <button
    type="button"
    aria-label={label}
    title={label}
    onClick={onClick}
    className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md bg-surface-2 text-text-secondary transition-colors hover:text-text-primary"
  >
    <Icon size={17} />
  </button>
);
