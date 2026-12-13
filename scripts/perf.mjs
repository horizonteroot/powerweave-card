// Performance test on a slow device: the demo page (simulated sensors at 1 Hz) runs
// in Chromium with the CPU throttled four times, in each layout and in full, reduced,
// lite and hidden mode (reduced only where there are particles: wide and compact). Fails when a figure is over its limit.
//
// The full pass measures every case for 30 seconds; it is the one CI runs and the one
// the figures in docs/performance.md come from. The cases whose main-thread time has a
// limit that fails the test are measured three times, and the median is what is
// compared with the limit, so one noisy run on a shared machine does not decide the
// result. For a fast local check:
//
//   --quick     6 seconds per case, each case once. Never accepted in CI.
//   ONLY=wide   one layout only. Never accepted in CI.
//   JSON=1      also print the raw rows.
/* global window, document, performance, PerformanceObserver, requestAnimationFrame,
   getComputedStyle --
   used inside functions that run in the page, not in Node. */
import { launch, serve } from './browser.mjs';

const QUICK = process.argv.includes('--quick');
const SECONDS = QUICK ? 6 : 30;
const PASS = QUICK ? 'quick' : 'full';
// Runs of each case that has a main-thread limit.
const RUNS = QUICK ? 1 : 3;
if (process.env.CI && (QUICK || process.env.ONLY)) {
  console.error('CI must run the full pass: remove --quick and ONLY.');
  process.exit(2);
}
console.log(
  `Performance test, ${PASS} pass: ${SECONDS} s per case` +
    (RUNS > 1 ? `, ${RUNS} runs of each case with a main-thread limit.` : '.'),
);
const THROTTLE = 4;
const LIMITS = {
  longTasks: 0, // tasks over 50 ms after loading
  script: 2, // % of the time running script
  heap: 2, // MB of drift, with a forced collection before each reading
  fps: 55, // with particles, full mode
  hiddenCpu: 1, // % of main-thread time with the card hidden
  // % of main-thread time, by layout and mode. `warn` only prints a warning.
  main: { 'compact full': 25, 'compact lite': 15, 'mini lite': 15 },
  warn: { 'wide full': 35 },
};
const LAYOUTS = [
  ['wide', 'w=1200', 1248, 760],
  ['compact', 'w=400&h=376&layout=compact', 448, 424],
  ['mini', 'w=400&h=184&layout=mini', 448, 232],
];
const MODES = [
  ['full', 'perf=full'],
  ['reduced', 'perf=reduced'],
  ['lite', 'perf=lite'],
  ['hidden', 'perf=full'],
];

const { server, base } = await serve();
const browser = await launch(['--js-flags=--expose-gc', '--enable-precise-memory-info']);
const rows = [];
const warnings = [];
let failed = false;

for (const [layout, size, width, height] of LAYOUTS) {
  if (process.env.ONLY && process.env.ONLY !== layout) continue;
  for (const [mode, flags] of MODES) {
    if (mode === 'reduced' && layout === 'mini') continue;
    const key = `${layout} ${mode}`;
    const limit = LIMITS.main[key];
    const runs = [];
    const problems = [];
    for (let run = 0; run < (limit ? RUNS : 1); run++)
      runs.push(await measure(layout, size, width, height, mode, flags));
    // The run with the median main-thread time stands for the case.
    const sorted = [...runs].sort((a, b) => a.cpu - b.cpu);
    const row = { ...sorted[(sorted.length - 1) >> 1], runs: runs.map((r) => r.cpu) };
    if (row.cpu > limit) problems.push(`main thread over ${limit} %`);
    const warning = row.cpu > LIMITS.warn[key] ? `main thread over ${LIMITS.warn[key]} %` : '';
    if (warning) warnings.push(`${key}: ${warning}`);
    for (const problem of new Set(runs.flatMap((r) => r.problems))) problems.push(problem);
    for (const r of runs) delete r.problems;
    delete row.problems;
    failed ||= problems.length > 0;
    rows.push(row);
    console.log(
      `${problems.length ? 'FAIL' : 'ok  '} ${layout.padEnd(8)} ${mode.padEnd(7)}` +
        ` long tasks ${row.longTasks}   main thread ${row.cpu.toFixed(2).padStart(5)} %` +
        ` (script ${row.script.toFixed(2)}, style and layout ${row.style.toFixed(2)},` +
        ` paint and rest ${row.paint.toFixed(2)})` +
        `   heap ${(row.heap >= 0 ? '+' : '') + row.heap.toFixed(2)} MB` +
        `   ${row.fps === null ? 'no frames counted' : row.fps.toFixed(1) + ' fps'}` +
        `   ${row.nodes} nodes, ${row.particles} particles` +
        (problems.length ? `   <- ${problems.join(', ')}` : '') +
        (warning ? `   (warning: ${warning})` : ''),
    );
    if (runs.length > 1)
      console.log(
        `     ${''.padEnd(16)} main thread in ${runs.length} runs: ` +
          `${row.runs.map((v) => v.toFixed(2)).join(', ')} %; median ${row.cpu.toFixed(2)} %,` +
          ` limit ${limit} %`,
      );
  }
}

// One run of one case.
async function measure(layout, size, width, height, mode, flags) {
  const page = await browser.newPage({ viewport: { width, height } });
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Performance.enable');
  await page.goto(`${base}?theme=dark&at=13:20&${size}&${flags}`);
  await page.waitForFunction(() => window.card?.shadowRoot?.querySelector('ha-card'));
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: THROTTLE });
  // Loading ends here: history fetched, lazy chunks in, first layout done.
  await page.waitForTimeout(3000);
  // Hidden: the card is drawn and running, then pushed far below the viewport.
  if (mode === 'hidden')
    await page.evaluate(() => (document.getElementById('host').style.marginTop = '5000px'));
  await page.waitForTimeout(1000);

  const metrics = async () => {
    await cdp.send('HeapProfiler.collectGarbage');
    const { metrics: list } = await cdp.send('Performance.getMetrics');
    return Object.fromEntries(list.map((m) => [m.name, m.value]));
  };
  await page.evaluate((countFrames) => {
    const probe = (window.__probe = { long: 0, frames: 0, start: performance.now() });
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) if (entry.duration > 50) probe.long++;
    }).observe({ entryTypes: ['longtask'] });
    // Counting frames keeps the page drawing, so the hidden run does without it.
    if (countFrames) {
      const tick = () => {
        probe.frames++;
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }, mode !== 'hidden');
  const before = await metrics();
  await page.waitForTimeout(SECONDS * 1000);
  const probe = await page.evaluate(() => ({
    long: window.__probe.long,
    frames: window.__probe.frames,
    seconds: (performance.now() - window.__probe.start) / 1000,
    nodes: window.card.shadowRoot.querySelectorAll('*').length,
    particles: Array.from(window.card.shadowRoot.querySelectorAll('.pt')).filter(
      (dot) => getComputedStyle(dot).display !== 'none',
    ).length,
    reduced: window.card.shadowRoot.querySelector('ha-card').hasAttribute('reduced'),
    lite: window.card.shadowRoot.querySelector('ha-card').hasAttribute('lite'),
    paused: !!window.card.shadowRoot.querySelector('.stage')?.hasAttribute('paused'),
  }));
  const after = await metrics();
  await page.close();

  const elapsed = after.Timestamp - before.Timestamp;
  const row = {
    layout,
    mode,
    longTasks: probe.long,
    script: ((after.ScriptDuration - before.ScriptDuration) / elapsed) * 100,
    cpu: ((after.TaskDuration - before.TaskDuration) / elapsed) * 100,
    // Style recalculation plus layout.
    style:
      ((after.RecalcStyleDuration +
        after.LayoutDuration -
        before.RecalcStyleDuration -
        before.LayoutDuration) /
        elapsed) *
      100,
    heap: (after.JSHeapUsedSize - before.JSHeapUsedSize) / 1048576,
    fps: mode === 'hidden' ? null : probe.frames / probe.seconds,
    nodes: probe.nodes,
    particles: probe.particles,
  };
  // What is left of the main thread: painting, compositing and the cost of
  // producing each frame.
  row.style = Math.max(0, row.style);
  row.paint = Math.max(0, row.cpu - row.script - row.style);
  const problems = [...errors];
  if (row.longTasks > LIMITS.longTasks) problems.push('long tasks');
  if (row.script > LIMITS.script) problems.push('script time');
  if (Math.abs(row.heap) > LIMITS.heap) problems.push('memory');
  if (mode === 'full' && layout !== 'mini' && !row.particles) problems.push('no particles');
  if (mode === 'full' && row.fps < LIMITS.fps) problems.push('frame rate');
  if (mode === 'hidden' && row.cpu > LIMITS.hiddenCpu) problems.push('CPU while hidden');
  if (mode === 'hidden' && layout !== 'mini' && !probe.paused) problems.push('not paused');
  if (mode === 'lite' && !probe.lite) problems.push('not in lite mode');
  if (mode === 'reduced' && (!probe.reduced || !probe.particles))
    problems.push('not in reduced mode');
  return { ...row, problems };
}
await browser.close();
server.close();
if (process.env.JSON) console.log(JSON.stringify(rows));
console.log(
  `${PASS[0].toUpperCase() + PASS.slice(1)} pass: CPU x${THROTTLE}, ${SECONDS} s per case, sensors at 1 Hz. Limits: ${LIMITS.longTasks} long tasks, ` +
    `script <= ${LIMITS.script} %, heap +-${LIMITS.heap} MB, >= ${LIMITS.fps} fps in full mode, ` +
    `main thread <= ${LIMITS.hiddenCpu} % while hidden, <= 25 % in compact full and <= 15 % in ` +
    `compact and mini lite (median of ${RUNS}); a warning over 35 % in wide full.`,
);
for (const warning of warnings) console.log(`::warning title=Performance::${warning}`);
process.exit(failed ? 1 : 0);
