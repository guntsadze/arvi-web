import { format, isToday, isYesterday } from "date-fns";
import { ka } from "date-fns/locale";
import { fullNameOf } from "@/lib/personName";
import type { Conversation } from "@/types/messaging.types";

/** The other person in the chat; the API leaves the viewer out. */
export const partnerOf = (chat: Conversation) => chat.participants[0]?.user;

/** The last message; the viewer's own one starts with "შენ:". */
export function lastMessageText({ messages, participants }: Conversation) {
  const last = messages?.[0];
  if (!last) return "";
  const isTheirs = participants.some(({ userId }) => userId === last.senderId);
  return isTheirs ? last.content : `შენ: ${last.content}`;
}

/** "17:34" today, "გუშინ", then "21 დეკ". */
export function lastMessageTime({ messages }: Conversation) {
  if (!messages?.[0]) return "";
  const date = new Date(messages[0].createdAt);
  if (isToday(date)) return format(date, "HH:mm");
  if (isYesterday(date)) return "გუშინ";
  return format(date, "d MMM", { locale: ka });
}

export function matchesSearch(chat: Conversation, query: string) {
  const partner = partnerOf(chat);
  if (!partner) return false;
  const text = `${fullNameOf(partner)} ${partner.username} ${chat.messages?.[0]?.content ?? ""}`;
  return text.toLowerCase().includes(query.trim().toLowerCase());
}
