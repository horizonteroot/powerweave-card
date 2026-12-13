import '../src/powerweave-card';
import type { CardConfig, Hass, HassEntity } from '../src/types';

export const power = (value: number | string, unit = 'W'): HassEntity => ({
  state: String(value),
  attributes: { unit_of_measurement: unit, device_class: 'power' },
});

export function hassOf(states: Record<string, HassEntity>, language = 'en'): Hass {
  return { states, locale: { language } };
}

/** Example installation: two PV strings, a signed grid sensor and `count` consumers. */
export function example(count: number, extra: Partial<CardConfig> = {}): CardConfig {
  return {
    type: 'custom:powerweave-card',
    update_interval: 0,
    smoothing: 0,
    sources: [
      { type: 'solar', entity: 'sensor.pv_string_1_power' },
      { type: 'solar', entity: 'sensor.pv_string_2_power' },
      { type: 'grid', entity: 'sensor.grid_power' },
    ],
    home: { entity: 'sensor.home_power' },
    consumers: Array.from({ length: count }, (_, i) => ({
      entity: `sensor.load_${i + 1}_power`,
      name: `Load ${i + 1}`,
    })),
    ...extra,
  };
}

export function exampleStates(count: number, seed = 0): Record<string, HassEntity> {
  const states: Record<string, HassEntity> = {
    'sensor.pv_string_1_power': power(2400 + seed),
    'sensor.pv_string_2_power': power(1.6, 'kW'),
    'sensor.grid_power': power(-900 + seed),
    'sensor.home_power': power(3100 + seed),
  };
  for (let i = 0; i < count; i++)
    states[`sensor.load_${i + 1}_power`] = power(20 + ((i * 53 + seed) % 400));
  return states;
}

/** Mounts a card with a known width (the test DOM never reports sizes). */
export async function mount(config: CardConfig, hass: Hass, width = 600): Promise<any> {
  const card = document.createElement('powerweave-card') as any;
  card.setConfig(config);
  document.body.append(card);
  card._setWidth(width);
  card.hass = hass;
  card._apply();
  await card.updateComplete;
  return card;
}

export const texts = (card: any, selector: string): string[] =>
  Array.from(card.shadowRoot.querySelectorAll(selector), (el: any) => el.textContent.trim());
