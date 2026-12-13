import { describe, expect, it } from 'vitest';
import { normalize } from '../src/config';
import { compute } from '../src/model';
import { RowBuilder, rowPower, rowsKey } from '../src/rows';
import { StableSorter } from '../src/sorter';
import type { CardConfig, Val } from '../src/types';

const config = (count: number, extra: Partial<CardConfig> = {}): CardConfig => ({
  type: 'custom:powerweave-card',
  sources: [{ type: 'grid', entity: 'grid' }],
  consumers: Array.from({ length: count }, (_, i) => ({ entity: 'c' + i })),
  ...extra,
});
const values = (powers: number[], grid: number): Val => {
  const map: Record<string, number> = { grid };
  powers.forEach((p, i) => (map['c' + i] = p));
  return (id) => (id !== undefined && id in map ? map[id] : NaN);
};
const ids = (rows: { id: string }[]) => rows.map((r) => r.id);

describe('StableSorter', () => {
  it('sorts by power the first time', () => {
    const sorter = new StableSorter();
    const power: Record<string, number> = { a: 10, b: 300, c: 50 };
    sorter.update(['a', 'b', 'c'], (id) => power[id], 0);
    expect(sorter.order).toEqual(['b', 'c', 'a']);
  });

  it('only reorders after a large difference has lasted long enough', () => {
    const sorter = new StableSorter(0.15, 10000);
    const power: Record<string, number> = { a: 100, b: 90 };
    const run = (now: number) => sorter.update(['a', 'b'], (id) => power[id], now);
    run(0);
    expect(sorter.order).toEqual(['a', 'b']);

    power.b = 110; // 9 % more: inside the hysteresis band
    expect(run(1000)).toBe(false);
    expect(run(30000)).toBe(false);
    expect(sorter.order).toEqual(['a', 'b']);

    power.b = 200; // clearly bigger, but not for long enough yet
    expect(run(31000)).toBe(false);
    expect(run(40000)).toBe(false);
    expect(run(41000)).toBe(true);
    expect(sorter.order).toEqual(['b', 'a']);
  });

  it('restarts the wait when the difference goes away', () => {
    const sorter = new StableSorter(0.15, 10000);
    const power: Record<string, number> = { a: 100, b: 90 };
    const run = (now: number) => sorter.update(['a', 'b'], (id) => power[id], now);
    run(0);
    power.b = 200;
    run(1000);
    power.b = 90;
    run(6000);
    power.b = 200;
    expect(run(12000)).toBe(false);
    expect(run(21999)).toBe(false);
    expect(run(22000)).toBe(true);
  });

  it('ignores tiny absolute differences', () => {
    const sorter = new StableSorter(0.15, 0);
    const power: Record<string, number> = { a: 1, b: 0 };
    sorter.update(['a', 'b'], (id) => power[id], 0);
    power.b = 4;
    expect(sorter.update(['a', 'b'], (id) => power[id], 1)).toBe(false);
  });
});

describe('RowBuilder', () => {
  it('folds everything beyond max_visible into "Others"', () => {
    const cfg = normalize(config(12));
    const powers = Array.from({ length: 12 }, (_, i) => 100 + i * 10);
    const model = compute(cfg, values(powers, 3000));
    const rows = new RowBuilder(cfg).build(model, {}, 0);
    expect(rows.filter((r) => r.kind === 'c')).toHaveLength(8);
    expect(rows[0].id).toBe('c11');
    const others = rows.find((r) => r.kind === 'o')!;
    expect(others.members).toHaveLength(4);
    expect(rowPower(others, model)).toBe(100 + 110 + 120 + 130);
    expect(rowsKey(rows)).toContain('o4');
  });

  it('folds consumers under min_power and shows a single leftover directly', () => {
    const cfg = normalize(config(4, { min_power: 50 }));
    const builder = new RowBuilder(cfg);
    let model = compute(cfg, values([500, 20, 10, 300], 1000));
    expect(ids(builder.build(model, {}, 0))).toEqual(['c0', 'c3', 'o', 'u']);
    model = compute(cfg, values([500, 20, 80, 300], 1000));
    expect(ids(new RowBuilder(cfg).build(model, {}, 0))).toEqual(['c0', 'c3', 'c2', 'c1', 'u']);
  });

  it('expands "Others" in place when it is open', () => {
    const cfg = normalize(config(4, { max_visible: 2, show_untracked: false }));
    const model = compute(cfg, values([400, 300, 200, 100], 1000));
    const rows = new RowBuilder(cfg).build(model, { o: true }, 0);
    expect(ids(rows)).toEqual(['c0', 'c1', 'o', 'c2', 'c3']);
    expect(rows[2].head).toBe(true);
    expect(rows[3].child).toBe(true);
  });

  it('shows untracked only above its threshold, with hysteresis', () => {
    const cfg = normalize(config(1, { untracked_min_power: 100 }));
    const builder = new RowBuilder(cfg);
    const run = (grid: number) =>
      ids(builder.build(compute(cfg, values([500], grid)), {}, 0)).includes('u');
    expect(run(560)).toBe(false);
    expect(run(620)).toBe(true);
    expect(run(560)).toBe(true); // stays until it drops under half the threshold
    expect(run(540)).toBe(false);
    const hidden = normalize(config(1, { show_untracked: false }));
    expect(ids(new RowBuilder(hidden).build(compute(hidden, values([500], 900)), {}, 0))).toEqual([
      'c0',
    ]);
  });

  it('collapses and expands groups', () => {
    const cfg = normalize(
      config(4, {
        show_untracked: false,
        groups: [{ id: 'rooms', name: 'Rooms', collapsed: true }],
        consumers: [
          { entity: 'c0' },
          { entity: 'c1', group: 'rooms' },
          { entity: 'c2', group: 'rooms' },
          { entity: 'c3' },
        ],
      }),
    );
    const model = compute(cfg, values([50, 200, 300, 100], 1000));
    const closed = new RowBuilder(cfg).build(model, {}, 0);
    expect(ids(closed)).toEqual(['g0', 'c3', 'c0']);
    expect(rowPower(closed[0], model)).toBe(500);
    const open = new RowBuilder(cfg).build(model, { g0: true }, 0);
    expect(ids(open)).toEqual(['g0', 'c2', 'c1', 'c3', 'c0']);
    expect(open[0].head).toBe(true);
    expect(open[1].child).toBe(true);
  });

  it('keeps the configured order when sorting is off', () => {
    const cfg = normalize(config(3, { sort_by_power: false, show_untracked: false }));
    const model = compute(cfg, values([10, 300, 200], 1000));
    expect(ids(new RowBuilder(cfg).build(model, {}, 0))).toEqual(['c0', 'c1', 'c2']);
  });
});
