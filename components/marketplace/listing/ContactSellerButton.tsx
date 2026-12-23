"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { messagingService } from "@/services/messaging.service";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";

/** Opens the chat with the seller. */
export function ContactSellerButton({ sellerId }: { sellerId: string }) {
  const router = useRouter();
  const [opening, setOpening] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openChat = async () => {
    setOpening(true);
    setError(null);
    try {
      const chat = await messagingService.getOrCreateConversation(sellerId);
      router.push(`/messages?id=${chat.id}`);
    } catch (err) {
      setError(getApiErrorMessage(err, "ჩატი ვერ გაიხსნა"));
      setOpening(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={openChat}
        disabled={opening}
        className="w-full py-4 bg-primary hover:bg-primary-hover text-primary-foreground font-bold rounded-xl transition-all active:scale-95 shadow-lg shadow-accent/20 disabled:opacity-60"
      >
        მიწერე გამყიდველს
      </button>
      {error && <p className="mt-2 text-sm text-error">{error}</p>}
    </>
  );
}
