/** Slots kept per consumer: one per minute for the last hour. */
export const SPARK = 60;

/**
 * Area of a sparkline as a CSS `clip-path` polygon of at most `SPARK` + 2 points, in
 * percentages of its box. It clips a pseudo-element of the row, so a sparkline adds
 * no node to the document. `at(i)` returns the value of slot i (0 = oldest); gaps
 * (NaN) are drawn as zero. Without data the whole box is clipped away.
 */
export function sparkClip(at: (i: number) => number): string {
  let max = 0;
  for (let i = 0; i < SPARK; i++) {
    const value = at(i);
    if (value > max) max = value;
  }
  if (max <= 0) return 'inset(100%)';
  let points = '0% 100%';
  for (let i = 0; i < SPARK; i++) {
    const value = at(i);
    const x = Math.round((i / (SPARK - 1)) * 1000) / 10;
    points += `,${x}% ${Math.round(100 - ((value > 0 ? value : 0) / max) * 90)}%`;
  }
  return `polygon(${points},100% 100%)`;
}
