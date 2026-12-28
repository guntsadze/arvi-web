import { MessageCircle } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/** Opens a chat with someone: a square with only an icon in it. */
export function MessageButton({ className, ...props }: ButtonProps) {
  return (
    <Button
      type="button"
      aria-label="მიწერა"
      title="მიწერა"
      className={cn("w-10 px-0", className)}
      {...props}
    >
      {/* While it opens, the button shows its spinner instead. */}
      {!props.isLoading && <MessageCircle size={20} />}
    </Button>
  );
}
