import { describe, expect, it } from 'vitest';
import { layout, type Box } from '../src/layout';

const rows = (count: number) =>
  Array.from({ length: count }, () => ({ head: false, child: false }));
const overlaps = (a: Box, b: Box) =>
  a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

function expectNoOverlap(boxes: Box[]) {
  for (let i = 0; i < boxes.length; i++)
    for (let j = i + 1; j < boxes.length; j++)
      expect(overlaps(boxes[i], boxes[j]), `boxes ${i} and ${j}`).toBe(false);
}

describe('layout', () => {
  for (const count of [0, 1, 8, 40]) {
    it(`places ${count} consumers without overlaps`, () => {
      const result = layout(600, 3, rows(count), false);
      const home: Box = {
        x: result.hx - result.r,
        y: result.hy - result.r,
        w: 2 * result.r,
        h: 2 * result.r,
        d: '',
      };
      expectNoOverlap([...result.src, home, ...result.rows]);
      for (const box of [...result.src, ...result.rows]) {
        expect(box.y).toBeGreaterThanOrEqual(0);
        expect(box.y + box.h).toBeLessThanOrEqual(result.h);
        expect(box.x + box.w).toBeLessThanOrEqual(result.w + 0.01);
      }
      expect(result.rows.every((box) => box.d.startsWith('M'))).toBe(true);
    });
  }

  it('grows with the number of rows', () => {
    expect(layout(600, 3, rows(40), false).h).toBeGreaterThan(layout(600, 3, rows(8), false).h);
  });

  it('stacks everything vertically in compact mode', () => {
    const result = layout(360, 3, rows(40), true);
    expect(result.compact).toBe(true);
    expectNoOverlap([...result.src, ...result.rows]);
    const lowestSource = Math.max(...result.src.map((box) => box.y + box.h));
    expect(result.hy - result.r).toBeGreaterThanOrEqual(lowestSource);
    expect(result.rows[0].y).toBeGreaterThanOrEqual(result.hy + result.r);
    expect(result.rows.every((box) => box.x + box.w <= 360)).toBe(true);
  });

  it('gives open headers no flow', () => {
    const result = layout(
      600,
      1,
      [
        { head: true, child: false },
        { head: false, child: true },
      ],
      false,
    );
    expect(result.rows[0].d).toBe('');
    expect(result.rows[1].d).not.toBe('');
    expect(result.rows[1].x).toBeGreaterThan(result.rows[0].x);
  });
});
