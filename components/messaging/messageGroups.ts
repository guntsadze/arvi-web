import {
  differenceInMinutes,
  format,
  isSameDay,
  isToday,
  isYesterday,
} from "date-fns";
import { ka } from "date-fns/locale";
import type { ChatMessage } from "@/types/messaging.types";

/** Messages one person sent one after another. */
export interface MessageGroup {
  key: string;
  senderId: string;
  /** Set on the first group of a day. */
  day?: string;
  messages: ChatMessage[];
}

const LONGEST_PAUSE_MINUTES = 10;

export function groupMessages(messages: ChatMessage[]) {
  const groups: MessageGroup[] = [];
  let previous: ChatMessage | undefined;

  for (const message of messages) {
    if (previous && belongTogether(previous, message)) {
      groups[groups.length - 1].messages.push(message);
    } else {
      groups.push({
        key: message.clientSideId ?? message.id,
        senderId: message.senderId,
        day: isNewDay(previous, message) ? dayName(message) : undefined,
        messages: [message],
      });
    }
    previous = message;
  }
  return groups;
}

const belongTogether = (a: ChatMessage, b: ChatMessage) =>
  a.senderId === b.senderId &&
  !isNewDay(a, b) &&
  differenceInMinutes(b.createdAt, a.createdAt) < LONGEST_PAUSE_MINUTES;

const isNewDay = (previous: ChatMessage | undefined, message: ChatMessage) =>
  !previous || !isSameDay(previous.createdAt, message.createdAt);

function dayName({ createdAt }: ChatMessage) {
  if (isToday(createdAt)) return "დღეს";
  if (isYesterday(createdAt)) return "გუშინ";
  return format(createdAt, "d MMMM", { locale: ka });
}
