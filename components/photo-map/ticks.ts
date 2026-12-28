const ROUND_STEPS = [1, 2, 5, 10];

/** The smallest round step that gives at most `most` marks. */
function roundStep(length: number, most: number) {
  const power = 10 ** Math.floor(Math.log10(length / most));
  const step = ROUND_STEPS.find((s) => length / (s * power) <= most) ?? 10;
  return step * power;
}

function evenTicks(from: number, to: number, step: number) {
  const first = Math.ceil(from / step);
  const count = Math.floor(to / step) - first + 1;
  return Array.from(
    { length: Math.max(0, count) },
    (_, i) => (first + i) * step,
  );
}

/** At most `most` marks at round numbers, and no closer than `smallest`. */
export const roundTicks = (
  [from, to]: [number, number],
  most: number,
  smallest = 1,
) => evenTicks(from, to, Math.max(smallest, roundStep(to - from, most)));

/** 1, 2, 5, 10, 20… over a wide range, even steps over a narrow one. */
export function priceTicks([from, to]: [number, number], most: number) {
  if (to / from < 5) return evenTicks(from, to, roundStep(to - from, most));

  const ticks: number[] = [];
  for (
    let power = 10 ** Math.floor(Math.log10(from));
    power <= to;
    power *= 10
  ) {
    ticks.push(...[1, 2, 5].map((digit) => digit * power));
  }
  const inRange = ticks.filter((tick) => tick >= from && tick <= to);
  const every = Math.ceil(inRange.length / most);
  return inRange.filter((_, index) => index % every === 0);
}
