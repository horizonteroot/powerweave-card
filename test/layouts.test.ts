import { readdirSync, readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { normalize } from '../src/config';
import { dayPath } from '../src/lazy/focus';
import { LIMITS, pickLayout } from '../src/mode';
import { curve, styles } from '../src/styles';
import type { CardConfig } from '../src/types';
import { example, exampleStates, hassOf, mount, power, texts } from './helpers';

afterEach(() => {
  document.body.innerHTML = '';
  localStorage.clear();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

const nodes = (card: any): number => card.shadowRoot.querySelectorAll('*').length;
const stage = (card: any) => card.shadowRoot.querySelector('.stage');
const big = (extra: Partial<CardConfig> = {}) => example(40, extra);
/** 40 consumers and a home that draws more than they add up to, so "Untracked" shows. */
const hass40 = () => hassOf({ ...exampleStates(40), 'sensor.home_power': power(12, 'kW') });

describe('automatic layout', () => {
  it('picks by the width of the card', () => {
    expect(pickLayout('auto', 1200, 0)).toBe('wide');
    expect(pickLayout('auto', LIMITS.wide, 0)).toBe('wide');
    expect(pickLayout('auto', LIMITS.wide - 1, 0)).toBe('compact');
    expect(pickLayout('auto', 400, 0)).toBe('compact');
    expect(pickLayout('auto', LIMITS.mini - 1, 0)).toBe('mini');
  });

  it('picks by the height when the dashboard fixes it', () => {
    expect(pickLayout('auto', 400, 376)).toBe('compact');
    expect(pickLayout('auto', 400, 184)).toBe('mini');
    expect(pickLayout('auto', 1200, 184)).toBe('mini');
    expect(pickLayout('auto', 200, 120)).toBe('tile');
    expect(pickLayout('auto', 1200, 120)).toBe('tile');
  });

  it('needs 16 px beyond a limit to change, so it never flickers', () => {
    expect(pickLayout('auto', 630, 0, 'wide')).toBe('wide');
    expect(pickLayout('auto', 623, 0, 'wide')).toBe('compact');
    expect(pickLayout('auto', 650, 0, 'compact')).toBe('compact');
    expect(pickLayout('auto', 656, 0, 'compact')).toBe('wide');
    expect(pickLayout('auto', 370, 0, 'mini')).toBe('mini');
    expect(pickLayout('auto', 376, 0, 'mini')).toBe('compact');
    expect(pickLayout('auto', 400, 160, 'tile')).toBe('tile');
    expect(pickLayout('auto', 400, 170, 'tile')).toBe('mini');
  });

  it('obeys a fixed layout and accepts "extended" for wide', () => {
    expect(pickLayout('tile', 1200, 0)).toBe('tile');
    expect(pickLayout('wide', 200, 100)).toBe('wide');
    expect(normalize({ type: 'x', layout: 'extended' as never }).layout).toBe('wide');
  });

  it('switches layout when the card is resized', async () => {
    const card = await mount(big(), hass40(), 1200);
    const sizes: [number, number, string][] = [
      [1200, 0, 'wide'],
      [400, 376, 'compact'],
      [400, 184, 'mini'],
      [200, 120, 'tile'],
      [1200, 0, 'wide'],
    ];
    for (const [width, height, mode] of sizes) {
      card.layout = height ? 'grid' : undefined;
      card._setSize(width, height);
      await card.updateComplete;
      expect(card._mode, `${width} x ${height}`).toBe(mode);
    }
    expect(stage(card)).not.toBeNull();
  });
});

describe('layouts with 40 consumers', () => {
  it('wide at 1200 px shows everything', async () => {
    const card = await mount(big({ price_entity: 'sensor.price' }), hass40(), 1200);
    const root = card.shadowRoot;
    expect(card._mode).toBe('wide');
    expect(root.querySelectorAll('.ns')).toHaveLength(3);
    expect(root.querySelectorAll('.nc')).toHaveLength(10);
    expect(root.querySelector('.sky')).not.toBeNull();
    expect(root.querySelector('.th0')).not.toBeNull();
    expect(stage(card).classList.contains('spk')).toBe(true);
    expect(stage(card).classList.contains('sx')).toBe(true);
    expect(root.querySelectorAll('.chip')).toHaveLength(2);
    expect(texts(card, '.nc .s2').some((text) => /% solar/.test(text))).toBe(true);
    expect(root.querySelector('.td')).toBeNull();
  });

  it('wide in a panel view adds the column with the day', async () => {
    const card = await mount(big(), hass40(), 1200, 0, 'panel');
    expect(texts(card, '.td .dr')).toHaveLength(5);
    expect(texts(card, '.td .th')).toEqual(['Today']);
  });

  it('compact at 400 x 376 keeps the top five, without extras', async () => {
    const states = exampleStates(40);
    states['sensor.home_power'] = power(12, 'kW');
    const card = await mount(big({ price_entity: 'sensor.price' }), hassOf(states), 400, 376);
    const root = card.shadowRoot;
    expect(card._mode).toBe('compact');
    expect(stage(card).classList.contains('cm')).toBe(true);
    expect(stage(card).classList.contains('cp')).toBe(false);
    const names = texts(card, '.nc .nm');
    expect(names).toHaveLength(7);
    expect(names[5]).toBe('Others (35)');
    expect(names[6]).toBe('Untracked');
    // Origin only as the colour of the band: no "% solar" texts.
    expect(root.querySelector('.nc .s2')).toBeNull();
    expect(root.querySelectorAll('.f.og').length).toBeGreaterThan(0);
    expect(root.querySelectorAll('.chip')).toHaveLength(1);
    for (const selector of ['.sky', '.th0', '.pt', '.td', '.ct'])
      expect(root.querySelector(selector), selector).toBeNull();
    expect(stage(card).classList.contains('spk')).toBe(false);
    expect(root.querySelector('button[title="Open the full view"]')).not.toBeNull();
    // The drawing fits the fixed height.
    expect(card._L.h).toBeLessThanOrEqual(376 - 22 - 46);
  });

  it('compact stacks vertically on a phone, with Now and Today', async () => {
    const card = await mount(big(), hass40(), 390);
    const root = card.shadowRoot;
    expect(card._mode).toBe('compact');
    expect(stage(card).classList.contains('cp')).toBe(true);
    for (const row of root.querySelectorAll('.nc'))
      expect(parseFloat(row.style.height)).toBeGreaterThanOrEqual(44);
    expect(texts(card, '.tv')).toEqual(['Now', 'Today']);
    root.querySelectorAll('.tv')[1].click();
    expect(root.querySelector('ha-card').hasAttribute('today')).toBe(true);
    // A swipe to the right goes back to "Now".
    const cardEl = root.querySelector('ha-card');
    const pointer = (type: string, x: number) =>
      cardEl.dispatchEvent(
        Object.assign(new Event(type, { bubbles: true }), { clientX: x, clientY: 5 }),
      );
    pointer('pointerdown', 40);
    pointer('pointerup', 200);
    expect(cardEl.hasAttribute('today')).toBe(false);
    pointer('pointerdown', 200);
    pointer('pointerup', 40);
    expect(cardEl.hasAttribute('today')).toBe(true);
  });

  it('compact can be forced horizontal or vertical', async () => {
    const flat = await mount(big({ orientation: 'horizontal' }), hass40(), 390);
    expect(stage(flat).classList.contains('cp')).toBe(false);
    const tall = await mount(big({ layout: 'compact', orientation: 'vertical' }), hass40(), 600);
    expect(stage(tall).classList.contains('cp')).toBe(true);
  });

  it('mini at 400 x 184 is a row of figures and three bars', async () => {
    const card = await mount(big(), hassOf(exampleStates(40)), 400, 184);
    const root = card.shadowRoot;
    expect(card._mode).toBe('mini');
    expect(texts(card, '.mc .mv')).toEqual(['4.0 kW', '900 W', '3.1 kW']);
    expect(texts(card, '.mc .ml')).toEqual([
      'Exporting 900 W',
      'Exporting',
      'Self-sufficiency 100 %',
    ]);
    expect(root.querySelectorAll('.mb')).toHaveLength(3);
    expect(root.querySelector('.mb i').style.transform).toMatch(/^scaleX\(0\.\d+\)$/);
    for (const selector of ['svg', '.stage', '.pt', '.sky'])
      expect(root.querySelector(selector), selector).toBeNull();
    expect(nodes(card)).toBeLessThan(40);
  });

  it('tile at 200 x 120 shows one metric with its context', async () => {
    const states = exampleStates(40);
    states['sensor.battery_power'] = power(-600);
    states['sensor.battery_soc'] = { state: '81', attributes: { unit_of_measurement: '%' } };
    const expected: Record<string, [string, string]> = {
      home: ['3.1 kW', 'Self-sufficiency 100 %'],
      solar: ['4.0 kW', 'Exporting 900 W'],
      grid: ['900 W', 'Exporting'],
      self_consumption: ['100 %', 'Exporting 900 W'],
      battery: ['600 W', 'Charging · 81.0 %'],
    };
    for (const [metric, [value, context]] of Object.entries(expected)) {
      const config = big({ metric: metric as CardConfig['metric'] });
      config.sources!.push({
        type: 'battery',
        entity: 'sensor.battery_power',
        soc_entity: 'sensor.battery_soc',
      });
      const card = await mount(config, hassOf(states), 200, 120);
      expect(card._mode).toBe('tile');
      expect(texts(card, '.tile .mv'), metric).toEqual([value]);
      expect(texts(card, '.tile .tc'), metric).toEqual([context]);
      expect(nodes(card)).toBeLessThan(10);
      card.remove();
    }
  });

  it('updates mini and tile without rendering again', async () => {
    const states = exampleStates(40);
    const card = await mount(big({ layout: 'tile', metric: 'grid' }), hassOf(states), 200, 120);
    const render = vi.spyOn(card, 'requestUpdate');
    card.hass = hassOf({ ...states, 'sensor.grid_power': power(450) });
    expect(render).not.toHaveBeenCalled();
    expect(texts(card, '.tile .mv')).toEqual(['450 W']);
    expect(texts(card, '.tile .tc')).toEqual(['Importing']);
  });

  it('tells the dashboard which size each layout wants', () => {
    const options = (layout?: string) => {
      const card = document.createElement('powerweave-card') as any;
      card.setConfig(example(2, layout ? { layout: layout as CardConfig['layout'] } : {}));
      return card.getGridOptions();
    };
    expect(options()).toEqual({ columns: 12, rows: 6, min_columns: 6, min_rows: 3 });
    expect(options('compact')).toEqual(options());
    expect(options('mini')).toMatchObject({ columns: 12, rows: 3 });
    expect(options('tile')).toMatchObject({ columns: 4, rows: 2 });
    expect(options('wide')).toMatchObject({ columns: 'full' });
  });
});

describe('effects follow the layout', () => {
  it('keeps sky, sparklines and time machine for the wide layout unless set by hand', async () => {
    const auto = await mount(big({ layout: 'compact' }), hass40(), 700);
    expect(auto.shadowRoot.querySelector('.sky')).toBeNull();
    expect(auto.shadowRoot.querySelector('.th0')).toBeNull();
    const forced = await mount(
      big({ layout: 'compact', sky: true, time_machine: true }),
      hass40(),
      700,
    );
    expect(forced.shadowRoot.querySelector('.sky')).not.toBeNull();
    expect(forced.shadowRoot.querySelector('.th0')).not.toBeNull();
    const off = await mount(big({ sky: false }), hass40(), 1200);
    expect(off.shadowRoot.querySelector('.sky')).toBeNull();
  });

  it('asks for sparkline history only when it is visible and wide', async () => {
    const callWS = vi.fn(() => new Promise(() => {}));
    const hass = { ...hass40(), callWS: callWS as never };
    const compact = await mount(big(), hass, 400, 376);
    expect(compact._spFilled).toBe(false);
    const hidden = document.createElement('powerweave-card') as any;
    hidden.setConfig(big());
    hidden._visible = false;
    document.body.append(hidden);
    hidden.hass = hass;
    hidden._setSize(1200, 0);
    await hidden.updateComplete;
    expect(hidden._spFilled).toBe(false);
    hidden._visible = true;
    hidden._setActive();
    expect(hidden._spFilled).toBe(true);
  });

  it('draws particles in compact only in full performance', async () => {
    const auto = await mount(example(3), hassOf(exampleStates(3)), 400, 376);
    expect(auto.shadowRoot.querySelector('.pt')).toBeNull();
    const full = await mount(
      example(3, { performance_mode: 'full' }),
      hassOf(exampleStates(3)),
      400,
      376,
    );
    expect(full.shadowRoot.querySelectorAll('.pt').length).toBeGreaterThan(0);
  });
});

describe('lightness', () => {
  it('stays under 300 nodes in the worst demo case', async () => {
    // Every effect on and 40 consumers, none folded: more than any real dashboard.
    const config = big({
      max_visible: 100,
      title: 'Power',
      origin_model: 'priority',
      performance_mode: 'full',
      price_entity: 'sensor.price',
      chips: [{ entity: 'sensor.energy' }],
    });
    config.sources![0].forecast_entity = 'sensor.forecast';
    config.consumers![0].control_entity = 'switch.load_1';
    config.consumers![0].solar_first = true;
    const card = await mount(config, hass40(), 1200, 0, 'panel');
    expect(card.shadowRoot.querySelectorAll('.nc')).toHaveLength(41);
    expect(card.shadowRoot.querySelector('.td')).not.toBeNull();
    const count = nodes(card);
    console.log(`worst case: ${count} nodes`);
    expect(count).toBeLessThanOrEqual(300);
    // The second line of a long list is still there, as an attribute.
    expect(card.shadowRoot.querySelector('.nc .nm').getAttribute('data-s')).toMatch(/% solar/);
  });

  it('stays under 300 nodes with 16 split flows and two particles each', async () => {
    const config = example(15, { max_visible: 100, performance_mode: 'full' });
    const card = await mount(config, hassOf(exampleStates(15)), 1200);
    expect(card.shadowRoot.querySelectorAll('.bs')).toHaveLength(16);
    expect(card.shadowRoot.querySelectorAll('.pt')).toHaveLength(2 * 19);
    expect(nodes(card)).toBeLessThanOrEqual(300);
  });

  it('runs no frame and no timer while it is hidden', async () => {
    vi.useFakeTimers();
    const states = exampleStates(40);
    const card = await mount(
      big({ update_interval: 500, smoothing: 400, performance_mode: 'full' }),
      hassOf(states),
      1200,
    );
    card._visible = false;
    card._setActive();
    const frame = vi.spyOn(window, 'requestAnimationFrame');
    const timeout = vi.spyOn(window, 'setTimeout');
    const interval = vi.spyOn(window, 'setInterval');
    for (let i = 0; i < 30; i++) {
      card.hass = hassOf({ ...states, 'sensor.home_power': power(7000 + i * 100) });
      vi.advanceTimersByTime(1000);
    }
    expect(frame).not.toHaveBeenCalled();
    expect(timeout).not.toHaveBeenCalled();
    expect(interval).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
    expect(stage(card).hasAttribute('paused')).toBe(true);
    // Back on screen it catches up at once.
    card._visible = true;
    card._setActive();
    await card.updateComplete;
    vi.advanceTimersByTime(600);
    expect(texts(card, '.nh .v')).toEqual(['9.9 kW']);
    expect(stage(card).hasAttribute('paused')).toBe(false);
  });

  it('never uses a timer of its own while visible either, only the update throttle', async () => {
    const interval = vi.spyOn(window, 'setInterval');
    await mount(big({ display_mode: 'ambient' }), hass40(), 1200);
    expect(interval).not.toHaveBeenCalled();
  });

  it('animates nothing but transform and opacity, with no filters or new CSS', () => {
    const sheets = [String(styles)];
    for (const name of readdirSync('src/lazy'))
      sheets.push(readFileSync('src/lazy/' + name, 'utf8'));
    const all = sheets.join('\n');
    for (const banned of [
      /\bfilter\s*:\s*[a-z]/,
      /backdrop-filter/,
      /blur\(/,
      /<filter/,
      /color-mix\(/,
      /oklch\(/,
      /:has\(/,
      /@font-face/,
      /@import/,
    ])
      expect(all, String(banned)).not.toMatch(banned);
    const css = String(styles);
    for (const [, body] of css.matchAll(/@keyframes\s+[\w-]+\s*\{((?:[^{}]*\{[^{}]*\})*)[^{}]*\}/g))
      for (const [, property] of body.matchAll(/([\w-]+)\s*:/g))
        expect(['transform', 'opacity']).toContain(property);
    for (const [, value] of css.matchAll(/transition\s*:\s*([^;]+);/g))
      expect(value).toMatch(/^(opacity|transform)\b/);
    // will-change is only ever set on a running animation.
    expect(css).not.toMatch(/will-change/);
    expect(css).toMatch(/contain:\s*layout paint style/);
    expect(css).toMatch(/tabular-nums/);
    // No nesting: every "&" would be one.
    expect(css).not.toContain('&');
  });

  it('moves each particle with a single animation that the compositor can run', () => {
    const css = String(styles);
    // One animation on the element; none on the dot inside it.
    expect(css).toMatch(/\.pt\s*\{[^}]*animation:\s*px /);
    expect(css).not.toMatch(/::(before|after)\s*\{[^}]*animation(-name)?\s*:\s*p[xy]\b/);
    for (const name of ['px', 'py']) {
      const body = css.slice(css.indexOf(`@keyframes ${name}{`));
      const frames = body.slice(0, body.indexOf('}}') + 1).match(/[\d.]+%\{/g)!;
      expect(frames).toHaveLength(21);
      expect(frames[0]).toBe('0%{');
      expect(frames[20]).toBe('100%{');
    }
    expect(css).toContain('0%{transform:translate(calc(var(--dx)*0),calc(var(--dy)*0));opacity:0}');
    expect(css).toContain(
      '50%{transform:translate(calc(var(--dx)*0.5),calc(var(--dy)*0.5));opacity:1}',
    );
  });

  it('follows the flow curve', () => {
    expect(curve(0)).toBeCloseTo(0, 5);
    expect(curve(1)).toBeCloseTo(1, 5);
    expect(curve(0.5)).toBeCloseTo(0.5, 5);
    // Flat at both ends, steep in the middle, symmetric and always rising.
    expect(curve(0.1)).toBeLessThan(0.05);
    for (let i = 1; i <= 20; i++) {
      expect(curve(i / 20)).toBeGreaterThan(curve((i - 1) / 20));
      expect(curve(i / 20) + curve(1 - i / 20)).toBeCloseTo(1, 4);
    }
  });

  it('goes lite on its own on slow devices and when asked', async () => {
    const lite = await mount(
      example(3, { performance_mode: 'lite' }),
      hassOf(exampleStates(3)),
      1200,
    );
    expect(lite.shadowRoot.querySelector('ha-card').hasAttribute('lite')).toBe(true);
    expect(lite.shadowRoot.querySelector('.pt')).toBeNull();
    const cores = vi.spyOn(navigator, 'hardwareConcurrency', 'get').mockReturnValue(4);
    const slow = await mount(example(3), hassOf(exampleStates(3)), 1200);
    expect(slow.shadowRoot.querySelector('ha-card').hasAttribute('lite')).toBe(true);
    cores.mockReturnValue(8);
    const fast = await mount(example(3), hassOf(exampleStates(3)), 1200);
    expect(fast.shadowRoot.querySelector('ha-card').hasAttribute('lite')).toBe(false);
    expect(fast.shadowRoot.querySelectorAll('.pt').length).toBeGreaterThan(0);
    const full = await mount(
      example(3, { performance_mode: 'full' }),
      hassOf(exampleStates(3)),
      1200,
    );
    cores.mockReturnValue(2);
    full.setConfig(example(3, { performance_mode: 'full' }));
    expect(full._lite).toBe(false);
  });
});

describe('moments and controls', () => {
  it('pulses once when a consumer crosses its threshold upward', async () => {
    const states = exampleStates(2);
    const config = example(2, {
      sort_by_power: false,
      pulse_threshold: 1000,
      performance_mode: 'full',
    });
    config.consumers![1].threshold = 300;
    const card = await mount(config, hassOf(states), 1200);
    const rows = card.shadowRoot.querySelectorAll('.nc');
    expect(rows[0].hasAttribute('pulse')).toBe(false);
    card.hass = hassOf({
      ...states,
      'sensor.load_1_power': power(900),
      'sensor.load_2_power': power(350),
    });
    expect(rows[0].hasAttribute('pulse')).toBe(false);
    expect(rows[1].hasAttribute('pulse')).toBe(true);
    card.hass = hassOf({
      ...states,
      'sensor.load_1_power': power(1500),
      'sensor.load_2_power': power(350),
    });
    expect(rows[0].hasAttribute('pulse')).toBe(true);
  });

  it('does not pulse in lite performance or with moments off', async () => {
    const states = exampleStates(1);
    for (const extra of [
      { performance_mode: 'lite' },
      { moments: false, performance_mode: 'full' },
    ]) {
      const card = await mount(
        example(1, { title: 'Power', ...extra } as Partial<CardConfig>),
        hassOf(states),
        1200,
      );
      card.hass = hassOf({ ...states, 'sensor.load_1_power': power(2500) });
      expect(card.shadowRoot.querySelector('.nc').hasAttribute('pulse')).toBe(false);
      expect(texts(card, '.bd')).toEqual(extra.moments === false ? [''] : ['Exporting']);
    }
  });

  it('shows the "100 % solar" and "Exporting" badges', async () => {
    const states = exampleStates(1);
    const card = await mount(example(1, { title: 'Power' }), hassOf(states), 1200);
    expect(texts(card, '.bd')).toEqual(['Exporting']);
    card.hass = hassOf({
      ...states,
      'sensor.grid_power': power(0),
      'sensor.home_power': power(4000),
    });
    expect(texts(card, '.bd')).toEqual(['100 % solar']);
    card.hass = hassOf({
      ...states,
      'sensor.grid_power': power(800),
      'sensor.home_power': power(4800),
    });
    expect(texts(card, '.bd')).toEqual(['']);
  });

  it('marks a grid outage from its entity or from a missing grid power', async () => {
    const states = exampleStates(1);
    const config = example(1, { title: 'Power' });
    config.sources![2].outage_entity = 'binary_sensor.grid_outage';
    const card = await mount(config, hassOf(states), 1200);
    const grid = card.shadowRoot.querySelector('[data-n="s2"]');
    expect(grid.hasAttribute('out')).toBe(false);
    card.hass = hassOf({ ...states, 'binary_sensor.grid_outage': { state: 'on', attributes: {} } });
    expect(grid.hasAttribute('out')).toBe(true);
    expect(card.shadowRoot.querySelector('[data-f="s2"]').hasAttribute('out')).toBe(true);
    expect(texts(card, '.bd')).toEqual(['Grid outage']);
    expect(card.shadowRoot.querySelector('.bd').hasAttribute('warn')).toBe(true);
    card.hass = hassOf({
      ...states,
      'binary_sensor.grid_outage': { state: 'off', attributes: {} },
    });
    expect(grid.hasAttribute('out')).toBe(false);

    const plain = await mount(example(1, { title: 'Power' }), hassOf(states), 1200);
    plain.hass = hassOf({ ...states, 'sensor.grid_power': power('unavailable') });
    expect(plain.shadowRoot.querySelector('[data-n="s2"]').hasAttribute('out')).toBe(true);
    expect(texts(plain, '.bd')).toEqual(['Grid outage']);
  });

  it('toggles the control entity, asking first when told to', async () => {
    const states = { ...exampleStates(2), 'switch.load_1': { state: 'on', attributes: {} } };
    const config = example(2, { sort_by_power: false });
    config.consumers![0].control_entity = 'switch.load_1';
    config.consumers![1].control_entity = 'button.load_2';
    config.consumers![1].control_confirm = true;
    const callService = vi.fn();
    const card = await mount(config, { ...hassOf(states), callService }, 1200);
    const seen: unknown[] = [];
    card.addEventListener('hass-more-info', (ev: any) => seen.push(ev.detail));
    const buttons = card.shadowRoot.querySelectorAll('.ct');
    expect(buttons).toHaveLength(2);
    expect(buttons[0].hasAttribute('on')).toBe(true);
    buttons[0].click();
    expect(callService).toHaveBeenLastCalledWith('switch', 'toggle', {
      entity_id: 'switch.load_1',
    });
    const confirm = vi.fn(() => false);
    window.confirm = confirm;
    buttons[1].click();
    expect(callService).toHaveBeenCalledTimes(1);
    confirm.mockReturnValue(true);
    buttons[1].click();
    expect(callService).toHaveBeenLastCalledWith('button', 'press', { entity_id: 'button.load_2' });
    // The button never triggers the tap action of its row.
    expect(seen).toHaveLength(0);
    card.hass = {
      ...hassOf({ ...states, 'switch.load_1': { state: 'off', attributes: {} } }),
      callService,
    };
    expect(buttons[0].hasAttribute('on')).toBe(false);
  });

  it('opens the focus view on tap when asked', async () => {
    const config = example(2, { sort_by_power: false, focus: true });
    config.consumers![1].tap_action = { action: 'more-info' };
    const card = await mount(config, hassOf(exampleStates(2)), 1200);
    const open = vi.spyOn(card, '_openFocus').mockResolvedValue(undefined);
    const seen: unknown[] = [];
    card.addEventListener('hass-more-info', (ev: any) => seen.push(ev.detail));
    card.shadowRoot.querySelector('[data-n="c0"]').click();
    expect(open).toHaveBeenCalledTimes(1);
    card.shadowRoot.querySelector('[data-n="c1"]').click();
    expect(open).toHaveBeenCalledTimes(1);
    expect(seen).toHaveLength(1);

    const single = example(1);
    single.consumers![0].tap_action = { action: 'focus' };
    const other = await mount(single, hassOf(exampleStates(1)), 1200);
    const openOther = vi.spyOn(other, '_openFocus').mockResolvedValue(undefined);
    other.shadowRoot.querySelector('[data-n="c0"]').click();
    expect(openOther).toHaveBeenCalledTimes(1);
  });

  it('draws the day of the focus view in at most 60 points', () => {
    const series = new Float32Array(288).map((_, i) => (i > 100 && i < 200 ? 500 : 0));
    const d = dayPath(series);
    expect(d.split('L')).toHaveLength(60);
    expect(d.startsWith('M0 38.0')).toBe(true);
    expect(d).toContain('L30 2.0');
    expect(dayPath(new Float32Array(288))).toBe('');
  });
});

describe('ambient display and styles', () => {
  it('marks the card for the ambient display and dims it at night', async () => {
    const now = Date.now();
    const sun = (rising: number, setting: number) => ({
      state: 'x',
      attributes: {
        next_rising: new Date(now + rising * 3600000).toISOString(),
        next_setting: new Date(now + setting * 3600000).toISOString(),
      },
    });
    const day = { ...exampleStates(2), 'sun.sun': sun(20, 4) };
    const card = await mount(example(2, { display_mode: 'ambient' }), hassOf(day), 1200);
    const el = card.shadowRoot.querySelector('ha-card');
    expect(el.hasAttribute('amb')).toBe(true);
    expect(el.hasAttribute('dim')).toBe(false);
    const night = await mount(
      example(2, { display_mode: 'ambient' }),
      hassOf({ ...day, 'sun.sun': sun(6, 14) }),
      1200,
    );
    expect(night.shadowRoot.querySelector('ha-card').hasAttribute('dim')).toBe(true);
    expect(night.shadowRoot.querySelector('ha-card').style.transform).toMatch(
      /^translate\(-?\d+px, ?-?\d+px\)$/,
    );
  });

  it('applies the chosen style', async () => {
    for (const style of ['aurora', 'minimal', 'blueprint'] as const) {
      const card = await mount(example(2, { style }), hassOf(exampleStates(2)), 1200);
      expect(card.shadowRoot.querySelector('ha-card').dataset.st).toBe(style);
    }
    expect(String(styles)).toContain("[data-st='blueprint']");
  });
});
