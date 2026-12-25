"use client";

import { useOpenChat } from "@/hooks/messaging/useOpenChat";

/** Opens the chat with the seller. */
export function ContactSellerButton({ sellerId }: { sellerId: string }) {
  const { openChatWith, opening, error } = useOpenChat();

  return (
    <>
      <button
        type="button"
        onClick={() => openChatWith(sellerId)}
        disabled={opening}
        className="w-full py-4 bg-primary hover:bg-primary-hover text-primary-foreground font-bold rounded-xl transition-all active:scale-95 shadow-lg shadow-accent/20 disabled:opacity-60"
      >
        მიწერე გამყიდველს
      </button>
      {error && <p className="mt-2 text-sm text-error">{error}</p>}
    </>
  );
}
