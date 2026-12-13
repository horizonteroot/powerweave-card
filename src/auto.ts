/** Performance level in effect: every effect, fewer particles, or no moving effects. */
export type Level = 'full' | 'reduced' | 'lite';

/** "auto" ignores this long after the card starts, then measures windows of frames. */
export const WARMUP = 10000;
export const WINDOW = 20000;
/** A window is cut into slices; a frame that took longer than this is a long frame. */
export const SLICES = 4;
export const LONG_FRAME = 50;
/** In "reduced", flows under this share of the largest total carry no particles. */
export const THIN = 0.1;

/**
 * Whether the long frames counted in each slice of a window are sustained stutter:
 * three long frames or more in at least three of the four slices. A single hiccup,
 * however bad, stays in one or two slices and does not count.
 */
export const sustained = (slices: number[]): boolean =>
  slices.filter((long) => long >= 3).length >= 3;

/**
 * The level after a measured window, and whether to measure another one. Stutter takes
 * full to reduced and reduced to lite. A smooth window ends the measuring, except on a
 * device that started in reduced on a hint alone (`rise`), which then tries full once.
 */
export function nextLevel(level: Level, stutter: boolean, rise: boolean): [Level, boolean] {
  if (stutter) return level === 'full' ? ['reduced', true] : ['lite', false];
  return level === 'reduced' && rise ? ['full', true] : [level, false];
}
