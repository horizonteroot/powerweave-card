// Builds demo/index.html (a self-contained playground with simulated data) and, with
// --shoot, renders docs/images/*.png from the real card with Playwright.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as mdi from '@mdi/js';

const root = fileURLToPath(new URL('..', import.meta.url));
const ICONS = [
  'solar-power-variant',
  'solar-power',
  'transmission-tower',
  'battery',
  'engine',
  'home',
  'flash',
  'folder-outline',
  'dots-horizontal-circle-outline',
  'help-circle-outline',
  'chevron-down',
  'history',
  'cash-clock',
  'piggy-bank-outline',
  'lightning-bolt',
  'water-boiler',
  'ev-station',
  'pool',
  'air-conditioner',
  'server',
  'bed',
  'sofa',
  'desk',
  'dishwasher',
  'washing-machine',
  'stove',
  'television',
  'lightbulb-group',
  'arrow-expand',
  'power',
  'leaf',
];
const camel = (name) => 'mdi' + name.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase());
const paths = Object.fromEntries(ICONS.map((name) => ['mdi:' + name, mdi[camel(name)]]));

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>PowerWeave demo</title>
    <style>
      body {
        margin: 0;
        padding: 24px;
        font-family: Roboto, 'Helvetica Neue', Arial, sans-serif;
        background: var(--primary-background-color);
        color: var(--primary-text-color);
        --primary-color: #03a9f4;
        --primary-background-color: #f3f4f6;
        --card-background-color: #ffffff;
        --secondary-background-color: #eef0f3;
        --primary-text-color: #1c1c1e;
        --secondary-text-color: #6b7280;
        --disabled-text-color: #a0a4ab;
        --divider-color: #dfe2e7;
      }
      body.dark {
        --primary-background-color: #0f1115;
        --card-background-color: #1a1d23;
        --secondary-background-color: #252a33;
        --primary-text-color: #e7e9ee;
        --secondary-text-color: #98a0ad;
        --disabled-text-color: #6b7280;
        --divider-color: #323844;
      }
      #host {
        margin: 0 auto;
      }
    </style>
  </head>
  <body>
    <div id="host"></div>
    <script type="module">
      // Query: ?theme=dark&w=920&h=376&lang=es&n=40&at=13:20&tm=150&static&layout=compact
      //        &perf=lite&style=blueprint&display=ambient&metric=grid&place=panel&hidden
      //        &focus&open=focus&orient=vertical&debug&case=night
      const ICONS = ${JSON.stringify(paths)};
      const query = new URLSearchParams(location.search);
      if (query.get('theme') === 'dark') document.body.classList.add('dark');
      if (query.get('at')) {
        const [h, m] = query.get('at').split(':').map(Number);
        const fixed = new Date();
        fixed.setHours(h, m, 0, 0);
        const offset = fixed.getTime() - Date.now();
        const real = Date.now;
        Date.now = () => real() + offset;
      }

      // Stand-in for Home Assistant's card frame: a block with a background.
      customElements.define(
        'ha-card',
        class extends HTMLElement {
          constructor() {
            super();
            this.attachShadow({ mode: 'open' }).innerHTML =
              '<style>:host{display:block;border-radius:14px;background:var(--card-background-color);' +
              'color:var(--primary-text-color);box-shadow:0 1px 3px rgba(0,0,0,.2)}</style><slot></slot>';
          }
        },
      );
      customElements.define(
        'ha-icon',
        class extends HTMLElement {
          static observedAttributes = ['icon'];
          attributeChangedCallback() {
            const size = 'var(--mdc-icon-size,24px)';
            this.style.cssText = 'display:inline-flex;width:' + size + ';height:' + size;
            this.innerHTML =
              '<svg viewBox="0 0 24 24" width="100%" height="100%"><path fill="currentColor" d="' +
              (ICONS[this.getAttribute('icon')] ?? '') +
              '"/></svg>';
          }
        },
      );

      const consumers = [
        ['water_heater', 'Water heater', 'mdi:water-boiler', 1180],
        ['pool_pump', 'Pool pump', 'mdi:pool', 690],
        ['kitchen_ac', 'Kitchen AC', 'mdi:air-conditioner', 540],
        ['critical_loads', 'Critical loads', 'mdi:server', 310],
        ['ev_charger', 'EV charger', 'mdi:ev-station', 0],
        ['living_room', 'Living room', 'mdi:sofa', 120],
        ['office', 'Office', 'mdi:desk', 85],
        ['bedroom_1', 'Bedroom 1', 'mdi:bed', 45],
        ['bedroom_2', 'Bedroom 2', 'mdi:bed', 30],
        ['tv', 'TV', 'mdi:television', 60],
        ['dishwasher', 'Dishwasher', 'mdi:dishwasher', 0],
        ['washing_machine', 'Washing machine', 'mdi:washing-machine', 0],
        ['oven', 'Oven', 'mdi:stove', 0],
      ];
      // ?case=night: one PV string reading a few negative watts, the home at 3 kW and
      // 14 consumers, twelve of them in four folded groups.
      const night = query.get('case') === 'night';
      const extra = night ? 14 : Number(query.get('n') ?? 0);
      for (let i = consumers.length; i < extra; i++)
        consumers.push(['circuit_' + (i + 1), 'Circuit ' + (i + 1), 'mdi:flash', 8 + ((i * 37) % 90)]);

      const power = (id, value, name) => ({
        entity_id: id,
        state: String(Math.round(value * 10) / 10),
        attributes: { unit_of_measurement: 'W', device_class: 'power', friendly_name: name },
      });
      const today = (h, m) => {
        const d = new Date(Date.now());
        d.setHours(h, m, 0, 0);
        return d.toISOString();
      };
      const bell = (hour, peak) => Math.max(0, Math.sin(((hour - 8.2) / 9.5) * Math.PI)) * peak;
      const noise = (seed) => {
        const x = Math.sin(seed * 12.9898) * 43758.5453;
        return x - Math.floor(x);
      };
      // Simulated power of every entity at a given hour of the day.
      function sample(hour, jitter) {
        const out = {};
        let home = 250;
        consumers.forEach(([id, , , base], i) => {
          let value = base * (0.9 + 0.2 * noise(i + jitter));
          if (id === 'water_heater') value = hour > 11 && hour < 15.5 ? value : 0;
          if (id === 'pool_pump') value = hour > 10 && hour < 16 ? value : 0;
          if (id === 'ev_charger') value = hour > 1 && hour < 4 ? 3600 : 0;
          if (id === 'oven') value = hour > 20 && hour < 21 ? 1900 : 0;
          if (id === 'kitchen_ac') value = hour > 12.5 && hour < 22 ? value : 0;
          out['sensor.' + id + '_power'] = value;
          home += value;
        });
        out['sensor.pv_string_1_power'] = bell(hour - 0.6, 2600) * (0.95 + 0.1 * noise(jitter));
        out['sensor.pv_string_2_power'] = bell(hour + 0.7, 1800) * (0.95 + 0.1 * noise(jitter + 1));
        out['sensor.pv_forecast_power'] = bell(hour, 4300);
        if (night) {
          consumers.forEach(([id], i) => {
            out['sensor.' + id + '_power'] = [620, 0, 410, 300, 0, 150, 95, 40, 35, 70, 0, 380, 260, 240][i];
          });
          out['sensor.pv_string_1_power'] = -19.9;
          out['sensor.pv_string_2_power'] = 0;
          home = 3000;
        }
        out['sensor.home_power'] = home;
        out['sensor.grid_power'] =
          home - out['sensor.pv_string_1_power'] - out['sensor.pv_string_2_power'];
        return out;
      }
      const names = {
        'sensor.pv_string_1_power': 'PV string 1',
        'sensor.pv_string_2_power': 'PV string 2',
        'sensor.pv_forecast_power': 'PV forecast',
        'sensor.home_power': 'Home',
        'sensor.grid_power': 'Grid',
      };
      consumers.forEach(([id, name]) => (names['sensor.' + id + '_power'] = name));

      const fixedStates = {
        'sun.sun': {
          state: 'above_horizon',
          attributes: { next_rising: today(8, 12), next_setting: today(17, 46) },
        },
        'switch.water_heater': { state: 'on', attributes: {} },
        'sensor.water_heater_temperature': {
          state: '52.4',
          attributes: { unit_of_measurement: '°C' },
        },
        'sensor.pv_energy_today': { state: '18.4', attributes: { unit_of_measurement: 'kWh' } },
        'sensor.electricity_price': { state: '0.142', attributes: { unit_of_measurement: '€/kWh' } },
        'sensor.electricity_export_price': {
          state: '0.06',
          attributes: { unit_of_measurement: '€/kWh' },
        },
      };
      let tick = 0;
      function makeHass() {
        const now = new Date(Date.now());
        const values = sample(now.getHours() + now.getMinutes() / 60, tick++);
        const states = { ...fixedStates };
        for (const [id, value] of Object.entries(values)) states[id] = power(id, value, names[id]);
        return {
          states,
          locale: { language: query.get('lang') ?? 'en', time_format: '24' },
          config: { currency: 'EUR' },
          callService: (domain, service, data) => {
            const state = fixedStates[data.entity_id];
            if (state) fixedStates[data.entity_id] = { ...state, state: state.state === 'on' ? 'off' : 'on' };
          },
          // Simulated 5-minute statistics so sparklines and the time machine work.
          callWS: async (msg) => {
            const out = {};
            const start = Date.parse(msg.start_time);
            const end = Date.parse(msg.end_time);
            for (const id of msg.statistic_ids) {
              out[id] = [];
              for (let t = Math.floor(start / 300000) * 300000; t < end; t += 300000) {
                const d = new Date(t);
                const all = sample(d.getHours() + d.getMinutes() / 60, Math.floor(t / 300000) % 997);
                if (id in all) out[id].push({ start: t, mean: all[id] });
                else if (id === 'sensor.electricity_price') out[id].push({ start: t, mean: 0.142 });
              }
            }
            return out;
          },
        };
      }

      const config = {
        type: 'custom:powerweave-card',
        title: 'Power',
        origin_model: 'priority',
        max_visible: extra ? 100 : 8,
        price_entity: 'sensor.electricity_price',
        export_price_entity: 'sensor.electricity_export_price',
        chips: [{ entity: 'sensor.pv_energy_today', name: 'PV today', icon: 'mdi:solar-power' }],
        sources: [
          {
            type: 'solar',
            entity: 'sensor.pv_string_1_power',
            name: 'PV string 1',
            forecast_entity: 'sensor.pv_forecast_power',
          },
          { type: 'solar', entity: 'sensor.pv_string_2_power', name: 'PV string 2' },
          { type: 'grid', entity: 'sensor.grid_power' },
        ],
        home: { entity: 'sensor.home_power' },
        consumers: consumers.map(([id, name, icon]) => ({
          entity: 'sensor.' + id + '_power',
          name,
          icon,
          ...(id === 'water_heater'
            ? {
                secondary_entity: 'sensor.water_heater_temperature',
                control_entity: 'switch.water_heater',
                solar_first: true,
              }
            : {}),
          ...(id === 'ev_charger' ? { solar_first: true } : {}),
          ...(id.startsWith('bedroom') ? { group: 'bedrooms' } : {}),
        })),
        groups: [{ id: 'bedrooms', name: 'Bedrooms', icon: 'mdi:bed', collapsed: true }],
      };
      if (night) {
        const groups = ['Climate', 'Kitchen', 'Bedrooms', 'Laundry'];
        config.max_visible = 100;
        config.sources = [config.sources[0], config.sources[2]];
        config.sources[0] = { type: 'solar', entity: 'sensor.pv_string_1_power', name: 'PV' };
        config.groups = groups.map((name, i) => ({ id: 'g' + i, name, collapsed: true }));
        config.consumers.forEach((consumer, i) => {
          delete consumer.group;
          if (i < 12) consumer.group = 'g' + Math.floor(i / 3);
        });
        config.consumers[12].name = 'Plugs';
        config.consumers[13].name = 'Lights';
      }
      if (query.has('debug')) config.debug = true;
      for (const [param, option] of [
        ['orient', 'orientation'],
        ['layout', 'layout'],
        ['perf', 'performance_mode'],
        ['style', 'style'],
        ['display', 'display_mode'],
        ['metric', 'metric'],
      ])
        if (query.get(param)) config[option] = query.get(param);
      if (query.has('focus')) config.focus = true;

      await import('../dist/powerweave-card.js');
      const host = document.getElementById('host');
      host.style.width = (query.get('w') ?? 920) + 'px';
      const card = document.createElement('powerweave-card');
      if (query.get('h')) {
        // A fixed height, as in a sections view.
        host.style.height = query.get('h') + 'px';
        card.layout = 'grid';
      } else if (query.get('place')) card.layout = query.get('place');
      if (query.has('hidden')) host.style.display = 'none';
      card.setConfig(config);
      card.hass = makeHass();
      host.append(card);
      if (!query.has('static')) setInterval(() => (card.hass = makeHass()), 1000);
      if (query.has('tm')) {
        const root = card.shadowRoot;
        setTimeout(() => root.querySelector('.th0').click(), 300);
        setTimeout(() => {
          const bar = root.querySelector('.bar');
          const rect = bar.getBoundingClientRect();
          const x = rect.left + (Number(query.get('tm')) / 288) * rect.width;
          for (const type of ['pointerdown', 'pointerup'])
            bar.dispatchEvent(new PointerEvent(type, { clientX: x, pointerId: 1 }));
        }, 2500);
      }
      if (query.get('open')) {
        // ?open=focus opens the focus view of the first row, ?open=dialog the wide view.
        const selector = query.get('open') === 'focus' ? '[data-n="c0"]' : '.tb:not(.tv):not(.th0)';
        setTimeout(() => card.shadowRoot.querySelector(selector)?.click(), 1500);
      }
      window.card = card;
    </script>
  </body>
</html>
`;
writeFileSync(join(root, 'demo/index.html'), html);
console.log('demo/index.html written');

if (process.argv.includes('--shoot')) {
  const { launch, serve } = await import('./browser.mjs');
  const { server, base } = await serve();
  const shots = (process.env.SHOTS ? JSON.parse(process.env.SHOTS) : null) ?? [
    ['docs/images/preview.png', '?theme=dark&w=920&at=13:20&static', 968, 600],
    ['docs/images/preview-light.png', '?w=920&at=13:20&static', 968, 600],
    ['docs/images/preview-time-machine.png', '?theme=dark&w=920&at=19:30&tm=150&static', 968, 690],
    ['docs/images/preview-compact.png', '?theme=dark&w=400&h=376&at=13:20&static', 448, 424],
    ['docs/images/preview-mobile.png', '?w=390&at=13:20&static', 438, 700],
    ['docs/images/preview-mini.png', '?theme=dark&w=400&h=184&at=13:20&static', 448, 232],
    ['docs/images/preview-tile.png', '?w=200&h=120&at=13:20&static&metric=grid', 248, 168],
    ['docs/images/preview-panel.png', '?theme=dark&w=1200&place=panel&at=13:20&static', 1248, 640],
    ['docs/images/preview-blueprint.png', '?w=920&at=13:20&static&style=blueprint', 968, 600],
    [
      'docs/images/preview-ambient.png',
      '?theme=dark&w=920&at=13:20&static&display=ambient',
      968,
      600,
    ],
    [
      'docs/images/preview-focus.png',
      '?theme=dark&w=920&at=13:20&static&focus&open=focus',
      968,
      600,
    ],
  ];
  const browser = await launch();
  for (const [out, search, width, height] of shots) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
    page.on('console', (msg) => {
      if (/warning|error/.test(msg.type()) && !/favicon|404/.test(msg.text()))
        console.log('  page:', msg.text());
    });
    page.on('pageerror', (err) => console.log('  page error:', err.message));
    await page.goto(base + search);
    await page.waitForTimeout(Number(process.env.WAIT ?? 3500));
    await page.screenshot({ path: join(root, out) });
    await page.close();
    console.log(out);
  }
  await browser.close();
  server.close();
}
