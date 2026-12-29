/** Half the distance between the two wheels. */
const HALF_AXLE = 8;
const STEP = 8;
export const FADE_MS = 2600;

interface TrackPoint {
  x: number;
  y: number;
  /** Where the car looks: in a sharp turn it is late, and the tyres slide. */
  heading: number;
  width: number;
  darkness: number;
  /** The tyres have just come down, so nothing joins it to the point before. */
  isStart: boolean;
  madeAt: number;
}

/** The marks two tyres leave on the way of the mouse, in page coordinates. */
export class TyreTracks {
  private points: TrackPoint[] = [];
  private isLifted = true;

  lift() {
    this.isLifted = true;
  }

  moveTo(x: number, y: number, now: number) {
    const last = this.points.at(-1);
    if (this.isLifted || !last) {
      this.isLifted = false;
      const heading = last?.heading ?? 0;
      const mark = { width: 0, darkness: 0, isStart: true, madeAt: now };
      this.points.push({ x, y, heading, ...mark });
      return;
    }

    const distance = Math.hypot(x - last.x, y - last.y);
    if (distance < STEP) return;
    const way = Math.atan2(y - last.y, x - last.x);
    // The first piece has no turn before it.
    const turn = last.isStart ? 0 : shortestTurn(way - last.heading);
    const slide = Math.abs(turn);
    const mark = {
      heading: last.isStart ? way : last.heading + turn * 0.35,
      width: 2 + Math.min(4, slide * 5),
      darkness: Math.min(0.5, 0.14 + slide * 0.55),
      isStart: false,
      madeAt: now,
    };
    if (last.isStart) last.heading = way;

    // A fast mouse reports far apart: the way between is filled in.
    const pieces = Math.ceil(distance / STEP);
    for (let piece = 1; piece <= pieces; piece++) {
      const part = piece / pieces;
      this.points.push({
        x: last.x + (x - last.x) * part,
        y: last.y + (y - last.y) * part,
        ...mark,
      });
    }
  }

  /** Draws what has not faded yet. False once nothing is left. */
  draw(canvas: CanvasRenderingContext2D, now: number) {
    const firstSeen = this.points.findIndex((p) => now - p.madeAt < FADE_MS);
    this.points = firstSeen < 0 ? [] : this.points.slice(firstSeen);

    for (let i = 1; i < this.points.length; i++) {
      const from = this.points[i - 1];
      const to = this.points[i];
      if (to.isStart) continue;
      canvas.globalAlpha = to.darkness * (1 - (now - to.madeAt) / FADE_MS);
      canvas.lineWidth = to.width;
      for (const side of [-HALF_AXLE, HALF_AXLE]) {
        canvas.beginPath();
        canvas.moveTo(...wheelOf(from, side));
        canvas.lineTo(...wheelOf(to, side));
        canvas.stroke();
      }
    }
    return this.points.length > 0;
  }
}

const wheelOf = ({ x, y, heading }: TrackPoint, side: number) =>
  [x - Math.sin(heading) * side, y + Math.cos(heading) * side] as const;

const shortestTurn = (angle: number) =>
  Math.atan2(Math.sin(angle), Math.cos(angle));
