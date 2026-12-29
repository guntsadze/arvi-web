import { formatNumber } from "@/lib/formatNumber";

/** What a map shows about one thing. Each map makes these from its own data. */
export interface MapItem {
  id: string;
  /** Its own page, for a new tab. */
  href: string;
  title: string;
  /** The lines under the title when the mouse is over it. */
  facts: string;
  /** The line that stands out. */
  note?: string;
  photoUrl?: string;
  bodyType?: string | null;
}

interface CarWithPhotos {
  bodyType?: string | null;
  coverPhoto?: { url: string } | null;
  photos?: { url: string }[];
}

export const carPicture = (car?: CarWithPhotos | null) => ({
  photoUrl: (car?.coverPhoto ?? car?.photos?.[0])?.url,
  bodyType: car?.bodyType,
});

/** "2015 · 90,000 კმ", without whatever is unknown. */
export const joinFacts = (facts: (string | number | null | undefined)[]) =>
  facts.filter((fact) => fact != null && fact !== "").join(" · ");

export const kilometres = (mileage?: number | null) =>
  mileage == null ? null : `${formatNumber(mileage)} კმ`;
