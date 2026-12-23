import type { SelectOption } from "@/components/ui/Select";

const options = (labels: Record<string, string>): SelectOption[] =>
  Object.entries(labels).map(([value, label]) => ({ value, label }));

export const PAINT = options({
  ORIGINAL: "ქარხნული",
  REPAINTED: "გადაღებილი",
  MINOR_SCRATCHES: "მცირე ნაკაწრები",
  MAJOR_SCRATCHES: "ღრმა ნაკაწრები",
  DAMAGED: "დაზიანებული",
});

export const GLASS = options({
  ORIGINAL: "ქარხნული",
  REPLACED: "შეცვლილი",
  CRACKED: "გაბზარული",
});

export const SUSPENSION = options({
  SOLID: "გამართული",
  NOISES: "ხმაურობს",
  NEEDS_REPAIR: "შესაკეთებელი",
});

export const EXHAUST = options({
  CLEAN: "სუფთა",
  RUSTY: "დაჟანგული",
  LEAKING: "უშვებს",
});

export const INTERIOR = options({
  EXCELLENT: "იდეალური",
  GOOD: "კარგი",
  STAINED: "ლაქებიანი",
});

export const OIL = options({
  CLEAN: "სუფთა",
  DARK: "მუქი",
  NEEDS_CHANGE: "შესაცვლელი",
  LOW: "აკლია",
  LEAKING: "ჟონავს",
});

export const COOLANT = options({
  CLEAR: "სუფთა",
  MIXED_WITH_OIL: "ზეთი ურევია",
});

export const TRANSMISSION = options({
  SMOOTH: "რბილად რთავს",
  JERKY: "ხტუნავს",
  SLIPPING: "ბუქსაობს",
  ROUGH: "უხეშად რთავს",
});

export const BRAKES = options({
  RESPONSIVE: "გამართული",
  SOFT: "რბილი პედალი",
  VIBRATING: "ვიბრირებს",
});
