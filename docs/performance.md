# Performance

PowerWeave is designed for dashboards that stay open all day on old tablets, with
sensors that report every second or two. This page explains what the card does to stay
light, how it is measured and what to tune on a slow device.

## Results

Measured on version 0.2.1.

### Size

| File                          | Loaded                              | Size (minified + gzip) | Budget |
| ----------------------------- | ----------------------------------- | ---------------------- | ------ |
| `powerweave-card.js`          | with the dashboard                  | 25.4 KB                | 30 KB  |
| `powerweave-editor-*.js`      | when the card editor opens          | 10.9 KB                | 20 KB  |
| `powerweave-timemachine-*.js` | when the time machine opens         | 1.9 KB                 | 20 KB  |
| `powerweave-focus-*.js`       | when a focus view opens             | 1.8 KB                 | 20 KB  |
| `powerweave-data-*.js`        | when history is first needed        | 0.9 KB                 | 20 KB  |
| `powerweave-dialog-*.js`      | when the compact layout is expanded | 0.7 KB                 | 20 KB  |
| `powerweave-confetti-*.js`    | at sunset of a day without the grid | 0.6 KB                 | 20 KB  |

Check them with `pnpm build && pnpm size`. CI fails when a file goes over its budget,
when a lazy file would load the card a second time, or when the output contains CSS that
is too heavy or too new (filters, blur, `color-mix()`, `oklch()`, `:has()`, web fonts).

### Elements on screen

| Case                                                                     | Elements |
| ------------------------------------------------------------------------ | -------- |
| Worst case: wide in a panel view, 40 consumers unfolded, every effect on | 295      |
| Wide, the demo (13 consumers, 10 rows), particles on                     | 204      |
| Compact 400 × 376, particles on                                          | 147      |
| Mini                                                                     | 32       |
| Tile                                                                     | 7        |

The limit is 300, and a test counts the worst case. Sparklines and the second line of
long lists are drawn without elements of their own, and with more than 16 rows each
flow is a single element.

### Update benchmark

40 consumers, all visible, with origin tracing (ten of them "solar first"), sparklines
and money on.

| Benchmark                                                | Mean     | 95th percentile |
| -------------------------------------------------------- | -------- | --------------- |
| Wide: full update, every entity changed                  | 0.12 ms  | 0.15 ms         |
| Home Assistant update that touches no entity of the card | 0.016 ms | 0.019 ms        |
| One frame of the value transition, every value moving    | 0.051 ms | 0.060 ms        |
| Redraw of every sparkline, once a minute                 | 0.29 ms  | 0.33 ms         |
| Compact 400 × 376: full update                           | 0.051 ms | 0.068 ms        |
| Mini: full update                                        | 0.033 ms | 0.036 ms        |
| Tile: full update                                        | 0.018 ms | 0.020 ms        |

The limit is 1.5 ms of script per update. The benchmark runs in Node with a simulated
DOM (happy-dom) on an Apple M-series laptop, so it measures the card's own script, not
the browser's style and paint work. Run it with `pnpm bench`.

### On a slow device

`pnpm perf` opens the demo page in Chromium with the CPU slowed down four times
(`Emulation.setCPUThrottlingRate`), feeds it new sensor values every second and
measures each layout in full mode, in lite mode and with the card scrolled out of view.

There are two passes:

- The **full pass** measures each of the nine cases for 30 seconds. The three cases
  whose main-thread time has a limit that fails the test are measured three times,
  which makes 15 runs and about nine minutes. It is the default, and the only one CI
  runs, with a time limit of 25 minutes. CI runs it on the pushes and pull requests
  that change the card (`src/`, `dist/`), the demo page, the test itself,
  `package.json` or the lockfile, and it can be started by hand from the Actions tab
  ("Performance" workflow).
- The **quick pass**, `pnpm perf --quick`, measures each case once, for 6 seconds. It is a
  local check while working on the card; the script refuses to run it in CI.

The figures below are from the **full pass**, in headless Chrome on an Apple M-series
laptop slowed down four times.

| Layout             | Mode   | Tasks over 50 ms | Main thread | Script | Style and layout | Paint and the rest | Memory drift | Frames per second |
| ------------------ | ------ | ---------------- | ----------- | ------ | ---------------- | ------------------ | ------------ | ----------------- |
| Wide, 1200 px      | full   | 0                | 7.02 %      | 0.21 % | 3.39 %           | 3.42 %             | +0.06 MB     | 60.0              |
| Wide, 1200 px      | lite   | 0                | 1.00 %      | 0.14 % | 0.12 %           | 0.74 %             | +0.05 MB     | 60.0              |
| Wide, 1200 px      | hidden | 0                | 0.07 %      | 0.02 % | 0.00 %           | 0.05 %             | +0.03 MB     | —                 |
| Compact, 400 × 376 | full   | 0                | 5.40 %      | 0.20 % | 2.51 %           | 2.69 %             | +0.07 MB     | 60.0              |
| Compact, 400 × 376 | lite   | 0                | 0.67 %      | 0.12 % | 0.09 %           | 0.47 %             | +0.06 MB     | 60.0              |
| Compact, 400 × 376 | hidden | 0                | 0.08 %      | 0.02 % | 0.00 %           | 0.06 %             | +0.03 MB     | —                 |
| Mini, 400 × 184    | full   | 0                | 0.53 %      | 0.09 % | 0.05 %           | 0.39 %             | +0.04 MB     | 60.0              |
| Mini, 400 × 184    | lite   | 0                | 0.56 %      | 0.09 % | 0.04 %           | 0.44 %             | +0.04 MB     | 60.0              |
| Mini, 400 × 184    | hidden | 0                | 0.06 %      | 0.02 % | 0.00 %           | 0.04 %             | +0.03 MB     | —                 |

"Main thread" is everything the browser does on its main thread. It is split into the
card's script, style recalculation and layout, and the rest: painting, compositing and
the fixed cost of producing each frame.

The three cases with a main-thread limit are measured three times, and the limit is
compared with the median, so that one noisy run on a shared CI machine does not decide
the result. Their row in the table above is the median run. The three runs:

| Layout             | Mode | Run 1  | Run 2  | Run 3  | Median | Limit |
| ------------------ | ---- | ------ | ------ | ------ | ------ | ----- |
| Compact, 400 × 376 | full | 5.40 % | 5.87 % | 5.32 % | 5.40 % | 25 %  |
| Compact, 400 × 376 | lite | 0.73 % | 0.66 % | 0.67 % | 0.67 % | 15 %  |
| Mini, 400 × 184    | lite | 0.58 % | 0.56 % | 0.55 % | 0.56 % | 15 %  |

Limits, which fail the test: no task over 50 ms after loading, script at most 2 % of
the time, memory within ±2 MB (with a forced collection before each reading), at least
55 frames per second with particles, at most 1 % of main-thread time while hidden, at
most 25 % in the compact layout in full mode, and at most 15 % in the compact and mini
layouts in lite mode. Over 35 % in the wide layout in full mode the test prints a
warning without failing. With the card out of view nothing is left running: no timers,
no animation frames and paused animations.

#### Particles in 0.2.1

In 0.2.0 a particle was an element sliding along one axis with a dot inside it sliding
along the other. Both were transform animations, but the browser does not hand that
pair to the compositor: it recalculated styles on the main thread on every frame, which
was more than half of the main-thread time with particles on. Since 0.2.1 a particle is
one element with one transform animation whose keyframes are 20 straight pieces of the
flow curve, which the compositor runs on its own. The dots, their number, their speed
and their path are the same.

Full pass, main thread, before and after:

| Layout and mode | 0.2.0   | 0.2.1  |
| --------------- | ------- | ------ |
| Wide, full      | 12.37 % | 6.14 % |
| Compact, full   | 10.12 % | 4.86 % |

The alternatives measured on 0.2.0 in the wide layout, in shorter runs (about 13 %
with nothing changed): stepping the animation at 30 frames per second, 12.5 %; one dot
per flow instead of two, 8.3 %; dots only on the three source flows, 6.5 %; one
animation per dot, keeping every dot, 4.6 to 6.8 %. The last one costs the least and is
the only one that changes nothing on screen. What is left in full mode is mostly the
0.3 s transition of the figures after each update.

No effect had to be removed to meet these limits. Three were reduced to meet the limit
of 300 elements: sparklines are a clipped background instead of an SVG element per row,
lists of more than 16 rows keep particles only on the source flows, and those lists
write their second line without an element of its own.

## What the benchmark does

`bench/update.bench.ts` mounts a card with two solar strings, a grid sensor, a home
sensor and 40 consumers, all visible. It then:

1. replaces every state object and assigns the new `hass`, 3,000 times, timing each
   assignment. With the throttle and the transition turned off, the assignment includes
   the whole update: the power model, origin tracing, sparkline and money bookkeeping,
   row bookkeeping and every write to the DOM;
2. does the same while changing only an entity the card does not use;
3. times single frames of the value transition while every value is changing;
4. times the redraw of every sparkline;
5. repeats the first step in the compact, mini and tile layouts.

## How the card stays light

**It only looks at its own entities.** When the configuration is set, the card builds
the list of entities it reads. Every time Home Assistant delivers new state, it compares
those entries by object identity. If none changed, nothing else happens.

**Updates are throttled.** However often sensors report, the screen is updated at most
once every `update_interval` (500 ms by default).

**Layout is computed rarely.** Positions and flow paths depend only on the
configuration, the card width and the set of visible rows. They are recomputed when one
of those changes, which includes a row changing place after the sorting hysteresis. A
normal update writes only what changed: a text, a flow width, an animation speed. Each
written value is remembered, so a value that did not change costs no DOM access.

**Only transform and opacity move.** A particle is one element with a single transform
animation: 20 keyframes that follow the flow curve, shared by every flow and scaled by
two CSS variables, so the compositor moves it without the main thread. The speed is a
CSS variable that takes one of twelve steps, so it changes rarely. There are no
filters, blurs, glows or animated shadows, and `will-change` is never left switched on.
The only script that runs on animation frames is the short transition between two
values (`smoothing`, 300 ms by default), and only while the card is visible and not in
lite mode.

**Origin tracing is nearly free.** In the wide layout two CSS variables on the drawing
hold the solar share of ordinary and of "solar first" consumers; every flow derives the
thickness of its two bands from them, so an update writes two values instead of
repainting each flow. Long lists share two gradients in the same way.

**Small layouts do less.** Mini and tile have no drawing and no animation: an update
writes a handful of texts. Compact shows seven rows at most and has no particles unless
you ask for full performance.

**Lite mode.** `performance_mode: auto` drops particles, animated figures and moments
when the device asks for reduced motion or data saving, has four cores or fewer or 2 GB
of memory or less, or produces more than three long tasks in its first minute.

**Everything stops when nobody is looking.** An IntersectionObserver, the page
visibility event and the disconnect callback pause the particles and cancel timers and
animation frames. New state is noted and applied once when the card becomes visible
again. Observers and listeners are removed when the card is detached.

**Slow things tick once a minute.** The sky, the sparklines, the night dimming and the
pixel shift of the ambient display are all driven by the updates that arrive anyway;
none of them has a timer of its own.

**What is not on screen is not loaded.** The editor, the time machine, the focus view,
the dialog, the confetti and the history loader are separate files fetched on first
use. The time machine, the sparklines, the day totals and the focus view share one
statistics request, cached in memory and in IndexedDB. Sparklines ask for it only when
the card is visible in the wide layout.

**Old browsers are fine.** Nothing newer than Chrome and Android WebView 90 or Safari
14 is used, there are no web fonts, and figures use tabular numerals so they do not
shake as they change.

**One dependency.** Lit is the only runtime dependency and accounts for about a third
of the core file.

## Tuning for slow tablets

`performance_mode: auto` already does most of this on its own. To go further, start
with the first item and stop when the dashboard feels smooth.

1. `performance_mode: lite` — no particles, animated figures or moments.
2. `layout: compact`, or `mini` for a strip — fewer rows and no extras.
3. `max_visible: 6` and a `min_power` of a few watts — fewer rows on screen.
4. `update_interval: 1000` or more.
5. `sparklines: false`, `sky: false` — small savings; neither animates.

The time machine and the focus view cost nothing until they are opened.
