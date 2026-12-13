import { expect, it } from 'vitest';
import { example, hassOf, mount, power } from '../test/helpers';
import type { HassEntity } from '../src/types';

const CONSUMERS = 40;
const ROUNDS = 3000;
const WARMUP = 300;

/** A full set of new state objects, as if every sensor had reported a new value. */
function states(tick: number): Record<string, HassEntity> {
  const out: Record<string, HassEntity> = {
    'sensor.pv_string_1_power': power(2400 + (tick % 50)),
    'sensor.pv_string_2_power': power(1600 + (tick % 30)),
    'sensor.grid_power': power(-900 + (tick % 200)),
    'sensor.home_power': power(9000 + (tick % 100)),
  };
  for (let i = 0; i < CONSUMERS; i++)
    out[`sensor.load_${i + 1}_power`] = power(100 + i * 20 + ((tick * (i + 3)) % 17));
  return out;
}

function measure(run: (tick: number) => void): { mean: number; p95: number } {
  for (let i = 0; i < WARMUP; i++) run(i);
  const times: number[] = [];
  for (let i = 0; i < ROUNDS; i++) {
    const start = performance.now();
    run(WARMUP + i);
    times.push(performance.now() - start);
  }
  times.sort((a, b) => a - b);
  return {
    mean: times.reduce((a, b) => a + b, 0) / times.length,
    p95: times[Math.floor(times.length * 0.95)],
  };
}

it(`updates ${CONSUMERS} consumers in under 1.5 ms`, async () => {
  // Every consumer visible, no folding, origin tracing (with solar-first consumers)
  // and sparklines on: the worst case for an update.
  const config = example(CONSUMERS, {
    max_visible: 100,
    sort_by_power: false,
    origin_model: 'priority',
    sparklines: true,
    performance_mode: 'full',
    price_entity: 'sensor.price',
  });
  for (let i = 0; i < CONSUMERS; i += 4) config.consumers![i].solar_first = true;
  const first = states(0);
  first['sensor.price'] = { state: '0.14', attributes: { unit_of_measurement: '€/kWh' } };
  const card = await mount(config, hassOf(first), 1200);
  expect(card.shadowRoot.querySelectorAll('.nc').length).toBeGreaterThanOrEqual(CONSUMERS);
  expect(card.shadowRoot.querySelector('.stage').classList.contains('spk')).toBe(true);
  expect(card.shadowRoot.querySelectorAll('.og').length).toBeGreaterThanOrEqual(CONSUMERS);

  // 1. Every entity changed: model, texts, widths and speeds are all rewritten.
  const full = measure((tick) => {
    card.hass = hassOf(states(tick));
  });

  // 2. Only entities the card does not use changed: the setter must return at once.
  const same = states(1);
  card.hass = hassOf(same);
  const idle = measure((tick) => {
    card.hass = hassOf({ ...same, 'sensor.unrelated': power(tick) });
  });

  // 3. One frame of the smoothing tween, with every value in motion.
  for (const item of card._items) item.from = item.to * 0.8;
  const frame = measure((tick) => card._paint((tick % 10) / 10));

  // 4. The once-a-minute redraw of every sparkline.
  for (const buffer of card._sp) for (let j = 0; j < buffer.length; j++) buffer[j] = (j * 7) % 90;
  const sparks = measure(() => {
    card._sparkDirty = true;
    card._statics(card._m);
  });

  // 5. The simple layouts: a handful of texts.
  const simple = async (layout: 'compact' | 'mini' | 'tile', width: number, height: number) => {
    const small = await mount({ ...config, layout }, hassOf(states(0)), width, height);
    return measure((tick) => {
      small.hass = hassOf(states(tick));
    });
  };
  const compact = await simple('compact', 400, 376);
  const mini = await simple('mini', 400, 184);
  const tile = await simple('tile', 200, 120);

  const row = (name: string, r: { mean: number; p95: number }) =>
    `${name.padEnd(46)} mean ${r.mean.toFixed(4)} ms   p95 ${r.p95.toFixed(4)} ms`;
  console.log(
    [
      '',
      `PowerWeave update benchmark (wide 1200 px, ${CONSUMERS} consumers, origin and sparklines on, ${ROUNDS} rounds, happy-dom)`,
      row('full update, every entity changed', full),
      row('hass set, only unrelated entities changed', idle),
      row('one smoothing frame', frame),
      row('sparkline redraw, once a minute', sparks),
      row('compact 400 x 376, every entity changed', compact),
      row('mini, every entity changed', mini),
      row('tile, every entity changed', tile),
      '',
    ].join('\n'),
  );
  expect(full.mean).toBeLessThan(1.5);
});
