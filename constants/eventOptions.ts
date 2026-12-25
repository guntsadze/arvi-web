import type { SelectOption } from "@/components/ui/Select";
import type { EventType } from "@/types/event.types";

export const EVENT_TYPES: SelectOption<EventType>[] = [
  { value: "MEET", label: "შეხვედრა" },
  { value: "CAR_SHOW", label: "გამოფენა" },
  { value: "RACE", label: "რბოლა" },
  { value: "CRUISE", label: "გასვლა" },
  { value: "WORKSHOP", label: "ვორქშოფი" },
  { value: "OTHER", label: "სხვა" },
];

export const CITIES = [
  "თბილისი",
  "ბათუმი",
  "ქუთაისი",
  "რუსთავი",
  "გორი",
  "ზუგდიდი",
  "ფოთი",
  "ქობულეთი",
  "ხაშური",
  "სამტრედია",
  "სენაკი",
  "ზესტაფონი",
  "მარნეული",
  "თელავი",
  "ახალციხე",
  "ოზურგეთი",
  "კასპი",
  "ჭიათურა",
  "წყალტუბო",
  "საგარეჯო",
  "გარდაბანი",
  "ბორჯომი",
  "ბაკურიანი",
  "გუდაური",
  "სტეფანწმინდა",
  "მცხეთა",
  "სიღნაღი",
  "ამბროლაური",
  "მესტია",
] as const;
