import { format, isToday, isYesterday } from "date-fns";
import { ka } from "date-fns/locale";

/** "17:34" today, "გუშინ", then "21 დეკ". */
export function shortTime(day: string | Date) {
  const date = new Date(day);
  if (isToday(date)) return format(date, "HH:mm");
  if (isYesterday(date)) return "გუშინ";
  return format(date, "d MMM", { locale: ka });
}
