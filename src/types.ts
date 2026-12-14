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
  callService?: (domain: string, service: string, data?: Record<string, unknown>) => unknown;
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
  /** Energy counter used for today's totals instead of integrating the power. */
  energy_entity?: string;
  /** How the counters of this node are read; "auto" decides from `last_reset`. */
  energy_reset?: 'auto' | 'daily' | 'cumulative';
}

export interface SourceConfig extends NodeConfig {
  type: SourceType;
  import_entity?: string;
  export_entity?: string;
  charge_entity?: string;
  discharge_entity?: string;
  soc_entity?: string;
  forecast_entity?: string;
  import_energy_entity?: string;
  export_energy_entity?: string;
  charge_energy_entity?: string;
  discharge_energy_entity?: string;
  /** Grid only: binary sensor that is on during a grid outage. */
  outage_entity?: string;
}

export interface ConsumerConfig extends NodeConfig {
  group?: string;
  secondary_entity?: string;
  solar_first?: boolean;
  /** switch, input_boolean or button shown as a control on the consumer. */
  control_entity?: string;
  control_confirm?: boolean;
  /** Power in W that triggers the pulse; defaults to pulse_threshold. */
  threshold?: number;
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
  layout: 'auto' | 'wide' | 'compact' | 'mini' | 'tile';
  orientation: 'auto' | 'horizontal' | 'vertical';
  compact_width: number;
  metric: 'solar' | 'grid' | 'home' | 'self_consumption' | 'battery';
  performance_mode: 'auto' | 'full' | 'reduced' | 'lite';
  debug: boolean;
  display_mode: 'normal' | 'ambient';
  style: 'aurora' | 'minimal' | 'blueprint';
  focus: boolean;
  moments: boolean;
  confetti: boolean;
  pulse_threshold: number;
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
  /** Effects the user did not set: on in the wide layout, off in the smaller ones. */
  auto: Record<string, boolean>;
  /** Stable key for per-device storage. */
  key: string;
}

/** Reads the power of an entity in watts; NaN when it is not available. */
export type Val = (id: string | undefined) => number;
