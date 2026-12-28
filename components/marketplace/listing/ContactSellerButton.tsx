import { Button } from "@/components/ui/Button";
import { useOpenChat } from "@/hooks/messaging/useOpenChat";

/** Opens the chat with the seller. */
export function ContactSellerButton({ sellerId }: { sellerId: string }) {
  const { openChatWith, opening, error } = useOpenChat();

  return (
    <>
      <Button
        size="lg"
        className="w-full"
        isLoading={opening}
        onClick={() => openChatWith(sellerId)}
      >
        მიწერე გამყიდველს
      </Button>
      {error && <p className="text-sm text-error">{error}</p>}
    </>
  );
}
