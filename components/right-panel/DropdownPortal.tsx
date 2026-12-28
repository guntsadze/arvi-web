import { createPortal } from "react-dom";

interface DropdownPortalProps {
  children: React.ReactNode;
  pos: { top: number; right: number };
  onClose: () => void;
}

export const DropdownPortal = ({
  children,
  pos,
  onClose,
}: DropdownPortalProps) => {
  if (typeof window === "undefined") return null;

  return createPortal(
    <div
      className="portal-dropdown-content fixed z-[9999] animate-in fade-in zoom-in duration-200"
      style={{ top: pos.top, right: pos.right }}
    >
      <div className="glass-over w-80 bg-surface-1 border-2 border-border shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col overflow-hidden">
        {children}
      </div>
    </div>,
    document.body
  );
};
