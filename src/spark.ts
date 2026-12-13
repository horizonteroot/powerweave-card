/** Slots kept per consumer: one per minute for the last hour. */
export const SPARK = 60;

/**
 * Area path for a sparkline in a `SPARK` x 20 box. `at(i)` returns the value of
 * slot i (0 = oldest); gaps (NaN) are drawn as zero.
 */
export function sparkPath(at: (i: number) => number): string {
  let max = 0;
  for (let i = 0; i < SPARK; i++) {
    const value = at(i);
    if (value > max) max = value;
  }
  if (max <= 0) return '';
  let d = 'M0 20';
  for (let i = 0; i < SPARK; i++) {
    const value = at(i);
    d += `L${i} ${Math.round((20 - ((value > 0 ? value : 0) / max) * 18) * 10) / 10}`;
  }
  return d + `L${SPARK - 1} 20Z`;
}
