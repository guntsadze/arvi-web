interface FloorShape {
  width: number;
  /** How many tiles there are on each side of the middle. */
  half: number;
  /** How wide a tile is at the far edge of the floor and at the near one. */
  farWidth: number;
  nearWidth: number;
  /** Where the rows meet, from the far edge to the near one. */
  rows: number[];
}

/** A tiled floor seen in perspective, as the outlines of its tiles. */
export function floorTiles(shape: FloorShape) {
  const { width, half, farWidth, nearWidth, rows } = shape;
  const depth = rows[rows.length - 1];

  /** The left side of a column at some depth. */
  const sideAt = (column: number, y: number) =>
    width / 2 + column * (farWidth + ((nearWidth - farWidth) * y) / depth);

  const columns = Array.from({ length: half * 2 }, (_, i) => i - half);
  const tiles = rows.slice(1).flatMap((near, row) => {
    const far = rows[row];
    return columns.map(
      (i) =>
        `M${sideAt(i, far)} ${far}H${sideAt(i + 1, far)}L${sideAt(i + 1, near)} ${near}H${sideAt(i, near)}Z`,
    );
  });
  return { width, depth, tiles };
}
