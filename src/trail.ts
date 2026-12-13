/** Pieces of the way of a particle: 30 pieces, so 31 keyframes per flow. */
export const PIECES = 30;

/** Point of the cubic `c` = [x0, y0, x1, y1, x2, y2, x3, y3] at parameter t. */
export function cubicAt(c: number[], t: number): [number, number] {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const d = 3 * u * t * t;
  const e = t * t * t;
  return [a * c[0] + b * c[2] + d * c[4] + e * c[6], a * c[1] + b * c[3] + d * c[5] + e * c[7]];
}

/**
 * Points along the cubic `c`, relative to its start and the same distance apart along
 * the curve, so a dot moving through them at a steady pace keeps a constant speed, also
 * where the curve is steep. Returns [x0, y0, x1, y1, ...] with `pieces` + 1 points.
 */
export function trail(c: number[], pieces = PIECES): number[] {
  const FINE = 240;
  const xs = new Float64Array(FINE + 1);
  const ys = new Float64Array(FINE + 1);
  const run = new Float64Array(FINE + 1);
  for (let i = 0; i <= FINE; i++) {
    const [x, y] = cubicAt(c, i / FINE);
    xs[i] = x;
    ys[i] = y;
    if (i) run[i] = run[i - 1] + Math.hypot(x - xs[i - 1], y - ys[i - 1]);
  }
  const out: number[] = [];
  let j = 1;
  for (let k = 0; k <= pieces; k++) {
    const want = (run[FINE] * k) / pieces;
    while (j < FINE && run[j] < want) j++;
    const span = run[j] - run[j - 1];
    const f = span > 0 ? (want - run[j - 1]) / span : 0;
    out.push(
      xs[j - 1] + (xs[j] - xs[j - 1]) * f - c[0],
      ys[j - 1] + (ys[j] - ys[j - 1]) * f - c[1],
    );
  }
  return out;
}

const px = (value: number) => Math.round(value * 100) / 100;

/**
 * Keyframes that carry a dot through the points of `trail` with one transform
 * animation, in absolute px (no custom properties, which some browsers do not animate
 * inside keyframes). The dot fades in and out over the first and last tenth of the way.
 */
export function keyframes(name: string, points: number[]): string {
  const pieces = points.length / 2 - 1;
  const fade = Math.round(pieces / 10);
  let frames = '';
  for (let i = 0; i <= pieces; i++) {
    const edge = Math.min(i, pieces - i);
    frames +=
      `${px((i * 100) / pieces)}%{transform:translate(${px(points[2 * i])}px,${px(points[2 * i + 1])}px)` +
      (edge === 0 ? ';opacity:0' : edge === fade ? ';opacity:1' : '') +
      '}';
  }
  return `@keyframes ${name}{${frames}}`;
}
