import { afterEach, describe, expect, it, vi } from 'vitest';
import { example, exampleStates, hassOf, mount, power, texts } from './helpers';

afterEach(() => {
  document.body.innerHTML = '';
  localStorage.clear();
  vi.useRealTimers();
});

describe('rendering', () => {
  for (const count of [0, 1, 8, 40]) {
    it(`renders ${count} consumers`, async () => {
      const card = await mount(
        example(count, { max_visible: 100, show_untracked: false }),
        hassOf(exampleStates(count)),
      );
      const root = card.shadowRoot;
      expect(root.querySelectorAll('.ns')).toHaveLength(3);
      expect(root.querySelectorAll('.nh')).toHaveLength(1);
      expect(root.querySelectorAll('.nc')).toHaveLength(count);
      expect(root.querySelectorAll('.f')).toHaveLength(3 + count);
      expect(texts(card, '.nh .v')).toEqual(['3.1 kW']);
      expect(texts(card, '.ns .v')).toEqual(['2.4 kW', '1.6 kW', '900 W']);
      for (const value of texts(card, '.nc .v')) expect(value).toMatch(/^\d+ W$/);
      expect(card.getCardSize()).toBeGreaterThan(2);
    });
  }

  it('folds the smallest consumers into "Others" by default', async () => {
    const states = exampleStates(40);
    states['sensor.home_power'] = power(12, 'kW');
    const card = await mount(example(40), hassOf(states));
    const names = texts(card, '.nc .nm');
    expect(names).toHaveLength(10);
    expect(names).toContain('Others (32)');
    expect(names).toContain('Untracked');
  });

  it('marks direction, widths and labels on the flows', async () => {
    const card = await mount(example(2), hassOf(exampleStates(2)));
    const root = card.shadowRoot;
    const grid = root.querySelector('[data-f="s2"]');
    expect(grid.hasAttribute('rev')).toBe(true);
    expect(root.querySelector('[data-f="s0"]').hasAttribute('rev')).toBe(false);
    expect(
      parseFloat(root.querySelector('[data-f="s0"]').style.getPropertyValue('--w')),
    ).toBeGreaterThan(parseFloat(grid.style.getPropertyValue('--w')));
    expect(root.querySelector('[data-n="h"]').getAttribute('aria-label')).toBe('Home: 3.1 kW');
    expect(root.querySelector('[data-n="s2"]').getAttribute('role')).toBe('button');
    expect(texts(card, '.st')).toEqual(['Self-sufficiency 100 % · exporting 900 W']);
    expect(texts(card, '.nc .o')[0]).toBe('100 % solar');
  });

  it('shows unavailable entities without breaking the drawing', async () => {
    const states = exampleStates(3);
    states['sensor.load_2_power'] = power('unavailable');
    delete states['sensor.pv_string_2_power'];
    const card = await mount(example(3, { sort_by_power: false }), hassOf(states));
    const root = card.shadowRoot;
    const row = root.querySelector('[data-n="c1"]');
    expect(row.hasAttribute('na')).toBe(true);
    expect(row.querySelector('.v').textContent).toBe('Unavailable');
    expect(root.querySelector('[data-f="c1"]').hasAttribute('off')).toBe(true);
    expect(root.querySelector('[data-n="s1"]').hasAttribute('na')).toBe(true);
    expect(root.querySelector('[data-n="c0"]').hasAttribute('na')).toBe(false);
    expect(texts(card, '.nh .v')).toEqual(['3.1 kW']);
  });

  it('switches to the compact layout on narrow cards', async () => {
    const card = await mount(example(8), hassOf(exampleStates(8)), 360);
    expect(card.shadowRoot.querySelector('.stage').classList.contains('cp')).toBe(true);
    const wide = await mount(example(8), hassOf(exampleStates(8)), 700);
    expect(wide.shadowRoot.querySelector('.stage').classList.contains('cp')).toBe(false);
    const forced = await mount(example(8, { layout: 'compact' }), hassOf(exampleStates(8)), 700);
    expect(forced.shadowRoot.querySelector('.stage').classList.contains('cp')).toBe(true);
  });

  it('translates the interface', async () => {
    const card = await mount(example(1), hassOf(exampleStates(1), 'es'));
    expect(texts(card, '.st')[0]).toContain('Autosuficiencia');
    expect(texts(card, '.nc .nm')).toContain('Sin medir');
    expect(texts(card, '.ns .v')[1]).toBe('1,6 kW');
  });

  it('can turn every effect off', async () => {
    const card = await mount(
      example(2, {
        sky: false,
        sparklines: false,
        time_machine: false,
        origin_tracking: false,
        particles: false,
        show_status: false,
      }),
      hassOf(exampleStates(2)),
    );
    const root = card.shadowRoot;
    for (const selector of ['.sky', '.sp', '.tb', 'linearGradient', '.hd'])
      expect(root.querySelector(selector), selector).toBeNull();
    expect(root.querySelector('.stage').classList.contains('nop')).toBe(true);
    expect(texts(card, '.nc .o')).toEqual(['', '', '']);
  });
});

describe('updates', () => {
  it('ignores changes to entities the card does not use', async () => {
    const states = exampleStates(8);
    const card = await mount(example(8), hassOf(states));
    const apply = vi.spyOn(card, '_apply');
    const schedule = vi.spyOn(card, '_schedule');

    card.hass = hassOf({ ...states, 'sensor.unrelated': power(5), 'light.kitchen': power(1) });
    expect(schedule).not.toHaveBeenCalled();
    expect(apply).not.toHaveBeenCalled();

    card.hass = hassOf({ ...states, 'sensor.load_3_power': power(777) });
    expect(apply).toHaveBeenCalledTimes(1);
    expect(texts(card, '.nc .v')).toContain('777 W');
  });

  it('updates values without rendering the structure again', async () => {
    const states = exampleStates(8);
    const card = await mount(example(8), hassOf(states));
    const render = vi.spyOn(card, 'requestUpdate');
    const before = card.shadowRoot.querySelector('[data-n="c0"]');
    card.hass = hassOf({ ...states, 'sensor.load_1_power': power(21) });
    expect(render).not.toHaveBeenCalled();
    expect(card.shadowRoot.querySelector('[data-n="c0"]')).toBe(before);
    expect(before.querySelector('.v').textContent).toBe('21 W');
  });

  it('throttles updates to update_interval', async () => {
    vi.useFakeTimers();
    const states = exampleStates(2);
    const card = await mount(example(2, { update_interval: 500 }), hassOf(states));
    const apply = vi.spyOn(card, '_apply');
    for (let i = 1; i <= 5; i++)
      card.hass = hassOf({ ...states, 'sensor.load_1_power': power(100 + i) });
    expect(apply).not.toHaveBeenCalled();
    vi.advanceTimersByTime(500);
    expect(apply).toHaveBeenCalledTimes(1);
    expect(texts(card, '.nc .v')).toContain('105 W');
  });

  it('stops all work when it is disconnected', async () => {
    vi.useFakeTimers();
    const states = exampleStates(2);
    const card = await mount(example(2, { update_interval: 500 }), hassOf(states));
    card.hass = hassOf({ ...states, 'sensor.load_1_power': power(300) });
    card.remove();
    const apply = vi.spyOn(card, '_apply');
    vi.advanceTimersByTime(2000);
    card.hass = hassOf({ ...states, 'sensor.load_1_power': power(301) });
    vi.advanceTimersByTime(2000);
    expect(apply).not.toHaveBeenCalled();
    expect(card._ro).toBeUndefined();
    expect(card._io).toBeUndefined();
  });
});

describe('interaction', () => {
  it('opens more-info on tap by default', async () => {
    const card = await mount(example(2, { sort_by_power: false }), hassOf(exampleStates(2)));
    const seen: string[] = [];
    card.addEventListener('hass-more-info', (ev: any) => seen.push(ev.detail.entityId));
    card.shadowRoot.querySelector('[data-n="c1"]').click();
    card.shadowRoot.querySelector('[data-n="s2"]').click();
    expect(seen).toEqual(['sensor.load_2_power', 'sensor.grid_power']);
  });

  it('hands other actions to Home Assistant and honours "none"', async () => {
    const config = example(2, { sort_by_power: false });
    config.consumers![0].tap_action = { action: 'toggle' };
    config.consumers![1].tap_action = { action: 'none' };
    const card = await mount(config, hassOf(exampleStates(2)));
    const seen: any[] = [];
    card.addEventListener('hass-action', (ev: any) => seen.push(ev.detail));
    card.addEventListener('hass-more-info', (ev: any) => seen.push(ev.detail));
    card.shadowRoot.querySelector('[data-n="c0"]').click();
    card.shadowRoot.querySelector('[data-n="c1"]').click();
    expect(seen).toHaveLength(1);
    expect(seen[0].action).toBe('tap');
    expect(seen[0].config.tap_action).toEqual({ action: 'toggle' });
  });

  it('expands "Others" and remembers it on this device', async () => {
    const config = example(12, { show_untracked: false });
    const card = await mount(config, hassOf(exampleStates(12)));
    expect(card.shadowRoot.querySelectorAll('.nc')).toHaveLength(9);
    card.shadowRoot.querySelector('[data-n="o"]').click();
    await card.updateComplete;
    expect(card.shadowRoot.querySelectorAll('.nc')).toHaveLength(13);
    expect(card.shadowRoot.querySelector('[data-n="o"]').getAttribute('aria-expanded')).toBe(
      'true',
    );

    const again = await mount(config, hassOf(exampleStates(12)));
    expect(again.shadowRoot.querySelectorAll('.nc')).toHaveLength(13);
  });

  it('works with the keyboard and highlights the focused flow', async () => {
    const card = await mount(example(2, { sort_by_power: false }), hassOf(exampleStates(2)));
    const root = card.shadowRoot;
    const row = root.querySelector('[data-n="c0"]');
    const seen: string[] = [];
    card.addEventListener('hass-more-info', (ev: any) => seen.push(ev.detail.entityId));
    row.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    expect(seen).toEqual(['sensor.load_1_power']);
    row.dispatchEvent(new Event('focusin', { bubbles: true }));
    expect(root.querySelector('.stage').hasAttribute('hl')).toBe(true);
    expect(root.querySelector('[data-f="c0"]').hasAttribute('on')).toBe(true);
    row.dispatchEvent(new Event('focusout', { bubbles: true }));
    expect(root.querySelector('.stage').hasAttribute('hl')).toBe(false);
  });
});

describe('registration', () => {
  it('registers the element and the card picker entry', () => {
    expect(customElements.get('powerweave-card')).toBeDefined();
    const entry = (window as any).customCards.find((c: any) => c.type === 'powerweave-card');
    expect(entry.preview).toBe(true);
  });

  it('builds a stub configuration from power sensors', () => {
    const Card = customElements.get('powerweave-card') as any;
    const stub = Card.getStubConfig(hassOf(exampleStates(8)));
    expect(stub.sources.map((s: any) => s.type)).toEqual(['solar', 'grid']);
    expect(stub.consumers).toHaveLength(5);
  });
});
