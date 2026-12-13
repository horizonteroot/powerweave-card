export interface HassEntity {
  entity_id?: string;
  state: string;
  attributes: Record<string, any>;
}

export interface Hass {
  states: Record<string, HassEntity | undefined>;
  locale?: { language: string; number_format?: string; time_format?: string };
  language?: string;
  config?: { currency?: string; time_zone?: string };
  callWS?: <T>(msg: Record<string, unknown>) => Promise<T>;
}

export type SourceType = 'solar' | 'grid' | 'battery' | 'generator';

export interface ActionConfig {
  action: string;
  [key: string]: unknown;
}

export interface NodeConfig {
  entity?: string;
  name?: string;
  icon?: string;
  color?: string;
  invert?: boolean;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
}

export interface SourceConfig extends NodeConfig {
  type: SourceType;
  import_entity?: string;
  export_entity?: string;
  charge_entity?: string;
  discharge_entity?: string;
  soc_entity?: string;
  forecast_entity?: string;
}

export interface ConsumerConfig extends NodeConfig {
  group?: string;
  secondary_entity?: string;
  solar_first?: boolean;
}

export interface GroupConfig {
  id: string;
  name?: string;
  icon?: string;
  color?: string;
  collapsed?: boolean;
}

export interface ChipConfig {
  entity: string;
  name?: string;
  icon?: string;
}

export interface Options {
  layout: 'auto' | 'wide' | 'compact';
  compact_width: number;
  show_status: boolean;
  max_visible: number;
  min_power: number;
  show_untracked: boolean;
  untracked_min_power: number;
  sort_by_power: boolean;
  sort_hysteresis: number;
  sort_hold: number;
  kilo_threshold: number;
  watt_decimals: number;
  kilo_decimals: number;
  flow_min_width: number;
  flow_max_width: number;
  particles: boolean;
  particle_duration_min: number;
  particle_duration_max: number;
  particle_reference_power: number;
  origin_tracking: boolean;
  origin_model: 'proportional' | 'priority';
  sky: boolean;
  sun_entity: string;
  sparklines: boolean;
  time_machine: boolean;
  update_interval: number;
  smoothing: number;
  animation_fps: number;
}

export interface CardConfig extends Partial<Options> {
  type: string;
  title?: string;
  sources?: SourceConfig[];
  home?: NodeConfig;
  consumers?: ConsumerConfig[];
  groups?: GroupConfig[];
  chips?: ChipConfig[];
  price_entity?: string;
  export_price_entity?: string;
}

/** Normalised configuration: every option present, lists always arrays. */
export interface Cfg extends Options {
  title?: string;
  sources: SourceConfig[];
  home: NodeConfig;
  consumers: ConsumerConfig[];
  groups: GroupConfig[];
  chips: ChipConfig[];
  price_entity?: string;
  export_price_entity?: string;
  /** Every entity the card reads, without duplicates. */
  entities: string[];
  /** Entities with a power history (used by sparklines and the time machine). */
  history: string[];
  /** Group index of each consumer, -1 when ungrouped. */
  groupOf: number[];
  /** Stable key for per-device storage. */
  key: string;
}

/** Reads the power of an entity in watts; NaN when it is not available. */
export type Val = (id: string | undefined) => number;
