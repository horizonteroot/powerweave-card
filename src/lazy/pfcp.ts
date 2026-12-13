import type { CardConfig, ConsumerConfig, NodeConfig, SourceConfig } from '../types';

type Obj = Record<string, any>;

function color(value: unknown): string | undefined {
  if (typeof value === 'string') return value;
  if (Array.isArray(value) && value.length >= 3) return `rgb(${value.slice(0, 3).join(',')})`;
  return undefined;
}

/** Copies the options both cards share, leaving out anything undefined. */
function common(old: Obj): NodeConfig {
  const out: NodeConfig = {};
  if (typeof old.name === 'string') out.name = old.name;
  if (typeof old.icon === 'string') out.icon = old.icon;
  const tint = color(old.color);
  if (tint) out.color = tint;
  if (old.invert_state) out.invert = true;
  if (old.tap_action) out.tap_action = old.tap_action;
  return out;
}

/**
 * Converts a power-flow-card-plus configuration into a PowerWeave one. Only the
 * documented option names are read; anything PowerWeave has no equivalent for is dropped.
 */
export function convertPfcp(old: unknown): CardConfig {
  const input = old as Obj;
  const entities = input?.entities as Obj | undefined;
  if (!entities || typeof entities !== 'object')
    throw new Error('Not a power-flow-card-plus configuration: "entities" is missing');
  const out: CardConfig = { type: 'custom:powerweave-card' };
  if (typeof input.title === 'string') out.title = input.title;

  const sources: SourceConfig[] = [];
  const add = (type: SourceConfig['type'], plus: string, minus: string) => {
    const section = entities[type] as Obj | undefined;
    if (!section?.entity) return;
    const source: SourceConfig = { type, ...common(section) };
    if (typeof section.entity === 'string') source.entity = section.entity;
    else {
      // Split sensors: "consumption" feeds the home, "production" leaves it.
      if (section.entity.consumption) (source as Obj)[plus] = section.entity.consumption;
      if (section.entity.production) (source as Obj)[minus] = section.entity.production;
    }
    if (type === 'battery' && typeof section.state_of_charge === 'string')
      source.soc_entity = section.state_of_charge;
    sources.push(source);
  };
  add('solar', 'entity', 'entity');
  add('grid', 'import_entity', 'export_entity');
  add('battery', 'discharge_entity', 'charge_entity');
  if (sources.length) out.sources = sources;

  const home = entities.home as Obj | undefined;
  if (typeof home?.entity === 'string') out.home = { entity: home.entity, ...common(home) };

  const individual: Obj[] = Array.isArray(entities.individual) ? [...entities.individual] : [];
  for (const legacy of ['individual1', 'individual2'])
    if (entities[legacy]) individual.push(entities[legacy]);
  const consumers: ConsumerConfig[] = [];
  for (const item of individual) {
    if (typeof item?.entity !== 'string') continue;
    const consumer: ConsumerConfig = { entity: item.entity, ...common(item) };
    if (typeof item.secondary_info?.entity === 'string')
      consumer.secondary_entity = item.secondary_info.entity;
    consumers.push(consumer);
  }
  if (consumers.length) out.consumers = consumers;

  const number = (from: string, to: keyof CardConfig) => {
    if (typeof input[from] === 'number') (out as Obj)[to] = input[from];
  };
  number('watt_threshold', 'kilo_threshold');
  number('kw_decimals', 'kilo_decimals');
  number('w_decimals', 'watt_decimals');
  number('min_flow_rate', 'particle_duration_min');
  number('max_flow_rate', 'particle_duration_max');
  return out;
}
