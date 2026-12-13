import type { CardConfig, Cfg, Options } from './types';

export const DEFAULTS: Options = {
  layout: 'auto',
  orientation: 'auto',
  compact_width: 440,
  metric: 'home',
  performance_mode: 'auto',
  debug: false,
  display_mode: 'normal',
  style: 'aurora',
  focus: false,
  moments: true,
  confetti: true,
  pulse_threshold: 1000,
  show_status: true,
  max_visible: 8,
  min_power: 0,
  show_untracked: true,
  untracked_min_power: 10,
  sort_by_power: true,
  sort_hysteresis: 15,
  sort_hold: 10,
  kilo_threshold: 1000,
  watt_decimals: 0,
  kilo_decimals: 1,
  flow_min_width: 1.5,
  flow_max_width: 14,
  particles: true,
  particle_duration_min: 1.2,
  particle_duration_max: 6,
  particle_reference_power: 5000,
  origin_tracking: true,
  origin_model: 'proportional',
  sky: true,
  sun_entity: 'sun.sun',
  sparklines: true,
  time_machine: true,
  update_interval: 500,
  smoothing: 300,
};

const TYPES = ['solar', 'grid', 'battery', 'generator'];

function list<T>(value: unknown, name: string): T[] {
  if (value == null) return [];
  if (!Array.isArray(value)) throw new Error(`"${name}" must be a list`);
  return value.filter((item) => item && typeof item === 'object') as T[];
}

function hash(text: string): string {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

/** Validates a raw card configuration and fills in every default. */
export function normalize(raw: CardConfig): Cfg {
  if (!raw || typeof raw !== 'object') throw new Error('Invalid configuration');
  const cfg = { ...DEFAULTS } as Cfg;
  const target = cfg as unknown as Record<string, unknown>;
  for (const [key, value] of Object.entries(raw)) if (value != null) target[key] = value;

  // "extended" is accepted as another name for the wide layout.
  if ((cfg.layout as string) === 'extended') cfg.layout = 'wide';
  cfg.auto = {};
  for (const effect of ['sky', 'sparklines', 'time_machine'])
    cfg.auto[effect] = (raw as unknown as Record<string, unknown>)[effect] == null;

  cfg.sources = list(raw.sources, 'sources');
  cfg.consumers = list(raw.consumers, 'consumers');
  cfg.groups = list(raw.groups, 'groups');
  cfg.chips = list(raw.chips, 'chips');
  cfg.home = raw.home && typeof raw.home === 'object' ? raw.home : {};
  for (const source of cfg.sources) {
    if (!TYPES.includes(source.type)) throw new Error(`Unknown source type "${source.type}"`);
  }

  const power = new Set<string>();
  const other = new Set<string>();
  const add = (set: Set<string>, id?: string) => {
    if (id && typeof id === 'string') set.add(id);
  };
  for (const s of cfg.sources) {
    for (const id of [
      s.entity,
      s.import_entity,
      s.export_entity,
      s.charge_entity,
      s.discharge_entity,
      s.forecast_entity,
    ])
      add(power, id);
    add(other, s.soc_entity);
    add(other, s.outage_entity);
  }
  add(power, cfg.home.entity);
  for (const c of cfg.consumers) {
    add(power, c.entity);
    add(other, c.secondary_entity);
    add(other, c.control_entity);
  }
  for (const chip of cfg.chips) add(other, chip.entity);
  add(other, cfg.price_entity);
  add(other, cfg.export_price_entity);
  if (cfg.sky) add(other, cfg.sun_entity);

  cfg.history = [...power];
  cfg.entities = [...new Set([...power, ...other])];
  const ids = cfg.groups.map((g) => g.id);
  cfg.groupOf = cfg.consumers.map((c) => (c.group ? ids.indexOf(c.group) : -1));
  cfg.key = hash(cfg.history.join('|'));
  return cfg;
}
