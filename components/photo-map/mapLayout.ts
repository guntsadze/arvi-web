export interface MapSize {
  width: number;
  height: number;
}

export interface Point {
  x: number;
  y: number;
}

/** A line across the map with what is written on it. */
export interface Tick {
  at: number;
  label: string;
}

/** Where everything is on a map of one size, in pixels. */
export interface MapLayout<T> {
  place: (item: T) => Point;
  xTicks: Tick[];
  yTicks: Tick[];
}

export type LayoutFor<T> = (size: MapSize) => MapLayout<T>;

/** Room around the photos: one axis is written on the left, the other below. */
export const EDGE = { left: 100, right: 44, top: 32, bottom: 48 };

/** The pixel at a part of the way from left to right, from 0 to 1. */
export const across = (part: number, { width }: MapSize) =>
  EDGE.left + part * (width - EDGE.left - EDGE.right);

/** The pixel at a part of the way from the bottom up, from 0 to 1. */
export const upwards = (part: number, { height }: MapSize) =>
  EDGE.top + (1 - part) * (height - EDGE.top - EDGE.bottom);
