// Render test in real browsers: the demo page in Chromium and in WebKit (as an
// iPhone 15), in the wide, compact and vertical compact layouts with every effect on.
// It checks that the card draws, that the particles move (two readings 500 ms apart)
// and that every visible particle is within 2 px of the flow it belongs to, also after
// the card changes size with the particles already running.
//
//   --browser=chromium|webkit   one browser only (default: both)
//   --shots=DIR                 also save a screenshot of every case
//   OLD_CHROMIUM=/path/chrome   only that old Chromium binary instead, driven by the
//   PLAYWRIGHT=/path/index.js   old playwright-core that matches it (as CI does)
/* global window, document, getComputedStyle -- used inside functions that run in
   the page, not in Node. */
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { launch, serve } from './browser.mjs';

const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const only = arg('browser');
const shots = arg('shots');
if (shots) mkdirSync(shots, { recursive: true });
const pw = await import(process.env.PLAYWRIGHT ?? 'playwright-core');
const { chromium, webkit, devices } = pw.default ?? pw;

const CASES = [
  ['wide', 'w=920&perf=full&at=13:20'],
  ['compact', 'w=400&h=376&layout=compact&perf=full&at=13:20'],
  ['vertical', 'w=400&layout=compact&orient=vertical&perf=full&at=13:20'],
  // Night: solar reads a few negative watts and must have no flow and no particles.
  ['night', 'w=400&h=376&layout=compact&perf=full&case=night&at=22:30'],
];
const DESKTOP = { viewport: { width: 968, height: 900 } };
const BROWSERS = process.env.OLD_CHROMIUM
  ? [['old chromium', () => chromium.launch({ executablePath: process.env.OLD_CHROMIUM }), DESKTOP]]
  : [
      ['chromium', () => launch(), DESKTOP],
      ['webkit', () => webkit.launch(), devices?.['iPhone 15']],
    ].filter(([name]) => !only || only === name);

/** Visible particles: where they are, and how far from the path of their flow. */
const read = () => {
  const root = window.card.shadowRoot;
  const stage = root.querySelector('.stage');
  const origin = stage.getBoundingClientRect();
  const paths = new Map();
  const out = [];
  for (const dot of root.querySelectorAll('.pt')) {
    const style = getComputedStyle(dot);
    if (style.display === 'none') continue;
    const id = dot.getAttribute('data-p');
    if (!paths.has(id)) {
      const flow = root.querySelector(`[data-f="${id}"]`);
      const path = flow.tagName === 'path' ? flow : flow.querySelector('path');
      const length = path.getTotalLength();
      const points = [];
      for (let at = 0; at <= length; at += 0.5) points.push(path.getPointAtLength(at));
      paths.set(id, points);
    }
    const box = dot.getBoundingClientRect();
    const x = box.left - origin.left;
    const y = box.top - origin.top;
    let off = Infinity;
    for (const point of paths.get(id)) off = Math.min(off, Math.hypot(point.x - x, point.y - y));
    out.push({ id, x, y, off, opacity: Number(style.opacity), name: style.animationName });
  }
  return {
    dots: out,
    home: root.querySelector('[data-n="h"] .v')?.textContent ?? '',
    rows: root.querySelectorAll('[data-n^="c"], [data-n^="g"]').length,
    solarOff: root.querySelector('[data-f="s0"]')?.hasAttribute('off'),
    agent: window.navigator.userAgent,
  };
};

const { server, base } = await serve();
let failed = false;
for (const [name, start, context] of BROWSERS) {
  const browser = await start();
  console.log(`${name} ${browser.version()}`);
  for (const [label, query] of CASES) {
    const ctx = await browser.newContext(context);
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));
    await page.goto(`${base}?theme=dark&${query}`);
    const problems = [];
    try {
      await page.waitForFunction(() => window.card?.shadowRoot?.querySelector('.stage'), null, {
        timeout: 15000,
      });
      await page.waitForTimeout(2500);
      const first = await page.evaluate(read);
      await page.waitForTimeout(500);
      const second = await page.evaluate(read);
      if (shots)
        await page.screenshot({ path: join(shots, `${name.replace(' ', '-')}-${label}.png`) });
      if (!first.home || !first.rows) problems.push('the card did not draw');
      const moved = second.dots.filter(
        (dot, i) => Math.hypot(dot.x - first.dots[i].x, dot.y - first.dots[i].y) > 1,
      ).length;
      // A new layout while the animations run: the particles must follow the new flows.
      await page.evaluate(() => {
        const host = document.getElementById('host');
        host.style.width = host.offsetWidth - 36 + 'px';
      });
      await page.waitForTimeout(1200);
      const third = await page.evaluate(read);
      if (!third.dots.length) problems.push('no particles after a resize');
      const worst = Math.max(
        0,
        ...first.dots.concat(second.dots, third.dots).map((dot) => dot.off),
      );
      if (!first.dots.length) problems.push('no particles');
      if (moved < second.dots.length) problems.push('particles not moving');
      if (worst > 2) problems.push('particles off their flow');
      if (label === 'night') {
        if (!first.solarOff) problems.push('solar flow drawn');
        if (first.dots.some((dot) => dot.id === 's0')) problems.push('solar particles');
      }
      console.log(
        `${problems.length || errors.length ? 'FAIL' : 'ok  '} ${label.padEnd(9)}` +
          ` ${first.dots.length} particles, ${moved} moved in 500 ms,` +
          ` at most ${worst.toFixed(2)} px from their flow` +
          (problems.length ? `   <- ${problems.join(', ')}` : ''),
      );
    } catch (err) {
      problems.push(String(err.message).split('\n')[0]);
      console.log(`FAIL ${label.padEnd(9)} ${problems[0]}`);
      if (shots)
        await page.screenshot({ path: join(shots, `${name.replace(' ', '-')}-${label}.png`) });
    }
    for (const error of errors) console.log(`     page error: ${error}`);
    failed ||= problems.length > 0 || errors.length > 0;
    await ctx.close();
  }
  await browser.close();
}
server.close();
process.exit(failed ? 1 : 0);
