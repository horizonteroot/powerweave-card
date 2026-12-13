import { describe, expect, it } from 'vitest';
import { normalize } from '../src/config';
import { resample } from '../src/lazy/data';
import { line, stripes } from '../src/lazy/timemachine';
import { localize } from '../src/localize';
import { costRate, dayKey, price, step, type Money } from '../src/money';
import { sunAt } from '../src/sky';
import { SPARK, sparkClip } from '../src/spark';
import en from '../src/translations/en.json';
import es from '../src/translations/es.json';
import editorEn from '../src/translations/editor/en.json';
import editorEs from '../src/translations/editor/es.json';
import { VERSION } from '../src/version';
import pkg from '../package.json';

const at = (h: number, m = 0, day = 13) => new Date(2026, 11, day, h, m).getTime();

describe('config', () => {
  it('fills defaults and lists the entities in use', () => {
    const cfg = normalize({
      type: 'custom:powerweave-card',
      sources: [{ type: 'grid', import_entity: 'sensor.in', export_entity: 'sensor.out' }],
      consumers: [{ entity: 'sensor.a', secondary_entity: 'sensor.t', group: 'g' }],
      groups: [{ id: 'g' }],
      price_entity: 'sensor.price',
    });
    expect(cfg.max_visible).toBe(8);
    expect(cfg.update_interval).toBe(500);
    expect(cfg.history).toEqual(['sensor.in', 'sensor.out', 'sensor.a']);
    expect(cfg.entities).toEqual(
      expect.arrayContaining(['sensor.t', 'sensor.price', 'sun.sun', 'sensor.in']),
    );
    expect(cfg.groupOf).toEqual([0]);
  });

  it('rejects broken configurations', () => {
    expect(() => normalize({ type: 'x', sources: {} as never })).toThrow(/list/);
    expect(() => normalize({ type: 'x', sources: [{ type: 'wind' as never }] })).toThrow(/wind/);
  });
});

describe('translations', () => {
  it('has the same keys in English and Spanish', () => {
    expect(Object.keys(es).sort()).toEqual(Object.keys(en).sort());
    expect(Object.keys(editorEs).sort()).toEqual(Object.keys(editorEn).sort());
  });

  it('falls back to English', () => {
    expect(localize('es', 'untracked')).toBe('Sin medir');
    expect(localize('es-419', 'others', 3)).toBe('Otros (3)');
    expect(localize('de', 'others', 3)).toBe('Others (3)');
    expect(localize(undefined, 'missing-key')).toBe('missing-key');
  });

  it('documents every editor option with a label', () => {
    const labels = Object.keys(editorEn);
    for (const key of labels.filter((k) => k.startsWith('h.')))
      expect(labels).toContain('l.' + key.slice(2));
  });
});

describe('version', () => {
  it('matches package.json', () => {
    expect(VERSION).toBe(pkg.version);
  });
});

describe('sky', () => {
  // sun.sun late in the morning: next rising is tomorrow, next setting is today.
  const rising = at(8, 12, 14);
  const setting = at(17, 46);

  it('places the sun between sunrise and sunset', () => {
    const noon = sunAt(at(12, 59), rising, setting);
    expect(noon.night).toBe(false);
    expect(noon.t).toBeCloseTo(0.5, 2);
    expect(new Date(noon.rise).getHours()).toBe(8);
    expect(new Date(noon.rise).getDate()).toBe(13);
    expect(sunAt(at(8, 12), rising, setting).t).toBeCloseTo(0);
  });

  it('switches to night before sunrise and after sunset', () => {
    const evening = sunAt(at(21), rising, setting);
    expect(evening.night).toBe(true);
    expect(evening.t).toBeGreaterThan(0);
    expect(evening.t).toBeLessThan(0.5);
    const early = sunAt(at(6), rising, setting);
    expect(early.night).toBe(true);
    expect(early.t).toBeGreaterThan(0.5);
  });
});

describe('sparkline', () => {
  it('clips an area scaled to the largest value, in at most 62 points', () => {
    const clip = sparkClip((i) => (i === 10 ? 200 : 100));
    expect(clip.startsWith('polygon(0% 100%,0% 55%')).toBe(true);
    expect(clip).toContain(',16.9% 10%');
    expect(clip.endsWith(',100% 100%)')).toBe(true);
    expect(clip.split(',')).toHaveLength(SPARK + 2);
  });

  it('clips everything away without data and treats gaps as zero', () => {
    expect(sparkClip(() => NaN)).toBe('inset(100%)');
    expect(sparkClip((i) => (i < 5 ? NaN : 50))).toContain(',6.8% 100%,8.5% 10%');
  });
});

describe('money', () => {
  it('reads prices per kWh and per MWh', () => {
    expect(price({ state: '0.142', attributes: { unit_of_measurement: '€/kWh' } })).toBeCloseTo(
      0.142,
    );
    expect(price({ state: '142', attributes: { unit_of_measurement: 'EUR/MWh' } })).toBeCloseTo(
      0.142,
    );
    expect(price(undefined)).toBeNaN();
  });

  it('computes the cost per hour from import and export', () => {
    expect(costRate(2000, 0, 0.15, 0.05)).toBeCloseTo(0.3);
    expect(costRate(0, 1000, 0.15, 0.05)).toBeCloseTo(-0.05);
    expect(costRate(1000, 0, 0.15, NaN)).toBeCloseTo(0.15);
  });

  it('integrates savings and asks for a rebuild after a gap or a new day', () => {
    const money: Money = { day: '', saved: 0, t: 0 };
    expect(step(money, at(10), 2000, 0.2)).toBe(false); // first run of the day
    expect(money.day).toBe(dayKey(at(10)));
    expect(step(money, at(10, 30), 2000, 0.2)).toBe(false); // 30 min gap: too long
    expect(money.saved).toBe(0);
    expect(step(money, at(10, 36), 2000, 0.2)).toBe(true);
    expect(money.saved).toBeCloseTo(2 * 0.2 * 0.1);
    expect(step(money, at(0, 1, 14), 2000, 0.2)).toBe(false);
    expect(money.saved).toBe(0);
  });
});

describe('time machine data', () => {
  it('places 5-minute statistics into day slots', () => {
    const start = at(0);
    const slots = new Float32Array(288).fill(NaN);
    resample(
      [
        { start: start + 300000, mean: 120 },
        { start: new Date(start + 600000).toISOString(), mean: 240 },
        { start: start + 900000, mean: null },
        { start: start - 300000, mean: 999 },
      ],
      start,
      slots,
    );
    expect(slots[0]).toBeNaN();
    expect(slots[1]).toBe(120);
    expect(slots[2]).toBe(240);
    expect(slots[3]).toBeNaN();
  });

  it('builds hard-edged stripes for the dominant source', () => {
    const css = stripes([...Array(144).fill(1), ...Array(72).fill(0)], ['gold', 'blue']);
    expect(css).toBe(
      'linear-gradient(90deg,blue 0.00% 50.00%,gold 50.00% 75.00%,transparent 75.00% 100.00%)',
    );
  });

  it('draws a line that skips missing slots', () => {
    expect(line([0, 50, NaN, 100], 100)).toBe('M0.5 96.0L1.5 52.0M3.5 8.0');
    expect(line([1, 2], 0)).toBe('');
  });
});
