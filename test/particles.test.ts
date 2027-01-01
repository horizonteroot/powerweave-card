import { afterEach, describe, expect, it, vi } from 'vitest';
import { nextLevel, sustained, WINDOW } from '../src/auto';
import { layout, type Box } from '../src/layout';
import { styles } from '../src/styles';
import { cubicAt, keyframes, PIECES, trail } from '../src/trail';
import { example, exampleStates, hassOf, mount, power } from './helpers';

const dist = (c: number[], x: number, y: number): number => {
  let best = Infinity;
  for (let i = 0; i <= 4000; i++) {
    const [cx, cy] = cubicAt(c, i / 4000);
    best = Math.min(best, Math.hypot(cx - x, cy - y));
  }
  return best;
};

/** Points of a set of keyframes, in px relative to the start of the flow. */
const points = (css: string, name: string): number[][] => {
  const body = css.slice(css.indexOf(`@keyframes ${name}{`));
  return Array.from(
    body.slice(0, body.indexOf('}}')).matchAll(/translate\((-?[\d.]+)px,(-?[\d.]+)px\)/g),
    (match) => [Number(match[1]), Number(match[2])],
  );
};

const check = (c: number[], pts: number[][]) => {
  expect(pts).toHaveLength(PIECES + 1);
  const steps: number[] = [];
  pts.forEach(([x, y], i) => {
    // On the drawn curve, within 1 px.
    expect(dist(c, c[0] + x, c[1] + y)).toBeLessThanOrEqual(1);
    if (i) steps.push(Math.hypot(x - pts[i - 1][0], y - pts[i - 1][1]));
  });
  // Constant speed: every piece has the same length, within 10 %.
  expect(Math.max(...steps) / Math.min(...steps)).toBeLessThan(1.1);
  expect(pts[0]).toEqual([0, 0]);
  expect(pts[PIECES][0]).toBeCloseTo(c[6] - c[0], 1);
  expect(pts[PIECES][1]).toBeCloseTo(c[7] - c[1], 1);
};

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  document.body.replaceChildren();
});

describe('particle keyframes', () => {
  it('keeps every keyframe on the curve of its flow, at a constant speed', () => {
    const rows = (count: number) =>
      Array.from({ length: count }, () => ({ head: false, child: false }));
    const layouts = [
      layout(1200, 3, rows(12)),
      layout(920, 2, rows(16)),
      layout(400, 3, rows(7), { small: true, avail: 300 }),
      layout(400, 2, rows(7), { small: true }),
      layout(360, 4, rows(6), { vertical: true }),
    ];
    let flows = 0;
    for (const L of layouts)
      for (const box of [...L.src, ...L.rows] as Box[]) {
        expect(box.c).toHaveLength(8);
        const flat = trail(box.c!);
        const css = keyframes('k', flat);
        check(box.c!, points(css, 'k'));
        // The drawn path is the same cubic.
        if (box.d.includes('C'))
          expect(box.d).toBe(`M${box.c![0]} ${box.c![1]}C${box.c!.slice(2).join(' ')}`);
        flows++;
      }
    expect(flows).toBeGreaterThan(50);
  });

  it('writes absolute px keyframes, one set per flow, with one animation per dot', async () => {
    const css = String(styles);
    expect(css).toMatch(/\.pt\s*\{[^}]*animation:\s*var\(--d, 3s\) linear infinite/);
    expect(css).not.toContain('@keyframes px');
    for (const [width, height, extra] of [
      [1200, 0, {}],
      [400, 376, { layout: 'compact' }],
      [400, 0, { layout: 'compact', orientation: 'vertical' }],
    ] as const) {
      const card = await mount(
        example(6, { performance_mode: 'full', ...extra }),
        hassOf(exampleStates(6)),
        width,
        height,
      );
      const sheet = card.shadowRoot.querySelector('style.kf').textContent as string;
      expect(sheet).not.toContain('var(');
      const dots = Array.from(card.shadowRoot.querySelectorAll('.pt')) as HTMLElement[];
      expect(dots.length).toBeGreaterThan(0);
      const boxes = [...card._L.src, ...card._L.rows].filter((box: Box) => box.c);
      const names = new Set(dots.map((dot) => dot.style.animationName));
      expect(names.size).toBe(dots.length / 2);
      for (const name of names) check(boxes[Number(name.slice(1))].c, points(sheet, name));
      // Unchanged layout: the keyframes are not written again.
      const node = card.shadowRoot.querySelector('style.kf').firstChild;
      card.hass = hassOf(exampleStates(6, 5));
      await card.updateComplete;
      expect(card.shadowRoot.querySelector('style.kf').firstChild).toBe(node);
    }
  });

  it('fades in and out over the first and last tenth', () => {
    const css = keyframes('k', trail([0, 0, 50, 0, 50, 100, 100, 100]));
    expect(css).toMatch(/^@keyframes k\{0%\{transform:translate\(0px,0px\);opacity:0\}/);
    expect(css).toMatch(/10%\{transform:translate\([^)]*\);opacity:1\}/);
    expect(css).toMatch(/90%\{transform:translate\([^)]*\);opacity:1\}/);
    expect(css).toMatch(/100%\{transform:translate\(100px,100px\);opacity:0\}\}$/);
    expect(css.match(/opacity/g)).toHaveLength(4);
  });
});

describe('flows without power', () => {
  it('draws no solar flow and no solar particles when solar reads negative', async () => {
    const states = exampleStates(3);
    states['sensor.pv_string_1_power'] = power(-20);
    states['sensor.pv_string_2_power'] = power(-19.9);
    const card = await mount(example(3, { performance_mode: 'full' }), hassOf(states), 1200);
    const root = card.shadowRoot;
    for (const id of ['s0', 's1']) {
      expect(root.querySelector(`[data-n="${id}"] .v`).textContent).toBe('0 W');
      expect(root.querySelector(`[data-f="${id}"]`).hasAttribute('off')).toBe(true);
      const dots = Array.from(root.querySelectorAll(`[data-p="${id}"]`)) as Element[];
      expect(dots).toHaveLength(2);
      for (const dot of dots) {
        expect(dot.hasAttribute('off')).toBe(true);
        expect(dot.hasAttribute('rev')).toBe(false);
      }
    }
  });

  it('stops the particles of any flow whose figure reads zero', async () => {
    const states = exampleStates(3);
    // Shown as "0 W" with no decimals, although it is not under 1 W.
    states['sensor.load_1_power'] = power(1.4);
    states['sensor.load_2_power'] = power(1.6);
    const card = await mount(
      example(3, { performance_mode: 'full', min_power: 0, sort_by_power: false }),
      hassOf(states),
      1200,
    );
    const root = card.shadowRoot;
    const dotsOf = (id: string) =>
      Array.from(root.querySelectorAll(`[data-p="${id}"]`)) as Element[];
    expect(root.querySelector('[data-n="c0"] .v').textContent).toBe('1 W');
    expect(dotsOf('c0').every((dot) => !dot.hasAttribute('off'))).toBe(true);
    states['sensor.load_1_power'] = power(0.4);
    card.hass = hassOf({ ...states });
    await card.updateComplete;
    expect(root.querySelector('[data-n="c0"] .v').textContent).toBe('0 W');
    expect(dotsOf('c0').every((dot) => dot.hasAttribute('off'))).toBe(true);
  });
});

describe('automatic performance level', () => {
  /** Feeds the card one measuring window of frames `gap` ms apart. */
  const window_ = (card: any, gap: (elapsed: number) => number) => {
    card._begin();
    let now = 1000;
    card._tick(now);
    while (now - 1000 < WINDOW) card._tick((now += gap(now - 1000)));
  };
  const level = (card: any) => {
    const el = card.shadowRoot.querySelector('ha-card');
    return el.hasAttribute('lite') ? 'lite' : el.hasAttribute('reduced') ? 'reduced' : 'full';
  };
  const auto = async (cores: number | undefined) => {
    vi.stubGlobal('requestAnimationFrame', () => 1);
    vi.stubGlobal('cancelAnimationFrame', () => undefined);
    vi.spyOn(navigator, 'hardwareConcurrency', 'get').mockReturnValue(cores as number);
    return mount(example(3), hassOf(exampleStates(3)), 1200);
  };

  it('calls stutter sustained only when it fills most of the window', () => {
    expect(sustained([0, 0, 0, 0])).toBe(false);
    expect(sustained([40, 2, 0, 0])).toBe(false);
    expect(sustained([40, 40, 2, 2])).toBe(false);
    expect(sustained([3, 3, 3, 0])).toBe(true);
    expect(sustained([5, 9, 4, 7])).toBe(true);
  });

  it('steps down one level at a time and tries full once after a hint', () => {
    expect(nextLevel('full', true, false)).toEqual(['reduced', true]);
    expect(nextLevel('reduced', true, false)).toEqual(['lite', false]);
    expect(nextLevel('reduced', true, true)).toEqual(['lite', false]);
    expect(nextLevel('full', false, false)).toEqual(['full', false]);
    expect(nextLevel('reduced', false, false)).toEqual(['reduced', false]);
    expect(nextLevel('reduced', false, true)).toEqual(['full', true]);
  });

  it('starts in full and stays there while frames are smooth', async () => {
    const card = await auto(8);
    expect(level(card)).toBe('full');
    window_(card, () => 16.7);
    expect(level(card)).toBe('full');
    expect(card._watching).toBe(false);
  });

  it('ignores a single hiccup', async () => {
    const card = await auto(8);
    window_(card, (elapsed) => (elapsed < 4000 ? 120 : 16.7));
    expect(level(card)).toBe('full');
  });

  it('goes from full to reduced, and to lite only if the stutter goes on', async () => {
    const card = await auto(8);
    window_(card, () => 90);
    expect(level(card)).toBe('reduced');
    expect(card._watching).toBe(true);
    // Half the dots: the second one of each flow is hidden by the style sheet.
    expect(String(styles)).toMatch(/ha-card\[reduced\] \.pt\.d2\s*\{\s*display:\s*none/);
    window_(card, () => 16.7);
    expect(level(card)).toBe('reduced');
    expect(card._watching).toBe(false);

    const slow = await auto(8);
    window_(slow, () => 90);
    window_(slow, () => 90);
    expect(level(slow)).toBe('lite');
    expect(slow._watching).toBe(false);
  });

  it('takes few cores as a hint, not as a verdict', async () => {
    const card = await auto(4);
    expect(level(card)).toBe('reduced');
    expect(card.shadowRoot.querySelectorAll('.pt').length).toBeGreaterThan(0);
    window_(card, () => 16.7);
    expect(level(card)).toBe('full');
    // It tries full once: stutter there brings it back down, for good.
    window_(card, () => 90);
    expect(level(card)).toBe('reduced');
    window_(card, () => 16.7);
    expect(level(card)).toBe('reduced');
    expect(card._watching).toBe(false);

    const unknown = await auto(undefined);
    expect(level(unknown)).toBe('full');
  });

  it('goes straight to lite when the device asks for reduced motion', async () => {
    vi.stubGlobal('matchMedia', (query: string) => ({ matches: query.includes('reduced-motion') }));
    const card = await auto(8);
    expect(level(card)).toBe('lite');
    expect(card._watching).toBe(false);
    expect(card.shadowRoot.querySelector('.pt')).toBeNull();
  });

  it('keeps the level set by hand', async () => {
    vi.spyOn(navigator, 'hardwareConcurrency', 'get').mockReturnValue(2);
    for (const mode of ['full', 'reduced', 'lite'] as const) {
      const card = await mount(
        example(3, { performance_mode: mode }),
        hassOf(exampleStates(3)),
        1200,
      );
      expect(level(card)).toBe(mode);
      expect(card._watching).toBe(false);
    }
  });

  it('in reduced, leaves particles only on the flows with a real share', async () => {
    const states = exampleStates(3);
    states['sensor.load_1_power'] = power(1500);
    states['sensor.load_2_power'] = power(40);
    const card = await mount(
      example(3, { performance_mode: 'reduced', min_power: 0 }),
      hassOf(states),
      1200,
    );
    const off = (id: string) =>
      (Array.from(card.shadowRoot.querySelectorAll(`[data-p="${id}"]`)) as Element[]).map((dot) =>
        dot.hasAttribute('off'),
      );
    const row = (entity: number) =>
      card.shadowRoot.querySelector(`[data-n][data-i="${entity}"]`).dataset.n;
    expect(off(row(0))).toEqual([false, false]);
    expect(off(row(1))).toEqual([true, true]);
  });

  it('says in the console which level is in effect and why, with debug on', async () => {
    const info = vi.spyOn(console, 'info').mockImplementation(() => undefined);
    vi.stubGlobal('requestAnimationFrame', () => 1);
    const card = await mount(example(3, { debug: true }), hassOf(exampleStates(3)), 1200);
    const lines = () => info.mock.calls.map((call) => String(call[0]));
    expect(
      lines().some((line) =>
        /performance level "full" \(performance_mode: auto; measuring frames\)/.test(line),
      ),
    ).toBe(true);
    expect(lines().some((line) => line.includes(navigator.userAgent))).toBe(true);
    window_(card, () => 90);
    expect(
      lines().some((line) =>
        /level "reduced".*long frames per 5 s: \d+, \d+, \d+, \d+; sustained stutter/.test(line),
      ),
    ).toBe(true);
    expect((window as any).powerweaveLevel.level).toBe('reduced');
    info.mockClear();
    await mount(example(3), hassOf(exampleStates(3)), 1200);
    expect(info).not.toHaveBeenCalled();
  });
});

describe('secondary value in the compact layout', () => {
  it('shows it on the line of the power, only on the rows that have one', async () => {
    const config = example(3, { layout: 'compact', min_power: 0, sort_by_power: false });
    config.consumers![0].secondary_entity = 'sensor.tank_temperature';
    const states = {
      ...exampleStates(3),
      'sensor.tank_temperature': { state: '52.4', attributes: { unit_of_measurement: '°C' } },
    };
    const card = await mount(config, hassOf(states), 400, 376);
    const root = card.shadowRoot;
    expect(root.querySelector('.stage').className).toMatch(/\bcm\b/);
    expect(root.querySelector('.stage').className).not.toMatch(/\bcp\b/);
    const row = root.querySelector('[data-n="c0"]');
    expect(row.querySelector('.s2').textContent).toBe('52.4 °C');
    // Name, then the secondary value and the power, which share the second line.
    expect(Array.from(row.children, (el: any) => el.className).slice(1)).toEqual(['nm', 's2', 'v']);
    expect(row.querySelector('.v').textContent).toMatch(/ W$/);
    expect(root.querySelector('[data-n="c1"] .s2')).toBeNull();
    expect(root.querySelector('[data-n="c2"] .s2')).toBeNull();

    const css = String(styles).replace(/\s+/g, ' ');
    expect(css).toContain('.cm:not(.cp) .nc .v { grid-column: 2; grid-row: 2; }');
    expect(css).toMatch(
      /\.cm:not\(\.cp\) \.nc \.s2 \{ grid-column: 3; grid-row: 2; [^}]*font-size: 11px; \}/,
    );
    expect(css).toMatch(/\.cm:not\(\.cp\) \.nc \.s2::before \{ content: '·/);

    // It follows the entity, and leaves no separator behind when the entity goes.
    card.hass = hassOf({
      ...states,
      'sensor.tank_temperature': { state: '48', attributes: { unit_of_measurement: '°C' } },
    });
    await card.updateComplete;
    expect(row.querySelector('.s2').textContent).toBe('48.0 °C');
    card.hass = hassOf(exampleStates(3));
    await card.updateComplete;
    expect(row.querySelector('.s2').textContent).toBe('');
    expect(css).toContain('.s2:empty { display: none; }');
  });
});
