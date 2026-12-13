import { describe, expect, it } from 'vitest';
import { normalize } from '../src/config';
import { convertPfcp } from '../src/lazy/pfcp';
import { parseYaml } from '../src/lazy/yaml';

const YAML = `
type: custom:power-flow-card-plus
title: "Energy"   # main card
entities:
  grid:
    entity: sensor.grid_power
    invert_state: true
  solar:
    entity: sensor.pv_string_1_power
    color: [255, 152, 0]
  battery:
    entity:
      consumption: sensor.battery_discharge_power
      production: sensor.battery_charge_power
    state_of_charge: sensor.battery_soc
  home:
    entity: sensor.home_power
  individual:
    - entity: sensor.water_heater_power
      name: Water heater
      icon: mdi:water-boiler
      secondary_info:
        entity: sensor.water_heater_temperature
    - entity: sensor.ev_charger_power
      name: 'EV: charger'
      color: '#4f8cff'
    - name: no entity here
watt_threshold: 1500
kw_decimals: 2
min_flow_rate: 0.75
max_flow_rate: 6
clickable_entities: true
`;

describe('parseYaml', () => {
  it('reads nested maps, lists, scalars and comments', () => {
    const data = parseYaml(YAML) as any;
    expect(data.type).toBe('custom:power-flow-card-plus');
    expect(data.title).toBe('Energy');
    expect(data.entities.grid.invert_state).toBe(true);
    expect(data.entities.solar.color).toEqual([255, 152, 0]);
    expect(data.entities.individual).toHaveLength(3);
    expect(data.entities.individual[0].secondary_info.entity).toBe(
      'sensor.water_heater_temperature',
    );
    expect(data.entities.individual[1].name).toBe('EV: charger');
    expect(data.watt_threshold).toBe(1500);
    expect(data.min_flow_rate).toBe(0.75);
  });

  it('accepts lists at the same indentation as their key, JSON and plain lists', () => {
    expect(parseYaml('a:\n- 1\n- two\nb: null')).toEqual({ a: [1, 'two'], b: null });
    expect(parseYaml('{"a": [1, 2]}')).toEqual({ a: [1, 2] });
    expect(parseYaml('- x\n-\n  k: v')).toEqual(['x', { k: 'v' }]);
    expect(parseYaml('list: [a, b]')).toEqual({ list: ['a', 'b'] });
    expect(parseYaml('')).toBeNull();
  });

  it('reports lines it cannot read', () => {
    expect(() => parseYaml('a: 1\nnot a pair')).toThrow(/not a pair/);
  });
});

describe('convertPfcp', () => {
  it('converts a full configuration', () => {
    const config = convertPfcp(parseYaml(YAML));
    expect(config).toEqual({
      type: 'custom:powerweave-card',
      title: 'Energy',
      sources: [
        { type: 'solar', entity: 'sensor.pv_string_1_power', color: 'rgb(255,152,0)' },
        { type: 'grid', entity: 'sensor.grid_power', invert: true },
        {
          type: 'battery',
          discharge_entity: 'sensor.battery_discharge_power',
          charge_entity: 'sensor.battery_charge_power',
          soc_entity: 'sensor.battery_soc',
        },
      ],
      home: { entity: 'sensor.home_power' },
      consumers: [
        {
          entity: 'sensor.water_heater_power',
          name: 'Water heater',
          icon: 'mdi:water-boiler',
          secondary_entity: 'sensor.water_heater_temperature',
        },
        { entity: 'sensor.ev_charger_power', name: 'EV: charger', color: '#4f8cff' },
      ],
      kilo_threshold: 1500,
      kilo_decimals: 2,
      particle_duration_min: 0.75,
      particle_duration_max: 6,
    });
    expect(() => normalize(config)).not.toThrow();
  });

  it('maps split grid sensors and legacy individual entries', () => {
    const config = convertPfcp({
      entities: {
        grid: { entity: { consumption: 'sensor.import', production: 'sensor.export' } },
        individual1: { entity: 'sensor.pool_pump_power', name: 'Pool pump' },
        individual2: { entity: 'sensor.kitchen_ac_power' },
      },
    });
    expect(config.sources).toEqual([
      { type: 'grid', import_entity: 'sensor.import', export_entity: 'sensor.export' },
    ]);
    expect(config.consumers?.map((c) => c.entity)).toEqual([
      'sensor.pool_pump_power',
      'sensor.kitchen_ac_power',
    ]);
  });

  it('rejects anything that is not a power-flow-card-plus configuration', () => {
    expect(() => convertPfcp({ type: 'entities' })).toThrow(/entities/);
    expect(() => convertPfcp(null)).toThrow();
  });
});
