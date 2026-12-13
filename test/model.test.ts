import { describe, expect, it } from 'vitest';
import { normalize } from '../src/config';
import { attribute, compute, sourcePower } from '../src/model';
import type { CardConfig, Val } from '../src/types';

const val =
  (values: Record<string, number>): Val =>
  (id) =>
    id !== undefined && id in values ? values[id] : NaN;

const base: CardConfig = {
  type: 'custom:powerweave-card',
  sources: [
    { type: 'solar', entity: 'pv1' },
    { type: 'solar', entity: 'pv2' },
    { type: 'grid', entity: 'grid' },
  ],
  consumers: [{ entity: 'heater', solar_first: true }, { entity: 'ev' }, { entity: 'pool' }],
};

describe('grid and battery sign', () => {
  it('treats a signed grid sensor as import when positive', () => {
    expect(sourcePower({ type: 'grid', entity: 'g' }, val({ g: 400 }))).toBe(400);
    expect(sourcePower({ type: 'grid', entity: 'g' }, val({ g: -1100 }))).toBe(-1100);
    expect(sourcePower({ type: 'grid', entity: 'g', invert: true }, val({ g: -1100 }))).toBe(1100);
  });

  it('combines separate import and export sensors', () => {
    const grid = { type: 'grid' as const, import_entity: 'in', export_entity: 'out' };
    expect(sourcePower(grid, val({ in: 0, out: 900 }))).toBe(-900);
    expect(sourcePower(grid, val({ in: 350, out: 0 }))).toBe(350);
  });

  it('handles battery direction and split sensors', () => {
    expect(sourcePower({ type: 'battery', entity: 'b' }, val({ b: -500 }))).toBe(-500);
    const split = { type: 'battery' as const, discharge_entity: 'd', charge_entity: 'c' };
    expect(sourcePower(split, val({ d: 0, c: 700 }))).toBe(-700);
  });

  it('never lets solar go negative', () => {
    expect(sourcePower({ type: 'solar', entity: 's' }, val({ s: -12 }))).toBe(0);
  });
});

describe('compute', () => {
  it('derives home from the balance of sources when there is no home entity', () => {
    const model = compute(
      normalize(base),
      val({ pv1: 2000, pv2: 1000, grid: -800, heater: 1500, ev: 0, pool: 400 }),
    );
    expect(model.home).toBe(2200);
    expect(model.exp).toBe(800);
    expect(model.imp).toBe(0);
    expect(model.tracked).toBe(1900);
    expect(model.untracked).toBe(300);
  });

  it('prefers the home entity and falls back when it is unavailable', () => {
    const cfg = normalize({ ...base, home: { entity: 'home' } });
    expect(compute(cfg, val({ pv1: 1000, pv2: 0, grid: 500, home: 1450 })).home).toBe(1450);
    expect(compute(cfg, val({ pv1: 1000, pv2: 0, grid: 500 })).home).toBe(1500);
  });

  it('clamps untracked at zero', () => {
    const cfg = normalize({ ...base, home: { entity: 'home' } });
    const model = compute(
      cfg,
      val({ pv1: 0, pv2: 0, grid: 500, home: 500, heater: 400, ev: 300, pool: 0 }),
    );
    expect(model.untracked).toBe(0);
  });

  it('keeps unavailable consumers as NaN without breaking the totals', () => {
    const model = compute(normalize(base), val({ pv1: 1000, pv2: 0, grid: 0, ev: 300, pool: 200 }));
    expect(model.cons[0]).toBeNaN();
    expect(model.tracked).toBe(500);
    expect(model.home).toBe(1000);
  });

  it('reports self-sufficiency from solar and battery', () => {
    const model = compute(
      normalize(base),
      val({ pv1: 600, pv2: 200, grid: 200, heater: 0, ev: 0, pool: 0 }),
    );
    expect(model.self).toBeCloseTo(0.8);
    expect(model.solarRest).toBeCloseTo(0.8);
  });
});

describe('origin tracking', () => {
  const solar = [true, true, false];

  it('gives every consumer the supply mix in proportional mode', () => {
    const mix = attribute([600, 200, 200], solar, 1000, 500, false);
    expect(mix.rest).toEqual([0.6, 0.2, 0.2]);
    expect(mix.first).toBe(mix.rest);
    expect(mix.home).toBe(mix.rest);
  });

  it('lets "solar first" consumers absorb solar power first', () => {
    // 800 W of solar, 1200 W from the grid; a 600 W water heater is flagged.
    const mix = attribute([600, 200, 1200], solar, 2000, 600, true);
    expect(mix.first[0] + mix.first[1]).toBeCloseTo(1);
    expect(mix.first[0]).toBeCloseTo(0.75);
    // 200 W of solar is left for the other 1400 W of consumption.
    expect(mix.rest[0] + mix.rest[1]).toBeCloseTo(200 / 1400);
    expect(mix.rest[2]).toBeCloseTo(1200 / 1400);
    // The home as a whole still matches the real supply mix.
    expect(mix.home[2]).toBeCloseTo(0.6);
    expect(mix.home.reduce((a, b) => a + b, 0)).toBeCloseTo(1);
  });

  it('falls back to the remaining mix when solar cannot cover the flagged demand', () => {
    const mix = attribute([300, 0, 900], solar, 1200, 600, true);
    expect(mix.first[0]).toBeCloseTo(0.5);
    expect(mix.first[2]).toBeCloseTo(0.5);
    expect(mix.rest).toEqual([0, 0, 1]);
  });

  it('returns zeros when nothing is supplying power', () => {
    expect(attribute([0, 0, 0], solar, 0, 0, true).rest).toEqual([0, 0, 0]);
  });

  it('is selected by origin_model', () => {
    const values = val({ pv1: 600, pv2: 200, grid: 1200, heater: 600, ev: 1000, pool: 400 });
    const proportional = compute(normalize(base), values);
    const priority = compute(normalize({ ...base, origin_model: 'priority' }), values);
    expect(proportional.solarFirst).toBeCloseTo(0.4);
    expect(priority.solarFirst).toBeCloseTo(1);
    expect(priority.solarRest).toBeCloseTo(200 / 1400);
    expect(priority.self).toBeCloseTo(proportional.self);
  });
});
