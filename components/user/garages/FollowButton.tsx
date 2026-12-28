import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { requireLogin } from "@/lib/requireLogin";
import { cn } from "@/lib/utils";
import { useAppSelector } from "@/store/hooks";
import { selectIsAuthenticated } from "@/store/slices/userSlice";

interface FollowButtonProps {
  isFollowing: boolean;
  onToggle: () => Promise<void>;
}

export function FollowButton({ isFollowing, onToggle }: FollowButtonProps) {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const [isSaving, setIsSaving] = useState(false);

  const handleClick = async () => {
    if (!isAuthenticated) return requireLogin();
    setIsSaving(true);
    await onToggle();
    setIsSaving(false);
  };

  return (
    <Button
      variant="secondary"
      size="sm"
      isLoading={isSaving}
      aria-pressed={isFollowing}
      onClick={handleClick}
      className={cn(
        "shrink-0",
        !isFollowing &&
          "border-transparent bg-highlight text-background hover:bg-highlight/90",
      )}
    >
      {isFollowing ? "გამოწერილი" : "გამოწერა"}
    </Button>
  );
}
