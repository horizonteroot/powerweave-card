// How Home Assistant offers and feeds the card: the card picker suggestion and the
// hass object of 2027.1.
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Hass, HassEntity } from '../src/types';
import { example, exampleStates, hassOf, mount, power, texts } from './helpers';

afterEach(() => {
  document.body.innerHTML = '';
});

const entry = () => (window as any).customCards.find((c: any) => c.type === 'powerweave-card');

describe('card picker suggestion', () => {
  const states: Record<string, HassEntity> = {
    'sensor.solar_power': power(2400),
    'sensor.pv_string_1_power': power(1.6, 'kW'),
    'sensor.grid_power': power(-900),
    'sensor.washer_power': power(412),
    'sensor.plug_3_power': power(12),
    'sensor.solar_energy_today': {
      state: '14.2',
      attributes: { unit_of_measurement: 'kWh', device_class: 'energy' },
    },
    'sensor.grid_import_energy': {
      state: '5120',
      attributes: { unit_of_measurement: 'kWh', device_class: 'energy' },
    },
    'sensor.grid_voltage': {
      state: '231',
      attributes: { unit_of_measurement: 'V', device_class: 'voltage' },
    },
    'switch.solar_inverter': { state: 'on', attributes: {} },
    'number.grid_limit': power(3000),
  };
  const hass = hassOf(states);
  const suggest = (id: string) => entry().getEntitySuggestion(hass, id);

  it('suggests a solar power sensor as the solar source', () => {
    expect(suggest('sensor.solar_power')).toEqual({
      config: {
        type: 'custom:powerweave-card',
        sources: [{ type: 'solar', entity: 'sensor.solar_power' }],
        consumers: [],
      },
    });
    expect(suggest('sensor.pv_string_1_power').config.sources[0].type).toBe('solar');
  });

  it('suggests a grid power sensor as the grid source', () => {
    expect(suggest('sensor.grid_power').config.sources).toEqual([
      { type: 'grid', entity: 'sensor.grid_power' },
    ]);
  });

  it('is not offered for a washer, a plug, an energy sensor or anything else', () => {
    for (const id of [
      'sensor.washer_power',
      'sensor.plug_3_power',
      'sensor.solar_energy_today',
      'sensor.grid_import_energy',
      'sensor.grid_voltage',
      'switch.solar_inverter',
      'number.grid_limit',
      'sensor.missing_solar_power',
    ])
      expect(suggest(id), id).toBeNull();
  });

  it('recognises what the stub configuration recognises', () => {
    const Card = customElements.get('powerweave-card') as any;
    const stub = Card.getStubConfig(hass);
    for (const source of stub.sources)
      expect(suggest(source.entity).config.sources[0].type).toBe(source.type);
  });

  it('the suggested configuration is accepted by setConfig and draws the source', async () => {
    for (const id of ['sensor.solar_power', 'sensor.grid_power']) {
      const { config } = suggest(id);
      const fresh = document.createElement('powerweave-card') as any;
      expect(() => fresh.setConfig(config), id).not.toThrow();
      const card = await mount({ ...config, update_interval: 0, smoothing: 0 }, hass);
      expect(card.shadowRoot.querySelector('[data-n="s0"]'), id).not.toBeNull();
      card.remove();
    }
  });
});

/**
 * Home Assistant 2027.1: the frontend keeps one hass object whose `states` is a
 * getter, and hands custom cards a new object on every state change, made with
 * Object.defineProperties from it and with `states` fixed to the snapshot.
 */
function frontend(initial: Record<string, HassEntity>) {
  let current = initial;
  const inner = Object.defineProperty(hassOf({}), 'states', {
    get: () => current,
    enumerable: true,
    configurable: true,
  });
  const legacy = (): Hass =>
    Object.defineProperties(
      {},
      {
        ...Object.getOwnPropertyDescriptors(inner),
        states: { value: current, enumerable: true, configurable: true, writable: false },
      },
    ) as Hass;
  return {
    legacy,
    /** One entity changes: new states object, every other entity keeps its reference. */
    set(id: string, entity: HassEntity): Hass {
      current = { ...current, [id]: entity };
      return legacy();
    },
  };
}

describe('hass as delivered by Home Assistant 2027.1', () => {
  it('updates on a change of its entities and does nothing on a foreign one', async () => {
    const ha = frontend({ ...exampleStates(8), 'sensor.unrelated_power': power(5) });
    const first = ha.legacy();
    expect(Object.getOwnPropertyDescriptor(first, 'states')!.get).toBeUndefined();
    const card = await mount(example(8), first);
    expect(texts(card, '.nc .v')).not.toContain('777 W');
    const apply = vi.spyOn(card, '_apply');
    const schedule = vi.spyOn(card, '_schedule');
    const render = vi.spyOn(card, 'requestUpdate');

    for (let i = 0; i < 20; i++) {
      const next = ha.set('sensor.unrelated_power', power(6 + i));
      expect(next).not.toBe(first);
      card.hass = next;
    }
    ha.set('light.kitchen', { state: 'on', attributes: {} });
    card.hass = ha.legacy();
    await card.updateComplete;
    expect(schedule).not.toHaveBeenCalled();
    expect(apply).not.toHaveBeenCalled();
    expect(render).not.toHaveBeenCalled();

    card.hass = ha.set('sensor.load_3_power', power(777));
    expect(apply).toHaveBeenCalledTimes(1);
    expect(texts(card, '.nc .v')).toContain('777 W');
  });
});
