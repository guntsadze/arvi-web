/** Where a gear is, in percent of the box. */
export interface Place {
  x: number;
  y: number;
}

export const TOP = 31;
export const BOTTOM = 69;
export const NEUTRAL: Place = { x: 50, y: 50 };

export const columnX = (column: number, columns: number) =>
  ((column + 0.5) / columns) * 100;

/** The gears go down each column: the first two are above one another. */
export const placeOf = (index: number, columns: number): Place => ({
  x: columnX(Math.floor(index / 2), columns),
  y: index % 2 ? BOTTOM : TOP,
});
