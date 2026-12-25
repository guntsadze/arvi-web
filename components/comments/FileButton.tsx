import type { LucideIcon } from "lucide-react";

export const iconButton =
  "flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-text-secondary transition-colors hover:bg-surface-1-hover hover:text-text-primary";

interface FileButtonProps {
  label: string;
  accept: string;
  icon: LucideIcon;
  onPick: (files: File[]) => void;
}

/** An icon that opens the file picker. */
export function FileButton(props: FileButtonProps) {
  const { label, accept, icon: Icon, onPick } = props;

  return (
    <label className={`${iconButton} focus-within:text-text-primary`}>
      <Icon size={18} />
      <input
        type="file"
        accept={accept}
        multiple
        aria-label={label}
        className="sr-only"
        onChange={(event) => {
          onPick(Array.from(event.target.files ?? []));
          // So that the same file can be picked again.
          event.target.value = "";
        }}
      />
    </label>
  );
}
