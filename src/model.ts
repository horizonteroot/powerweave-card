import type { Cfg, SourceConfig, Val } from './types';

export interface Mix {
  /** Share of each source in ordinary consumers (sums to 1, or all 0 with no supply). */
  rest: number[];
  /** Share of each source in "solar first" consumers. */
  first: number[];
  /** Share of each source in the whole home. */
  home: number[];
}

export interface Model {
  /** Signed power per source in W: positive feeds the home, negative is export or charging. */
  src: number[];
  /** Power per consumer in W (NaN when unavailable). */
  cons: number[];
  home: number;
  tracked: number;
  untracked: number;
  /** Grid import and export in W. */
  imp: number;
  exp: number;
  /** Total power delivered by all sources. */
  supply: number;
  mix: Mix;
  /** Share of the home covered by solar and battery, 0..1. */
  self: number;
  /** Solar share of ordinary and "solar first" consumers, 0..1. */
  solarRest: number;
  solarFirst: number;
}

const nz = (value: number): number => (value > 0 ? value : 0);

/** Signed power of one source: positive means it is feeding the home. */
export function sourcePower(source: SourceConfig, val: Val): number {
  const pair = (plus?: string, minus?: string): number =>
    (plus ? Math.max(0, val(plus)) : 0) - (minus ? Math.max(0, val(minus)) : 0);
  if (source.type === 'grid' && (source.import_entity || source.export_entity))
    return pair(source.import_entity, source.export_entity);
  if (source.type === 'battery' && (source.discharge_entity || source.charge_entity))
    return pair(source.discharge_entity, source.charge_entity);
  const value = val(source.entity) * (source.invert ? -1 : 1);
  return source.type === 'solar' || source.type === 'generator' ? Math.max(0, value) : value;
}

/**
 * Splits the home consumption between the sources that are delivering power.
 *
 * Proportional: every consumer inherits the current supply mix.
 * Priority: "solar first" consumers absorb solar power before anything else; the
 * remaining consumers share whatever supply is left.
 */
export function attribute(
  supply: number[],
  solar: boolean[],
  home: number,
  firstDemand: number,
  priority: boolean,
): Mix {
  const count = supply.length;
  const rest = new Array<number>(count).fill(0);
  let total = 0;
  let sun = 0;
  for (let k = 0; k < count; k++) {
    total += supply[k];
    if (solar[k]) sun += supply[k];
  }
  if (total <= 0) return { rest, first: rest, home: rest };
  const demand = priority ? Math.min(nz(firstDemand), nz(home)) : 0;
  const used = Math.min(demand, sun);
  const left = total - used;
  for (let k = 0; k < count; k++) {
    const remaining = solar[k] && sun > 0 ? supply[k] * (1 - used / sun) : supply[k];
    rest[k] = left > 0 ? remaining / left : 0;
  }
  if (demand <= 0) return { rest, first: rest, home: rest };
  const direct = used / demand;
  const first = rest.map(
    (share, k) => (solar[k] && sun > 0 ? (direct * supply[k]) / sun : 0) + (1 - direct) * share,
  );
  const whole = rest.map((share, k) =>
    home > 0 ? (first[k] * demand + share * (home - demand)) / home : share,
  );
  return { rest, first, home: whole };
}

/** Computes every number the card shows from the current entity values. */
export function compute(cfg: Cfg, val: Val): Model {
  const sources = cfg.sources;
  const src = sources.map((s) => sourcePower(s, val));
  const supply = src.map(nz);
  let imp = 0;
  let exp = 0;
  let balance = 0;
  let total = 0;
  for (let k = 0; k < src.length; k++) {
    const value = src[k];
    if (isNaN(value)) continue;
    balance += value;
    total += supply[k];
    if (sources[k].type === 'grid') {
      if (value > 0) imp += value;
      else exp -= value;
    }
  }
  const measured = cfg.home.entity ? val(cfg.home.entity) : NaN;
  const home = Math.max(0, isNaN(measured) ? balance : measured);

  let tracked = 0;
  let firstDemand = 0;
  const cons = cfg.consumers.map((c) => {
    const value = Math.max(0, val(c.entity) * (c.invert ? -1 : 1));
    if (value > 0) {
      tracked += value;
      if (c.solar_first) firstDemand += value;
    }
    return value;
  });

  const solar = sources.map((s) => s.type === 'solar');
  const mix = attribute(supply, solar, home, firstDemand, cfg.origin_model === 'priority');
  let self = 0;
  let solarRest = 0;
  let solarFirst = 0;
  for (let k = 0; k < src.length; k++) {
    const type = sources[k].type;
    if (type === 'solar' || type === 'battery') self += mix.home[k];
    if (type === 'solar') {
      solarRest += mix.rest[k];
      solarFirst += mix.first[k];
    }
  }
  return {
    src,
    cons,
    home,
    tracked,
    untracked: Math.max(0, home - tracked),
    imp,
    exp,
    supply: total,
    mix,
    self: Math.min(1, self),
    solarRest,
    solarFirst,
  };
}
