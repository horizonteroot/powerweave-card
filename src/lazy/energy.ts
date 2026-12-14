import type { Cfg, Hass, HassEntity, SourceConfig } from '../types';
import type { Base, Day, Totals } from './api';

const HOUR = 3600000;
const FACTOR: Record<string, number> = { Wh: 1e-3, kWh: 1, MWh: 1e3, GWh: 1e6 };

/** An energy counter and how its value of the day is read. */
export interface Meter {
  id: string;
  reset?: string;
}

interface HourRow {
  start: number | string;
  change?: number | null;
  state?: number | null;
  mean?: number | null;
}

export interface Reading {
  /** Energy of the day of each counter in kWh; NaN when it cannot be known. */
  kwh: Record<string, number>;
  /** Energy of each hour of the day, for the counters that have hourly statistics. */
  hours: Record<string, number[] | undefined>;
  /** Mean of each hour of the day of the price entities; NaN where there is none. */
  price: Record<string, number[]>;
}

/** Local midnight of the day `now` belongs to, in ms. */
export function midnight(now: number): number {
  const date = new Date(now);
  date.setHours(0, 0, 0, 0);
  return date.getTime();
}

/** Energy of a state object in kWh; NaN when missing, unavailable or not numeric. */
export function kwh(entity: HassEntity | undefined): number {
  if (!entity || entity.state === '' || entity.state == null) return NaN;
  return Number(entity.state) * (FACTOR[entity.attributes?.unit_of_measurement] ?? 1);
}

/**
 * Whether the state of a counter is already the energy of the day. "auto" says yes
 * when the counter was last reset today, as a daily utility meter is; every other
 * counter is read as the change since midnight.
 */
export function isDaily(entity: HassEntity | undefined, reset: string | undefined, start: number) {
  if (reset === 'daily' || reset === 'cumulative') return reset === 'daily';
  return Date.parse(entity?.attributes?.last_reset ?? '') >= start;
}

const time = (row: HourRow): number =>
  typeof row.start === 'number' ? row.start : Date.parse(row.start);

/**
 * Reads the energy of the day of every counter, and the hourly means of the price
 * entities, with a single hourly statistics call.
 *
 * A daily counter is its current state. A cumulative one is the sum of the hourly
 * changes since midnight plus the stretch after the last statistic, which is the
 * current state minus the state that statistic ended with.
 */
export async function readEnergy(
  hass: Hass,
  meters: Meter[],
  prices: string[],
  now: number,
): Promise<Reading> {
  const start = midnight(now);
  const reading: Reading = { kwh: {}, hours: {}, price: {} };
  const ids = [...new Set([...meters.map((meter) => meter.id), ...prices])];
  let stats: Record<string, HourRow[] | undefined> = {};
  if (ids.length && hass.callWS)
    try {
      // One hour before midnight: the last row of yesterday is the reference for the
      // first stretch of the day, and the part of a row that crosses midnight counts.
      stats = await hass.callWS({
        type: 'recorder/statistics_during_period',
        start_time: new Date(start - HOUR).toISOString(),
        end_time: new Date(now).toISOString(),
        statistic_ids: ids,
        period: 'hour',
        types: ['change', 'state', 'mean'],
        units: { energy: 'kWh' },
      });
    } catch {
      // Without statistics the daily counters still work.
    }
  const slot = (stamp: number) => Math.min(24, Math.max(0, Math.floor((stamp - start) / HOUR)));

  for (const id of prices) {
    const hours = new Array<number>(25).fill(NaN);
    const scale = /\/MWh/i.test(hass.states[id]?.attributes?.unit_of_measurement ?? '') ? 1e-3 : 1;
    for (const row of stats[id] ?? [])
      if (row.mean != null && time(row) >= start) hours[slot(time(row))] = row.mean * scale;
    reading.price[id] = hours;
  }

  for (const meter of meters) {
    const entity = hass.states[meter.id];
    const current = kwh(entity);
    const rows = (stats[meter.id] ?? []).filter((row) => row.change != null || row.state != null);
    let total = NaN;
    if (rows.length) {
      const hours = new Array<number>(25).fill(0);
      let last = rows[0];
      total = 0;
      for (const row of rows) {
        // Rows are aligned to UTC hours: in a zone with a half-hour offset the row
        // that crosses midnight counts for the part that belongs to today.
        const share = Math.min(1, Math.max(0, (time(row) + HOUR - start) / HOUR));
        const change = (row.change ?? 0) * share;
        hours[slot(Math.max(start, time(row)))] += change;
        total += change;
        if (time(row) >= time(last)) last = row;
      }
      if (current === current && last.state != null) {
        // A value under the reference means the counter was reset after it.
        const tail = current >= last.state ? current - last.state : current;
        hours[slot(now)] += tail;
        total += tail;
      }
      reading.hours[meter.id] = hours;
    }
    const daily = isDaily(entity, meter.reset, start);
    reading.kwh[meter.id] = daily && current === current ? current : total;
  }
  return reading;
}

/** Counter of one side of a source: what it delivers, or (`back`) what it takes. */
export function meterOf(source: SourceConfig, back: boolean): string | undefined {
  if (source.type === 'grid')
    return back
      ? source.export_energy_entity
      : (source.import_energy_entity ?? source.energy_entity);
  if (source.type === 'battery')
    return back
      ? source.charge_energy_entity
      : (source.discharge_energy_entity ?? source.energy_entity);
  return back ? undefined : source.energy_entity;
}

/** Power entity behind one side of a source. */
function powerOf(source: SourceConfig, back: boolean): string | undefined {
  if (source.type === 'grid' && (source.import_entity || source.export_entity))
    return back ? source.export_entity : source.import_entity;
  if (source.type === 'battery' && (source.discharge_entity || source.charge_entity))
    return back ? source.charge_entity : source.discharge_entity;
  return source.entity;
}

let reported = '';

/** With `debug`, lists once in the console the entities that have no statistics. */
export function report(debug: boolean, ids: string[]): void {
  const text = ids.join(', ');
  if (!debug || !text || text === reported) return;
  reported = text;
  console.info(
    `PowerWeave: no statistics for ${text}. Add an energy_entity or state_class: measurement.`,
  );
}

/**
 * Totals of the day. Every figure comes from its energy counter when one is set, and
 * from the integrated power (`base`) otherwise; it is NaN when neither has data.
 */
export async function totals(
  hass: Hass,
  cfg: Cfg,
  day: Day,
  base: Base,
  now: number,
): Promise<Totals> {
  const none = new Set(day.none);
  const sources = cfg.sources;
  const meters: Meter[] = [];
  const want = (id: string | undefined, reset: string | undefined) => {
    if (id) meters.push({ id, reset });
  };
  for (const source of sources)
    for (const back of [false, true]) want(meterOf(source, back), source.energy_reset);
  want(cfg.home.energy_entity, cfg.home.energy_reset);
  const prices = [cfg.price_entity, cfg.export_price_entity].filter((id): id is string => !!id);
  const reading: Reading = meters.length
    ? await readEnergy(hass, meters, prices, now)
    : { kwh: {}, hours: {}, price: {} };
  report(
    cfg.debug,
    meters.map((meter) => meter.id).filter((id) => isNaN(reading.kwh[id])),
  );

  /** Energy of one side of the sources of a type. */
  const sum = (type: string, back: boolean): number => {
    let total = 0;
    sources.forEach((source, k) => {
      if (source.type !== type) return;
      const meter = meterOf(source, back);
      const power = powerOf(source, back);
      total += meter
        ? reading.kwh[meter]
        : power && none.has(power)
          ? NaN
          : (back ? base.neg : base.pos)[k];
    });
    return total;
  };
  const solar = sum('solar', false);
  const imp = sum('grid', false);
  const exp = sum('grid', true);
  const balance =
    solar + sum('generator', false) + imp - exp + sum('battery', false) - sum('battery', true);
  const home = cfg.home.energy_entity
    ? reading.kwh[cfg.home.energy_entity]
    : cfg.home.entity
      ? none.has(cfg.home.entity)
        ? NaN
        : base.home
      : Math.max(0, balance);

  /**
   * Money of one side of the grid: the energy of each hour by the mean price of that
   * hour when every grid source has a counter with hourly statistics, and the
   * integrated power by the 5-minute price otherwise.
   */
  const money = (back: boolean, priceId: string | undefined, fallback: number): number => {
    if (!priceId) return 0;
    const grids = sources.filter((source) => source.type === 'grid');
    const hours = grids.map((source) => reading.hours[meterOf(source, back) ?? '']);
    if (!grids.length || hours.some((list) => !list)) {
      // The integrated figure is only good when the power behind it has statistics.
      const gap = grids.some((source) => none.has(powerOf(source, back) ?? ''));
      return gap || isNaN(back ? exp : imp) ? NaN : fallback;
    }
    const state = hass.states[priceId];
    const value = Number(state?.state);
    const current =
      (/\/MWh/i.test(state?.attributes?.unit_of_measurement ?? '') ? value / 1000 : value) || 0;
    let total = 0;
    for (const list of hours)
      list!.forEach((energy, hour) => {
        const mean = reading.price[priceId]?.[hour];
        total += energy * (mean === mean && mean != null ? mean : current);
      });
    return total;
  };

  return {
    solar,
    imp,
    exp,
    home,
    self: Math.max(0, solar - exp),
    cost:
      money(false, cfg.price_entity, base.buy) - money(true, cfg.export_price_entity, base.sell),
    saved: base.saved,
  };
}
