import { afterEach, describe, expect, it, vi } from 'vitest';
import { html, css, nothing, LitElement } from 'lit';
import { DEFAULTS, normalize } from '../src/config';
import type { Base, Day } from '../src/lazy/api';
import { loadDay } from '../src/lazy/data';
import { define } from '../src/lazy/editor';
import { isDaily, kwh, readEnergy, totals } from '../src/lazy/energy';
import type { CardConfig, Hass, HassEntity } from '../src/types';
import { hassOf, mount, power, texts } from './helpers';

const HOUR = 3600000;
/** 14:30 of a winter day; the statistics of the hour in course do not exist yet. */
const NOW = new Date(2026, 11, 2, 14, 30).getTime();
const START = new Date(2026, 11, 2).getTime();

afterEach(() => {
  document.body.innerHTML = '';
  localStorage.clear();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

const energy = (value: number | string, unit = 'kWh', extra: object = {}): HassEntity => ({
  state: String(value),
  attributes: { unit_of_measurement: unit, device_class: 'energy', ...extra },
});

/** Hourly rows of a counter: the last hour of yesterday, then one row per finished hour. */
function hourly(before: number, changes: number[]) {
  let state = before;
  const rows = [{ start: START - HOUR, change: 0.2, state }];
  changes.forEach((change, hour) => {
    state += change;
    rows.push({ start: START + hour * HOUR, change, state });
  });
  return rows;
}

type Stats = Record<string, object[]>;

/** A Home Assistant that answers the 5-minute and the hourly statistics calls. */
function hassWith(states: Record<string, HassEntity>, hour: Stats = {}, five: Stats = {}): Hass {
  const callWS = vi.fn(async (msg: Record<string, unknown>) => {
    const from = msg.period === 'hour' ? hour : five;
    const out: Stats = {};
    for (const id of msg.statistic_ids as string[]) if (from[id]) out[id] = from[id];
    return out;
  });
  return { ...hassOf(states), callWS: callWS as never };
}

/** 5-minute rows with a constant mean power from midnight to NOW. */
const steady = (watts: number) =>
  Array.from({ length: 174 }, (_, slot) => ({ start: START + slot * 300000, mean: watts }));

describe('energy counters', () => {
  it('converts Wh, kWh and MWh to kWh', () => {
    expect(kwh(energy(17040, 'Wh'))).toBeCloseTo(17.04);
    expect(kwh(energy(17.04))).toBeCloseTo(17.04);
    expect(kwh(energy(0.01704, 'MWh'))).toBeCloseTo(17.04);
    expect(kwh(energy('unavailable'))).toBeNaN();
    expect(kwh(undefined)).toBeNaN();
  });

  it('tells a daily counter from a cumulative one by last_reset', () => {
    const today = new Date(START + 2).toISOString();
    const lastMonth = new Date(2026, 10, 1).toISOString();
    expect(isDaily(energy(5, 'kWh', { last_reset: today }), 'auto', START)).toBe(true);
    expect(isDaily(energy(5, 'kWh', { last_reset: lastMonth }), undefined, START)).toBe(false);
    expect(isDaily(energy(5, 'kWh', { state_class: 'total_increasing' }), 'auto', START)).toBe(
      false,
    );
    // The option decides when the attributes cannot.
    expect(isDaily(energy(5), 'daily', START)).toBe(true);
    expect(isDaily(energy(5, 'kWh', { last_reset: today }), 'cumulative', START)).toBe(false);
  });

  it('reads a daily counter from its state, without statistics', async () => {
    const hass = hassWith({
      'sensor.grid_import_energy_today': energy(17.04, 'kWh', {
        state_class: 'total_increasing',
        last_reset: new Date(START).toISOString(),
      }),
    });
    const reading = await readEnergy(hass, [{ id: 'sensor.grid_import_energy_today' }], [], NOW);
    expect(reading.kwh['sensor.grid_import_energy_today']).toBeCloseTo(17.04);
  });

  it('reads a cumulative counter as the change since midnight plus the hour in course', async () => {
    // 14 finished hours of 1.1 kWh and 0.64 kWh since 14:00.
    const rows = hourly(48200, Array(14).fill(1.1));
    const hass = hassWith(
      { 'sensor.grid_import_energy': energy(48200 + 15.4 + 0.64) },
      { 'sensor.grid_import_energy': rows },
    );
    const reading = await readEnergy(hass, [{ id: 'sensor.grid_import_energy' }], [], NOW);
    expect(reading.kwh['sensor.grid_import_energy']).toBeCloseTo(16.04);
    expect(reading.hours['sensor.grid_import_energy']![3]).toBeCloseTo(1.1);
    expect(reading.hours['sensor.grid_import_energy']![14]).toBeCloseTo(0.64);
    const call = (hass.callWS as any).mock.calls[0][0];
    expect(call.period).toBe('hour');
    expect(call.types).toContain('change');
    expect(call.units).toEqual({ energy: 'kWh' });
  });

  it('reads a cumulative counter that has an old last_reset the same way', async () => {
    const hass = hassWith(
      {
        'sensor.pv_energy_month': energy(310.5, 'kWh', {
          state_class: 'total',
          last_reset: new Date(2026, 11, 1).toISOString(),
        }),
      },
      { 'sensor.pv_energy_month': hourly(300, [0, 0, 0, 0, 0, 0, 0, 0, 0.5, 1.5, 2, 2.5, 2, 1.5]) },
    );
    const reading = await readEnergy(hass, [{ id: 'sensor.pv_energy_month' }], [], NOW);
    // 10 kWh in the finished hours and 0.5 kWh since 14:00.
    expect(reading.kwh['sensor.pv_energy_month']).toBeCloseTo(10.5);
  });

  it('converts the current state of a cumulative counter in Wh', async () => {
    // The statistics come in kWh (the call asks for it); the state is in Wh.
    const hass = hassWith(
      { 'sensor.pv_energy': energy(9004200, 'Wh') },
      { 'sensor.pv_energy': hourly(9000, Array(14).fill(0.25)) },
    );
    const reading = await readEnergy(hass, [{ id: 'sensor.pv_energy' }], [], NOW);
    expect(reading.kwh['sensor.pv_energy']).toBeCloseTo(4.2);
  });

  it('counts a counter that was reset after the last statistic from zero', async () => {
    const early = START + 20 * 60000;
    const hass = hassWith(
      { 'sensor.meter': energy(0.3) },
      { 'sensor.meter': [{ start: START - HOUR, change: 0.9, state: 17.04 }] },
    );
    const reading = await readEnergy(
      hass,
      [{ id: 'sensor.meter', reset: 'cumulative' }],
      [],
      early,
    );
    expect(reading.kwh['sensor.meter']).toBeCloseTo(0.3);
  });

  it('has no value for a cumulative counter without statistics', async () => {
    const hass = hassWith({ 'sensor.lifetime': energy(48231) });
    const reading = await readEnergy(hass, [{ id: 'sensor.lifetime' }], [], NOW);
    expect(reading.kwh['sensor.lifetime']).toBeNaN();
    // Told that it is a daily counter, its state is the value.
    const daily = await readEnergy(hass, [{ id: 'sensor.lifetime', reset: 'daily' }], [], NOW);
    expect(daily.kwh['sensor.lifetime']).toBe(48231);
  });
});

describe('totals of the day', () => {
  const day = (ids: string[], none: string[] = []): Day => ({
    start: START,
    n: 175,
    ids,
    data: [],
    none,
  });
  const base = (extra: Partial<Base> = {}): Base => ({
    pos: [0, 0, 0],
    neg: [0, 0, 0],
    home: 0,
    buy: 0,
    sell: 0,
    saved: 0,
    ...extra,
  });

  it('mixes sources with and without an energy counter', async () => {
    const cfg = normalize({
      type: 'custom:powerweave-card',
      sources: [
        { type: 'solar', entity: 'sensor.pv_1_power', energy_entity: 'sensor.pv_1_energy_today' },
        { type: 'solar', entity: 'sensor.pv_2_power' },
        {
          type: 'grid',
          entity: 'sensor.grid_power',
          import_energy_entity: 'sensor.grid_import_energy_today',
        },
      ],
    });
    const reset = { last_reset: new Date(START).toISOString() };
    const hass = hassWith({
      'sensor.pv_1_energy_today': energy(6200, 'Wh', reset),
      'sensor.grid_import_energy_today': energy(17.04, 'kWh', reset),
    });
    // Integrated power: 3 kWh on the second string, 15.8 kWh imported, 1.5 exported.
    const integrated = base({ pos: [5.9, 3, 15.8], neg: [0, 0, 1.5] });
    const total = await totals(hass, cfg, day(cfg.history), integrated, NOW);
    expect(total.solar).toBeCloseTo(9.2);
    expect(total.imp).toBeCloseTo(17.04);
    expect(total.exp).toBeCloseTo(1.5);
    // Self-consumption is what was produced and not exported.
    expect(total.self).toBeCloseTo(7.7);
    // No home entity: the balance of the sources.
    expect(total.home).toBeCloseTo(9.2 + 17.04 - 1.5);
  });

  it('never gives a negative self-consumption', async () => {
    const cfg = normalize({
      type: 'custom:powerweave-card',
      sources: [
        { type: 'solar', entity: 'sensor.pv_power' },
        { type: 'grid', entity: 'sensor.grid_power' },
      ],
    });
    const total = await totals(
      hassWith({}),
      cfg,
      day(cfg.history),
      base({ pos: [2, 0], neg: [0, 2.4] }),
      NOW,
    );
    expect(total.self).toBe(0);
  });

  it('uses the home counter and the battery counters', async () => {
    const reset = { last_reset: new Date(START).toISOString() };
    const sources: CardConfig['sources'] = [
      { type: 'solar', entity: 'sensor.pv_power' },
      { type: 'grid', entity: 'sensor.grid_power' },
      {
        type: 'battery',
        entity: 'sensor.battery_power',
        charge_energy_entity: 'sensor.battery_charge_today',
        discharge_energy_entity: 'sensor.battery_discharge_today',
      },
    ];
    const hass = hassWith({
      'sensor.battery_charge_today': energy(4, 'kWh', reset),
      'sensor.battery_discharge_today': energy(3, 'kWh', reset),
      'sensor.home_energy_today': energy(21.3, 'kWh', reset),
    });
    const integrated = base({ pos: [10, 6, 2.5], neg: [0, 1, 3.5] });
    const balance = normalize({ type: 'custom:powerweave-card', sources });
    expect((await totals(hass, balance, day([]), integrated, NOW)).home).toBeCloseTo(
      10 + 6 - 1 + 3 - 4,
    );
    const counted = normalize({
      type: 'custom:powerweave-card',
      sources,
      home: { entity: 'sensor.home_power', energy_entity: 'sensor.home_energy_today' },
    });
    expect((await totals(hass, counted, day([]), integrated, NOW)).home).toBeCloseTo(21.3);
  });

  it('prices the energy of each hour at the mean price of that hour', async () => {
    const cfg = normalize({
      type: 'custom:powerweave-card',
      sources: [
        {
          type: 'grid',
          entity: 'sensor.grid_power',
          import_energy_entity: 'sensor.grid_import_energy',
          export_energy_entity: 'sensor.grid_export_energy',
        },
      ],
      price_entity: 'sensor.price',
      export_price_entity: 'sensor.export_price',
    });
    // Cheap until 08:00, dear afterwards; no price statistic for the hour in course.
    const prices = Array.from({ length: 14 }, (_, hour) => ({
      start: START + hour * HOUR,
      mean: hour < 8 ? 0.1 : 0.2,
    }));
    const hass = hassWith(
      {
        'sensor.grid_import_energy': energy(1014.5, 'kWh', { state_class: 'total_increasing' }),
        'sensor.grid_export_energy': energy(502, 'kWh', { state_class: 'total_increasing' }),
        'sensor.price': { state: '0.3', attributes: { unit_of_measurement: '€/kWh' } },
        'sensor.export_price': { state: '0.05', attributes: { unit_of_measurement: '€/kWh' } },
      },
      {
        'sensor.grid_import_energy': hourly(1000, Array(14).fill(1)),
        'sensor.grid_export_energy': hourly(500, [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0]),
        'sensor.price': prices,
      },
    );
    const total = await totals(hass, cfg, day([]), base({ buy: 99, sell: 99 }), NOW);
    expect(total.imp).toBeCloseTo(14.5);
    // 8 h at 0.10, 6 h at 0.20 and half a kWh at the current 0.30; 2 kWh sold at 0.05.
    expect(total.cost).toBeCloseTo(8 * 0.1 + 6 * 0.2 + 0.5 * 0.3 - 2 * 0.05);
  });

  it('keeps the integrated cost when the grid has no energy counter', async () => {
    const cfg = normalize({
      type: 'custom:powerweave-card',
      sources: [{ type: 'grid', entity: 'sensor.grid_power' }],
      price_entity: 'sensor.price',
    });
    const integrated = base({ pos: [15.8], neg: [0], buy: 2.37 });
    expect((await totals(hassWith({}), cfg, day([]), integrated, NOW)).cost).toBeCloseTo(2.37);
    const missing = await totals(
      hassWith({}),
      cfg,
      day([], ['sensor.grid_power']),
      integrated,
      NOW,
    );
    expect(missing.imp).toBeNaN();
    expect(missing.cost).toBeNaN();
  });
});

describe('missing statistics', () => {
  it('lists the entities without statistics, in the console with debug', async () => {
    const info = vi.spyOn(console, 'info').mockImplementation(() => {});
    const hass = hassWith(
      {
        'sensor.pv_power': power(1200),
        'sensor.grid_power': { ...power(300), attributes: { state_class: 'measurement' } },
      },
      {},
      { 'sensor.grid_power': steady(1000) },
    );
    const ids = ['sensor.pv_power', 'sensor.grid_power'];
    const day = await loadDay(hass, ids, 'test-none', NOW, true);
    expect(day.none).toEqual(['sensor.pv_power']);
    expect(info).toHaveBeenCalledWith(expect.stringContaining('no statistics for sensor.pv_power'));
  });

  it('does not call an entity with state_class missing in the first minutes of the day', async () => {
    const hass = hassWith({
      'sensor.a_power': { ...power(5), attributes: { state_class: 'measurement' } },
      'sensor.b_power': power(5),
    });
    const ids = ['sensor.a_power', 'sensor.b_power'];
    const day = await loadDay(hass, ids, 'test-early', START + 4 * 60000);
    expect(day.none).toEqual(['sensor.b_power']);
  });

  const config = (solar: object = {}): CardConfig => ({
    type: 'custom:powerweave-card',
    update_interval: 0,
    smoothing: 0,
    sources: [
      { type: 'solar', entity: 'sensor.pv_power', ...solar },
      { type: 'grid', entity: 'sensor.grid_power' },
    ],
    home: { entity: 'sensor.home_power' },
    consumers: [{ entity: 'sensor.load_1_power', name: 'Load 1' }],
  });
  const measured = (value: number): HassEntity => ({
    state: String(value),
    attributes: { unit_of_measurement: 'W', device_class: 'power', state_class: 'measurement' },
  });
  /** A template solar sensor without state_class: no statistics for it. */
  const house = (extra: Record<string, HassEntity> = {}, hour: Stats = {}) =>
    hassWith(
      {
        'sensor.pv_power': power(1500),
        'sensor.grid_power': measured(-500),
        'sensor.home_power': measured(1000),
        'sensor.load_1_power': measured(200),
        ...extra,
      },
      hour,
      {
        'sensor.grid_power': steady(1000),
        'sensor.home_power': steady(1000),
        'sensor.load_1_power': steady(200),
      },
    );
  const today = async (cfg: CardConfig, hass: Hass) => {
    vi.useFakeTimers({ now: NOW, toFake: ['Date'] });
    const card = await mount(cfg, hass, 1200, 0, 'panel');
    await vi.waitFor(() => expect(texts(card, '.dv')[1]).not.toBe('–'));
    return card;
  };

  it('shows a dash, not zero, for a solar source without statistics', async () => {
    const card = await today(config(), house());
    const [solar, imported, exported, self] = texts(card, '.dv');
    expect(solar).toBe('—');
    expect(self).toBe('—');
    // 1 kW for 14 h 30 min.
    expect(imported).toBe('14.5 kWh');
    expect(exported).toBe('0.0 kWh');
    const panel = card.shadowRoot.querySelector('.td');
    expect(panel.hasAttribute('gap')).toBe(true);
    expect(texts(card, '.tn')).toEqual(['No data: add energy_entity or state_class: measurement']);
  });

  it('shows the value when the same source has an energy counter', async () => {
    const card = await today(
      config({ energy_entity: 'sensor.pv_energy_today' }),
      house({
        'sensor.pv_energy_today': energy(9.8, 'kWh', {
          state_class: 'total_increasing',
          last_reset: new Date(START).toISOString(),
        }),
      }),
    );
    const [solar, , , self] = texts(card, '.dv');
    expect(solar).toBe('9.8 kWh');
    // 9.8 kWh produced, nothing exported, 14.5 kWh used by the home.
    expect(self).toBe('68 % · 9.8 kWh');
    expect(card.shadowRoot.querySelector('.td').hasAttribute('gap')).toBe(false);
  });

  it('shows the energy counter of a consumer in the focus view, and a dash without data', async () => {
    const cfg = config();
    cfg.consumers = [
      { entity: 'sensor.load_1_power', name: 'Load 1', energy_entity: 'sensor.load_1_energy' },
      { entity: 'sensor.load_2_power', name: 'Load 2' },
    ];
    const hass = house({
      'sensor.load_1_energy': energy(3250, 'Wh', { last_reset: new Date(START).toISOString() }),
      'sensor.load_2_power': power(40),
    });
    vi.useFakeTimers({ now: NOW, toFake: ['Date'] });
    const card = await mount(cfg, hass, 1200);
    const facts = async (index: number) => {
      const row = card.shadowRoot.querySelector(`[data-n="c${index}"]`);
      await card._openFocus(card._find('c' + index) ?? { el: row, name: '', id: '' }, index);
      const text = texts(card, '.fo .kv span')[0];
      card.shadowRoot.querySelector('.fo').remove();
      card._focus = undefined;
      return text;
    };
    // 3.25 kWh on the counter; the power statistics say 200 W for 14.5 h = 2.9 kWh.
    expect(await facts(0)).toBe('Today 3.3 kWh');
    expect(await facts(1)).toBe('Today —');
  });

  it('writes the note in Spanish', async () => {
    const hass = house();
    hass.locale = { language: 'es' };
    const card = await today(config(), hass);
    expect(texts(card, '.tn')).toEqual([
      'Sin datos: añade energy_entity o state_class: measurement',
    ]);
  });
});

describe('editor', () => {
  it('offers the energy counters next to their power entity and warns without state_class', async () => {
    define({ LitElement, html, css, nothing }, DEFAULTS);
    const editor = document.createElement('powerweave-card-editor') as any;
    editor.hass = hassOf({
      'sensor.pv_power': power(1200),
      'sensor.grid_power': { ...power(300), attributes: { state_class: 'measurement' } },
    });
    const names = (item: object) => editor._schema('sources', item).map((f: any) => f.name);
    const grid = names({ type: 'grid' });
    expect(grid.indexOf('import_energy_entity')).toBe(grid.indexOf('import_entity') + 1);
    expect(grid.indexOf('export_energy_entity')).toBe(grid.indexOf('export_entity') + 1);
    expect(grid).toContain('energy_reset');
    const battery = names({ type: 'battery' });
    expect(battery).toContain('charge_energy_entity');
    expect(battery).toContain('discharge_energy_entity');
    const solar = names({ type: 'solar' });
    expect(solar.indexOf('energy_entity')).toBe(solar.indexOf('entity') + 1);
    expect(editor._schema('consumers', {}).map((f: any) => f.name)).toContain('energy_entity');

    const bare = editor._schema('sources', { type: 'solar', entity: 'sensor.pv_power' });
    const field = bare.find((f: any) => f.name === 'entity');
    expect(field.warn).toBe(true);
    expect(editor._helper(field)).toContain('no state_class');
    const fine = editor._schema('sources', { type: 'grid', entity: 'sensor.grid_power' });
    expect(fine.find((f: any) => f.name === 'entity').warn).toBeUndefined();
    editor.hass = { ...editor.hass, locale: { language: 'es' } };
    expect(editor._helper(field)).toContain('no tiene state_class');
  });
});
