import type { HassEntity } from './types';

export interface Money {
  /** Local day (YYYY-M-D) the totals belong to. */
  day: string;
  /** Money saved today by self-consumption. */
  saved: number;
  /** Time of the last integration step, in ms. */
  t: number;
}

/** Longest gap that is still integrated; anything longer is recalculated from history. */
export const MAX_GAP = 600000;

export function dayKey(time: number): string {
  const d = new Date(time);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

/** Price per kWh from a price entity (per-MWh prices are converted). */
export function price(entity: HassEntity | undefined): number {
  if (!entity) return NaN;
  const value = Number(entity.state);
  return /\/MWh/i.test(entity.attributes?.unit_of_measurement ?? '') ? value / 1000 : value;
}

/** Current cost per hour: import cost minus export income. */
export function costRate(imp: number, exp: number, buy: number, sell: number): number {
  return ((imp || 0) * (buy || 0) - (exp || 0) * (sell || 0)) / 1000;
}

/**
 * Adds the savings since the last step. Returns false when the stored state cannot be
 * continued (new day or a long gap) and should be rebuilt from history.
 */
export function step(money: Money, now: number, selfWatts: number, buy: number): boolean {
  const today = dayKey(now);
  const gap = now - money.t;
  const fresh = money.day !== today;
  if (fresh) {
    money.day = today;
    money.saved = 0;
  } else if (gap > 0 && gap <= MAX_GAP && buy > 0 && selfWatts > 0) {
    money.saved += (selfWatts / 1000) * buy * (gap / 3600000);
  }
  money.t = now;
  return !fresh && gap <= MAX_GAP;
}
